'use client'

import Script from 'next/script'

const MODULE_KEY = '20cdd0c9-fd14-4e1a-9029-f0e5e9f2a848'

export function EasyMSWidget() {
  return (
    <>
      <div id="easyms-reservation-module">
        <script type="text/props" dangerouslySetInnerHTML={{
          __html: JSON.stringify({ moduleKey: MODULE_KEY })
        }} />
      </div>
      <Script
        src="https://my.easyms.co/reservation-module/bundle.js"
        strategy="lazyOnload"
      />
    </>
  )
}
