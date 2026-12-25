import { parse } from 'node-html-parser'

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('content:file:afterParse', async (file) => {
    if (file._id.endsWith('.md')) {
      // Procura por componentes app-website no corpo do markdown
      const findWebsites = (node: any) => {
        if (node.tag === 'app-website' && node.props?.url) {
          return [node]
        }
        if (node.children) {
          return node.children.flatMap(findWebsites)
        }
        return []
      }

      const websites = findWebsites(file.body)

      for (const node of websites) {
        try {
          const url = node.props.url
          const html = await $fetch(url)
          const root = parse(html as string)

          node.props.title = root.querySelector('title')?.text || ''
          node.props.description = root.querySelector('meta[name="description"]')?.getAttribute('content') || ''
          node.props.image = root.querySelector('meta[property="og:image"]')?.getAttribute('content') || ''
          node.props.favicon = `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=64`
        } catch (e) {
          console.warn(`Falha ao buscar metadados para: ${node.props.url}`)
        }
      }
    }
  })
})
