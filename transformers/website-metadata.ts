import { defineTransformer } from '@nuxt/content'
import { parse } from 'node-html-parser'

export default defineTransformer({
  name: 'website-metadata',
  extensions: ['.md'],
  async transform(file) {
    // Função recursiva para encontrar o componente app-website no AST do Markdown
    const visit = async (node: any) => {
      if (node.tag === 'app-website' && node.props?.url) {
        try {
          const html = await $fetch(node.props.url)
          const root = parse(html as string)

          node.props.title = root.querySelector('title')?.text || ''
          node.props.description = root.querySelector('meta[name="description"]')?.getAttribute('content') ||
            root.querySelector('meta[property="og:description"]')?.getAttribute('content') || ''
          node.props.favicon = `https://www.google.com/s2/favicons?domain=${new URL(node.props.url).hostname}&sz=64`
        } catch (e) {
          console.warn(`[Website Transformer] Erro ao buscar: ${node.props.url}`)
        }
      }

      if (node.children) {
        await Promise.all(node.children.map(visit))
      }
    }

    if (file.body) {
      await visit(file.body)
    }

    return file
  }
})
