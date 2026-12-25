
<script setup>
import { computed } from 'vue'
import Photocard from '~/components/smaller/Photocard.vue'
import StickerImg from '~/components/smaller/StickerImg.vue'

const route = useRoute()
const router = useRouter()

definePageMeta({
  pageTransition: false,
  layoutTransition: false,
  viewTransition: true,
})

const { data: project } = await useAsyncData(`project-${route.params.id}`, () => {
  return queryCollection('projects')
    .path(`/projects/${route.params.id}`)
    .first()
})

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Projeto não encontrado',
  })
}

function closeProject() {
  const previousPath = window.history.state?.back

  if (
    typeof previousPath === 'string' &&
    previousPath.split(/[?#]/)[0] === '/'
  ) {
    router.back()
    return
  }

  router.replace('/')
}
</script>

<template>
  <main class="project-detail">
    <div class="project-hero" @click.self="closeProject">
      <section
        class="detail-content"
        role="dialog"
        aria-modal="true"
        @click.self="closeProject"
        :aria-labelledby="`project-title-${project.pid}`"
      >

        <!-- Polaroid -->
        <div class="detail-image-column">
          <div
            class="shared-photocard shared-photocard--detail"
            :style="{
              viewTransitionName: `item-image-${project.pid}`
            }"
          >
            <div class="detail-photocard-visual">
              <Photocard
                :title="project.title"
                :image="project.image"
                :id="project.id"
              />
            </div>
          </div>
        </div>

        <!-- Folha de apresentação -->
          <article class="project-paper">
            <button
              type="button"
              class="close-button"
              aria-label="Fechar"
              @click="closeProject"
            >
                ×
            </button>

            <h1 :id="`project-title-${project.id}`">
              {{ project.title }}
            </h1>

            <p>{{ project.description }}</p>

            <div class="stickers">
              <span
                v-for="link in project.links"
                :key="link"
              >
                <StickerImg 
                  :type=link.type 
                  :url=link.url
                />
              </span>
            </div>

            <footer>
            </footer>

          </article>
        </section>
      </div>

      <section v-if="project?.body?.value?.length" class="logs-section">
        <div class="log-header">
          <h2>Histórico </h2>
          <hr/>
        </div>

        <ContentRenderer
          :value="project"
          class="content"
        />
      </section>
  </main>

</template>

<style scoped>

.log-header{
  display: flex;
  align-items: center;
  gap: 1rem;

  padding-bottom: 2rem;
}

.log-header hr {
  width: 100%;
  height: 0;
  border: none;
  border-top: 1.5px solid #29251f;
}

.log-header > h2 {
  margin: 0;

  font-family: jornal-body, serif;
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: bold;
  line-height: 1;

}

.logs-section {
  position: relative;
  z-index: 10;

  grid-template-columns: max-content minmax(0, 1fr);
  align-items: start;

  gap: clamp(2rem, 5vw, 5rem);
  margin: 0 clamp(1rem, 5vw, 4rem) 2rem;
  padding: clamp(1.5rem, 4vw, 4rem);

  min-height: 400px;

  background-color: #f4ecd8;
  color: #29251f;
}

.logs-section .content {
  min-width: 0;

  font-family: jornal-body, serif;
  font-size: clamp(1rem, 0.7rem + 1vw, 1.6rem);
  line-height: 1.7;
  overflow-wrap: break-word;
}

.logs-section .content :deep(h2) {
  font-family: jornal-body, serif;
  font-size: 3rem;
  font-weight: 900 !important;


  margin: 2rem 0 1rem;
  padding-bottom: 0.5rem;

  border-bottom: 1px solid #bcb19b;
}

.logs-section .content :deep(p) {
  text-align: justify;
  margin-bottom: 1.5rem; /* Isso cria a linha em branco visual */
}

.logs-section .content :deep(p:last-child) {
  margin-bottom: 0; /* Remove a margem do último parágrafo para não quebrar o layout */
}

.project-hero {
  display: grid;
  place-items: center;

  width: 100%;
  min-height: 100dvh;
}

.project-detail {
  position: relative;
  isolation: isolate;

  display: flex;
  flex-direction: column;

  width: 100%;
  min-height: 100dvh;

  background-color: var(--blue-bg-color);
}

/* Camada 1: textura de papel */
.project-detail::before {
  content: '';

  position: absolute;
  inset: 0;
  z-index: 0;

  pointer-events: none;

  background-image: url('/assets/paper-background-10.png');
  background-position: top center;
  background-repeat: repeat-y;
  background-size: 100% auto;

  mix-blend-mode: multiply;
}

/* Camada 2: noise */
.project-detail::after {
  content: '';

  position: absolute;
  inset: 0;
  z-index: 1;

  pointer-events: none;

  background-color: var(--blue-bg-color);
  background-image: url('/assets/noise.png');
  background-position: top left;
  background-repeat: repeat;
  background-size: 512px 512px;

  mix-blend-mode: soft-light;
  opacity: 0.4;
}
/* Grupo central */
.detail-content {
  position: relative;
  z-index: 10;

  width: min(100%, 1000px);

  display: grid;

  grid-template-columns:
    minmax(220px, 360px)
    minmax(280px, 420px);

  align-items: center;
  justify-content: center;

  gap: clamp(25px, 5vw, 65px);

  margin: auto;
}

/* Coluna da Polaroid */
.detail-image-column {
  display: grid;
  place-items: center;
  min-width: 0;
}

.close-button {
  background: transparent;
  border: none;
  cursor: pointer;
}

/*
 * Aumenta a foto no estado final.
 * O navegador animará a geometria entre
 * a posição original e esta posição.
 */
.shared-photocard--detail {
  transform: none !important;
  -webkit-transform: none !important;
}

.detail-photocard-visual {
  transform: scale(1.12);
  transform-origin: center;
}

/* Folha */
.project-paper {
  display: flex;
  flex-direction: column;

  position: relative;

  width: 100%;
  min-height: 400px;

  padding: 45px;

  background: #f4ecd8;
  color: #29251f;

  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);

  view-transition-name: project-paper;
}

.project-paper small {
  display: block;
  font-family: monospace;
  font-size: 11px;
  letter-spacing: 2px;
  color: #827866;
}

.project-paper h1 {
  margin: 10px 0 20px;

  font-family: arti, serif;
  font-size: clamp(28px, 8vw, 40px);
  font-weight: normal;
}

.project-paper p {
  font-family: Georgia, serif;
  font-size: clamp(0.8rem, calc(0.7rem + 1vw), 1.3rem);
  line-height: 1.8;
  padding-bottom: 3rem;
  white-space: pre-line;
}

.close-button {
  position: absolute;
  top: 12px;
  right: 20px;

  font-size: 30px;
  text-decoration: none;
  color: #29251f;
}

.project-external-link {
  display: inline-block;
  margin-top: 20px;
  color: inherit;
}

.stickers {
  display: flex;
  gap: 5rem;
  row-gap: 2rem;
  flex-wrap: wrap;
  margin-top: auto;
}

/* Responsividade */
@media (max-width: 750px) {
  .project-hero {
    place-items: start center;
    padding-bottom: 5vh;
  }

  .logs-section {
    grid-template-columns: 1fr;
    margin: 0;
    padding: 2rem 1.5rem;
    min-height: auto;
  }

  .logs-section > h2 {
    font-size: 3rem;
  }

  .detail-content {
    width: min(100%, 450px);

    grid-template-columns: 1fr;
    gap: 30px;
  }

  .shared-photocard--detail {
    transform: scale(1.04);
    padding-top: 7vh;

    max-width: 75vw;
  }

  .project-paper {
    min-height: auto;
    justify-self: center;
    max-width: 75vw;
    padding: 35px 25px;
  }

  .stickers {
    gap: 6rem;
  }
}
</style>
