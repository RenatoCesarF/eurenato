<script setup>
  const props = defineProps(['type', 'url'])
  const rotation = Math.floor(Math.random() * (30 - (-30))+ -30)
</script>

<template>
  <a :href=props.url target="_blank" rel="noopener noreferrer">
    <div 
      class="sticker" 
      :style="{
        '--rotation': `${rotation}deg`,
      }"
    >
      <img class="image" :src="`/assets/icons/${props.type}.svg`" />
    </div>
  </a>
</template>

<style scoped>
.sticker {
    width: 10px;
    filter: drop-shadow(0 3px 2px rgb(0 0 0 / 20%));
    transform: rotate(var(--rotation));
}
.image {
    width: 70px;
}

.image:hover {
    cursor: pointer;
    transform: rotate(3deg) scale(1.055);
}
</style>
