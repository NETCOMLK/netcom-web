import { useEffect } from 'react'
import { siteConfig } from '../config/siteConfig'

export default function useSEO({ title, description, path, schema = null }) {
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`
    const fullUrl = `${siteConfig.company.domain}${cleanPath}`

    const updateMetaTag = (attrName, attrValue, content) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`)
      if (element) element.setAttribute('content', content)
      else {
        element = document.createElement('meta')
        element.setAttribute(attrName, attrValue)
        element.setAttribute('content', content)
        document.head.appendChild(element)
      }
    }

    // 1. Standard Meta
    document.title = title
    updateMetaTag('name', 'description', description)
    
    // 2. Canonical
    let linkCanonical = document.querySelector('link[rel="canonical"]')
    if (linkCanonical) linkCanonical.setAttribute('href', fullUrl)
    else {
      linkCanonical = document.createElement('link')
      linkCanonical.rel = 'canonical'
      linkCanonical.href = fullUrl
      document.head.appendChild(linkCanonical)
    }

    // 3. Open Graph & Twitter
    updateMetaTag('property', 'og:title', title)
    updateMetaTag('property', 'og:description', description)
    updateMetaTag('property', 'og:url', fullUrl)
    updateMetaTag('name', 'twitter:title', title)
    updateMetaTag('name', 'twitter:description', description)

    // 4. JSON-LD Schema Injection
    let scriptSchema = document.getElementById('dynamic-schema')
    if (schema) {
      if (!scriptSchema) {
        scriptSchema = document.createElement('script')
        scriptSchema.id = 'dynamic-schema'
        scriptSchema.type = 'application/ld+json'
        document.head.appendChild(scriptSchema)
      }
      scriptSchema.textContent = JSON.stringify(schema)
    } else if (scriptSchema) {
      scriptSchema.remove()
    }

  }, [title, description, path, schema])
}