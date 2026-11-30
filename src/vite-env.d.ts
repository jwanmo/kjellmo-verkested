/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional URL that receives booking requests as JSON (POST). */
  readonly VITE_BOOKING_ENDPOINT?: string
}
