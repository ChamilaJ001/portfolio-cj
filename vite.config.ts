import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite'
import { profile, seo } from './src/content/site.ts'

/**
 * Writes the title, meta description, canonical URL, Open Graph / Twitter tags and
 * Person JSON-LD into index.html from src/content/site.ts, so the copy lives in one place.
 */
function seoTags(): Plugin {
  const url = `${seo.siteUrl}/`
  const image = `${seo.siteUrl}${seo.ogImage}`
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    url,
    ...(profile.photo && { image: `${seo.siteUrl}${profile.photo}` }),
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressCountry: 'LK' },
    worksFor: { '@type': 'Organization', name: profile.company.name, url: profile.company.url },
    sameAs: [profile.links.github, profile.links.linkedin],
  }

  const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({ tag: 'meta', attrs, injectTo: 'head' })

  return {
    name: 'seo-tags',
    // robots.txt and sitemap.xml use the same site URL
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *
Allow: /

Sitemap: ${seo.siteUrl}/sitemap.xml
` })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}</loc></url>
</urlset>
`,
      })
    },
    transformIndexHtml: () => [
      { tag: 'title', children: seo.title, injectTo: 'head' },
      meta({ name: 'description', content: seo.description }),
      { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' },
      meta({ property: 'og:type', content: 'website' }),
      meta({ property: 'og:site_name', content: profile.name }),
      meta({ property: 'og:locale', content: seo.locale }),
      meta({ property: 'og:url', content: url }),
      meta({ property: 'og:title', content: seo.title }),
      meta({ property: 'og:description', content: seo.description }),
      meta({ property: 'og:image', content: image }),
      meta({ property: 'og:image:width', content: '1200' }),
      meta({ property: 'og:image:height', content: '630' }),
      meta({ property: 'og:image:alt', content: seo.ogImageAlt }),
      meta({ name: 'twitter:card', content: 'summary_large_image' }),
      meta({ name: 'twitter:title', content: seo.title }),
      meta({ name: 'twitter:description', content: seo.description }),
      meta({ name: 'twitter:image', content: image }),
      meta({ name: 'twitter:image:alt', content: seo.ogImageAlt }),
      {
        tag: 'script',
        attrs: { type: 'application/ld+json' },
        // "<" escaped so the JSON can never close the script tag
        children: JSON.stringify(person).replace(/</g, '\u003c'),
        injectTo: 'head',
      },
    ],
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoTags()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
