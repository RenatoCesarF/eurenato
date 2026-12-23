<template>
  <div class="split-view">
    <div class="split-content">
      <slot />
    </div>
    <div class="split-media">
      <slot name="media" />
    </div>
  </div>
</template>

<style scoped>
.split-view {
  display: flex;
  gap: 2.5rem;
  margin: 2rem 0;
}

.split-content {
  flex: 3; /* Lado do texto maior */
}

.split-media {
  flex: 1.2; /* Lado da mídia menor, mas com espaço suficiente */
  display: flex;
  flex-direction: column;
  gap: 1rem; /* Espaçamento entre as imagens/vídeos na coluna */
}

/* Garante que as imagens ocupem toda a largura da coluna menor */
.split-media :deep(img) {
  width: 100%;
  height: auto;
  border-radius: 8px;
  object-fit: cover;
}

@media (max-width: 768px) {
  .split-view {
    flex-direction: column;
  }
}
</style>
