<script setup lang="ts">
withDefaults(defineProps<{ videoId: string; title?: string }>(), {
  title: "YouTube video player",
});
</script>

<template>
  <iframe
    class="youtube"
    :src="`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`"
    :title="title"
    loading="lazy"
    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen
  />
</template>

<style scoped>
.youtube {
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 0;
}
</style>
