<script setup>
import Photocard from '~/components/smaller/Photocard.vue'

defineProps({
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  width: { type: [String, Number], default: undefined },
  height: { type: [String, Number], default: undefined }
})

</script>

<template scoped>
  <div class="my-custom-image-container">
    <!-- Você pode usar o NuxtImg ou qualquer outro componente aqui -->
    <div class="photocard">
      <Photocard
        :title="alt"
        :image="src"
        id="0"
      />
    </div>
  </div>
</template>


<style scoped>
.photocard {
  width: 18rem;
  height: 18rem;
}

.my-custom-image-container {
  margin: 2rem 0;
  text-align: center;
  display: flex;
  width: 100%;
  justify-content: center;
}

@media (max-width: 768px) {
  .my-custom-image-container {
    margin: 0;
    margin-bottom: 4rem;
  }
}
</style>
