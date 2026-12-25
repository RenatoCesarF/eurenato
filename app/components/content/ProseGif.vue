<template>
  <div class="prose-gif-container">
    <img 
      :src="src" 
      :alt="alt" 
      loading="lazy" 
      class="prose-gif"
    />
    <div class="gif-indicator">GIF</div>
    <p v-if="alt" class="gif-caption">{{ alt }}</p>
  </div>
</template>

<script setup>
defineProps({
  src: {
    type: String,
    required: true
  },
  alt: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.prose-gif-container {
  position: relative;
  margin: 2rem 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.prose-gif {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.gif-indicator {
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: bold;
  pointer-events: none;
  text-transform: uppercase;
}

.gif-caption {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: #64748b;
  font-style: italic;
}
</style>
