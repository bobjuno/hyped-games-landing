import { createClient } from '@blinkdotnew/sdk'

export const blink = createClient({
  projectId: import.meta.env.VITE_BLINK_PROJECT_ID || 'hyped-games-landing-gdqrhsk1',
  publishableKey: import.meta.env.VITE_BLINK_PUBLISHABLE_KEY || 'blnk_pk_mv1L9xRIyjeJpQ8tPGmyvuKhh1OxtHl6',
  authRequired: false,
  auth: { mode: 'managed' },
})
