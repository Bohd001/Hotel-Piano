'use client'

import Script from 'next/script'

const MODULE_KEY = 'ec993b3f-c4a4-4182-a832-b54becd0c9b5'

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
