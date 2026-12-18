# Xaltris website animation audit

Reviewed on 18 December 2026. These are recommendations for a future pass. The current design remains static until the visitor interacts.

## First priority — show how the Engineering Engine works

The homepage diagram already contains the whole story, but the arrows from Test back to Build and from production to the OS and Kit are easy to miss. Give visitors a **Show how it works** control beside the caption. Keep every label visible before, during and after playback.

1. Trace the existing route from the requirement through Analyse, Design, Build and Test. Highlight one icon at a time. Keep the engineer and project rules visible throughout.
2. Pause on Test. Trace the retry arrow back to Build once, then return to Test. Explain the example in a short caption, “A failed check sends the change back to Build.”
3. Highlight Deploy after the checks pass, then trace the production feedback arrows to the OS and Kit. End on the complete diagram. Leave a Replay control.

Use the existing SVG paths in `EngineeringEngine.tsx` with stroke offsets and CSS opacity. Aim for 4–5 seconds, initiated by the visitor. Keep the mobile flow top to bottom and use its own return paths. Avoid moving text or scaling the diagram. If this is the only animation shipped, it should make the two feedback loops easier to explain.

## Other opportunities, in order

| Surface | Finding | Recommendation |
| --- | --- | --- |
| Homepage examples | Changing topics replaces both the scene and the checks. The two columns can feel disconnected. | On a button press, fade the incoming scene and decision together over 150 ms. Keep the picker fixed in place, cancel an unfinished transition on a second click and preserve the live heading. |
| Home and About testimonials | The quote changes instantly while both arrows stay in place. | Fade the new quote and attribution together over 160 ms. Retain the existing grid height, keyboard focus and manual looping. No timer. |
| Portfolio | The case-study rail already scrolls and snaps. It is difficult to tell how many cards remain. | Add a position indicator driven by the visible cards. Announce the range after scrolling stops. Keep mobile details and the existing scroll behaviour. |
| How I Work | The five steps already read well as an ordered list. | Optional emphasis on the current step number during reading. Keep all copy visible. Skip this if the diagram already explains the sequence well. |
| Contact | The form already changes the button text to indicate submission. | Consider a small pending indicator for slow submissions. Keep the text status and avoid implying delivery until the server confirms it. |

## Where to leave motion out

- Keep the homepage headline, About portrait, project outcomes, blog articles, legal pages and company profile immediately readable. Avoid page-load reveals, parallax and automatic carousel rotation.
- Keep Vibe to Viable, Fractional CTO and For Good focused on decisions and contact links. Existing hover and focus feedback is sufficient.
- Keep case studies usable with JavaScript disabled. Never require a visitor to play a sequence to see an outcome. The PDF remains static.

## Verification and implementation limits

The browser pass covered the homepage, portfolio, About, How I Work, profile, blog index and one article, a case study, both specialist services, Contact, For Good, Privacy and Terms. The main stylesheet and standalone profile already switch smooth scrolling off under reduced motion. The sampled headers and main content also suppressed their normal transition durations in that mode.

Use CSS and the existing SVGs first. Under `prefers-reduced-motion: reduce`, show the finished diagram and switch content immediately. Do not rely on an animation-end event to expose content. If playback uses JavaScript, cancel it when the preference changes or the component unmounts. Test at 320, 375, 768 and 1440 pixels, with keyboard controls, rapid repeated activation and both motion preferences. Check for layout shifts, duplicate announcements and focus loss.
