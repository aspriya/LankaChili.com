"use client"
import { useEffect, useRef } from 'react'

export default function DocsPage() {
  const containerRef = useRef(null)

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js'
    script.async = true
    script.onload = () => {
      const ui = window.SwaggerUIBundle({
        url: '/api/openapi', domNode: containerRef.current, presets: [window.SwaggerUIBundle.presets.apis], layout: 'BaseLayout'
      })
    }
    document.body.appendChild(script)
    return () => { document.body.removeChild(script) }
  }, [])

  return (
    <div className="max-w-[1200px] mx-auto p-0">
      <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
      <div className="p-6">
        <h1 className="text-2xl font-semibold mb-2">Chili Predictor API Docs</h1>
        <p className="text-sm text-gray-500">OpenAPI JSON: <a className="text-blue-600 underline" href="/api/openapi">/api/openapi</a></p>
      </div>
      <div ref={containerRef} />
    </div>
  )
}
