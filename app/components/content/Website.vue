<template>
  <a :href="url" target="_blank" class="website-inline-card">
    <!-- Ícone à Esquerda -->
    <div class="icon-section">
      <img v-if="favicon" :src="favicon" class="site-icon" />
      <div v-else class="icon-placeholder"></div>
    </div>

    <!-- Coluna Central: Título e Descrição -->
    <div class="content-section">
      <h4 class="site-title">
        <template v-if="title">{{ title }}</template>
        <template v-else>{{ domain }}</template>
      </h4>
      <p class="site-description">
        <template v-if="description">{{ description }}</template>
        <div v-else class="description-placeholder"></div>
      </p>
    </div>

    <!-- Seta à Direita -->
    <div class="arrow-section">
      <span class="arrow-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </span>
    </div>
  </a>
</template>

<script setup>
const props = defineProps(['url', 'title', 'description', 'favicon'])
const domain = new URL(props.url).hostname
</script>

<style scoped>
.website-inline-card {
  display: flex;
  align-items: center;
  max-width: 30rem;
  padding: 1rem 1.25rem;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  margin: 1.5rem 0;
  transition: all 0.2s ease;
  gap: 1.25rem;
}

.website-inline-card:hover {
  background: #f8fafc;
  border-color: #cbd5e1;
  transform: translateY(-1px);
}

/* Seção do Ícone */
.icon-section {
  flex-shrink: 0;
}

.site-icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background: #f1f5f9;
  padding: 4px;
  object-fit: contain;
}

.icon-placeholder {
  width: 48px;
  height: 48px;
  background: #e2e8f0;
  border-radius: 8px;
}

/* Seção de Conteúdo */
.content-section {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden; /* Garante que o texto longo não quebre o card */
}

.site-title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: #1e293b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.site-description {
  margin: 2px 0 0 0;
  font-size: 0.9rem;
  color: #64748b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.description-placeholder {
  width: 60%;
  height: 12px;
  background: #f1f5f9;
  border-radius: 4px;
  margin-top: 6px;
}

/* Seção da Seta */
.arrow-section {
  flex-shrink: 0;
  color: #94a3b8;
  transition: transform 0.2s ease, color 0.2s ease;
}

.website-inline-card:hover .arrow-section {
  transform: translateX(3px);
  color: #3b82f6;
}

.arrow-icon {
  display: flex;
  align-items: center;
}

/* Ajuste para telas muito pequenas */
@media (max-width: 480px) {
  .site-description {
    display: none; /* Esconde descrição em telas minúsculas para manter a row */
  }
}
</style>
