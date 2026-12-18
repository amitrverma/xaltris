import posthog from "posthog-js"

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY
if (key) posthog.init(key, {
  autocapture: false,
  disable_session_recording: true,
  api_host: "/ingest",
  ui_host: "https://eu.posthog.com",
  defaults: '2025-05-24',
  capture_exceptions: false,
  disable_surveys: true,
  debug: process.env.NODE_ENV === "development",
});
