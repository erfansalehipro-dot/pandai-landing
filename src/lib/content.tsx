import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { defaultContent, type Content } from '../content'
import { mergeContent } from './merge'
import { applySeoToDocument } from './seo'

interface ContentContextValue {
  content: Content
  replace: (next: Content) => void
}

const ContentContext = createContext<ContentContextValue>({ content: defaultContent, replace: () => undefined })

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(defaultContent)

  useEffect(() => {
    let cancelled = false
    fetch('/api/content')
      .then((response) => (response.ok ? response.json() : null))
      .then((raw: unknown) => {
        const body = raw as { data?: Partial<Content> } | null
        if (cancelled || !body?.data) return
        setContent(mergeContent(defaultContent, body.data))
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    applySeoToDocument(content)
  }, [content])

  const value = useMemo(() => ({ content, replace: setContent }), [content])
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent(): Content {
  return useContext(ContentContext).content
}

export function useContentEditor(): ContentContextValue {
  return useContext(ContentContext)
}
