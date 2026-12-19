export interface ShopProduct {
  url: string;
  title: string;
  image: string;
  price: string;
}

const SHOP_URL = "https://keycapsss.com/";

// One request per product, even though VitePress transforms each page more than once
const cache = new Map<string, Promise<ShopProduct>>();

/**
 * Reads name, image and price of a shop product from the Open Graph meta tags of its page.
 * Runs at build time, so the price is the price at the time of the last deployment.
 */
export function fetchShopProduct(url: unknown): Promise<ShopProduct> {
  if (typeof url !== "string" || !url.startsWith(SHOP_URL)) {
    throw new Error(`Frontmatter "product" must start with ${SHOP_URL}, got: ${url}`);
  }

  let product = cache.get(url);
  if (!product) {
    product = loadProduct(url);
    // Retry a failed request on the next page reload in the dev server
    product.catch(() => cache.delete(url));
    cache.set(url, product);
  }
  return product;
}

// Network errors and timeouts happened on GitHub Actions, so retry them and report their cause.
// The timeout also covers the body, and is long because image conversion slows down the build.
async function fetchPage(url: string, attempts = 3): Promise<string> {
  for (let attempt = 1; ; attempt++) {
    let response: Response;
    try {
      response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (response.ok) {
        return await response.text();
      }
    } catch (error) {
      if (attempt === attempts) {
        const cause = (error as Error).cause as { code?: string; message?: string } | undefined;
        const detail = cause ? `${cause.code ?? ""} ${cause.message}` : String(error);
        throw new Error(`Could not load product page ${url} after ${attempts} attempts: ${detail}`);
      }
      await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
      continue;
    }
    throw new Error(`Product page ${url} returned HTTP ${response.status}`);
  }
}

async function loadProduct(url: string): Promise<ShopProduct> {
  const html = await fetchPage(url);

  const meta = (property: string): string => {
    const match = html.match(new RegExp(`<meta\\s+property="${property}"\\s+content="([^"]*)"`));
    if (!match?.[1]) {
      throw new Error(`Product page ${url} has no "${property}" meta tag`);
    }
    return decodeEntities(match[1]);
  };

  // og:image is the original upload (up to several 100 kB), prefer its 600 px thumbnail if the page uses one
  const image = meta("og:image");
  const thumbnail = image
    .replace("/media/", "/thumbnail/")
    .replace(/(\.\w+)(\?.*)?$/, "_600x600$1");

  return {
    url,
    // Shopware appends " | <product number>" to the title
    title: meta("og:title").replace(/ \| [^|]*$/, "").trim(),
    image: html.includes(thumbnail) ? thumbnail : image,
    price: new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: meta("product:price:currency"),
    }).format(Number(meta("product:price:amount"))),
  };
}

function decodeEntities(text: string): string {
  return text
    .replaceAll("&quot;", '"')
    .replaceAll("&#039;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
}
