import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Phone } from 'lucide-react'
import { business, getBooksyBookingUrl } from '../../data/business'

type WidgetStatus = 'loading' | 'ready' | 'error'

let booksyScriptPromise: Promise<void> | undefined

function loadBooksyScript(container: HTMLDivElement): Promise<void> {
  if (booksyScriptPromise) return booksyScriptPromise

  const scriptUrl = new URL(business.booksyWidgetScriptUrl, document.baseURI).href
  const existingScript = Array.from(document.scripts).find(
    (script) => script.src === scriptUrl,
  )

  if (existingScript) {
    booksyScriptPromise = Promise.reject(
      new Error('The Booksy widget script is already present without this widget.'),
    )
    return booksyScriptPromise
  }

  booksyScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.type = 'text/javascript'
    script.src = business.booksyWidgetScriptUrl
    script.async = true

    const timeoutId = window.setTimeout(() => {
      script.onload = null
      script.onerror = null
      reject(new Error('The Booksy widget script timed out.'))
    }, 15000)

    script.onload = () => {
      window.clearTimeout(timeoutId)
      script.onload = null
      script.onerror = null
      const widget = container.querySelector('.booksy-widget-container')
      if (widget) {
        widget.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]').forEach((link) => {
          link.rel = 'noopener noreferrer'
        })
        resolve()
      } else {
        reject(new Error('The Booksy script loaded without initializing its widget.'))
      }
    }

    script.onerror = () => {
      window.clearTimeout(timeoutId)
      script.onload = null
      script.onerror = null
      reject(new Error('The Booksy widget script failed to load.'))
    }

    container.appendChild(script)
  })

  return booksyScriptPromise
}

function BooksyWidget() {
  const widgetContainer = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<WidgetStatus>('loading')
  const booksyUrl = getBooksyBookingUrl()

  useEffect(() => {
    const container = widgetContainer.current
    if (!container) return

    let isMounted = true
    loadBooksyScript(container)
      .then(() => {
        if (isMounted) setStatus('ready')
      })
      .catch(() => {
        if (isMounted) setStatus('error')
      })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="booksy-widget">
      <div
        ref={widgetContainer}
        className="booksy-widget-embed"
        aria-label="Widget rezerwacji Booksy"
      />
      {status === 'loading' && (
        <p className="booksy-status" role="status">
          Ładowanie widgetu Booksy…
        </p>
      )}
      {status === 'error' && (
        <p className="booksy-status" role="status">
          Widget Booksy nie mógł się załadować. Możesz skorzystać z rezerwacji
          bezpośrednio lub zadzwonić.
        </p>
      )}
      <div className="booksy-fallback">
        <p className="booksy-note">
          Jeśli formularz rezerwacji nie wyświetla się prawidłowo, możesz umówić
          wizytę bezpośrednio przez Booksy.
        </p>
        <div className="booksy-fallback-actions">
          {booksyUrl && (
            <a
              className="button button-primary"
              href={booksyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Otwórz Booksy <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
          <a className="booksy-phone" href={`tel:${business.phoneNumber}`}>
            <Phone size={16} aria-hidden="true" />
            {business.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  )
}

export default BooksyWidget
