import { h } from "vue";
import DefaultTheme from "vitepress/theme";
import Comentario from "../components/Comentario.vue";
import ProductCard from "../components/ProductCard.vue";
import YouTubeEmbed from "../components/YouTubeEmbed.vue";
import type { Theme } from "vitepress";

import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      "doc-before": () => h(ProductCard, { placement: "inline" }),
      "aside-top": () => h(ProductCard, { placement: "aside" }),
      "doc-after": () => h(Comentario),
      "page-bottom": () => h(Comentario),
    });
  },
  enhanceApp(ctx) {
    ctx.app.component("YouTubeEmbed", YouTubeEmbed);
  },
} satisfies Theme;
