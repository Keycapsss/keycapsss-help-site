<script setup lang="ts">
defineProps<{ videoId: string }>();
</script>

<template>
  <div class="video-container">
    <iframe
      :src="`https://www.youtube.com/embed/${videoId}?modestbranding=1&rel=0`"
      title="YouTube video player"
      frameborder="0"
      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    />
  </div>
</template>

<style scoped>
.video-container {
  aspect-ratio: 16 / 9;
}

.video-container iframe {
  width: 100%;
  height: 100%;
}
</style>
