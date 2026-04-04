'use client'

const MODULE_KEY = '20cdd0c9-fd14-4e1a-9029-f0e5e9f2a848'
const IFRAME_URL = `https://my.easyms.co/reservation-module/moduleHtml?moduleKey=${MODULE_KEY}`

export function EasyMSWidget() {
  return (
    <iframe
      src={IFRAME_URL}
      width="100%"
      height="700"
      style={{ border: 'none', display: 'block' }}
      title="Бронювання номера"
    />
  )
}
