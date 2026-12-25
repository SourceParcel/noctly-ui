# Noctly UI — Free

10 AI-native React components: dark-first, built for how AI products actually work —
streaming, token counters, prompt inputs, rate-limit states. Not a generic SaaS kit
with a sparkle icon glued on.

## Quick start

```bash
npm install
npm run dev
```

Opens a showcase of all 10 components at `http://localhost:5173`.

## Using components in your own app

```jsx
import { PromptInput, useToasts, ToastViewport } from './components'

function Chat() {
  const { toasts, push, dismiss } = useToasts()
  return (
    <>
      <PromptInput onSend={(text) => push({ title: 'Sent', meta: text })} />
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </>
  )
}
```

Copy `src/components`, `src/hooks`, the token block from `tailwind.config.js`, and the
kit primitives from `src/index.css` into your own project. Fonts: Space Grotesk, Inter,
JetBrains Mono (Google Fonts).

## Components

| # | Component | File | Exports |
|---|-----------|------|---------|
| 1 | Hero (animated gradient + prompt CTA) | `Hero.jsx` | `Hero` |
| 2 | Chat bubbles | `ChatBubbles.jsx` | `ChatBubbles`, `UserBubble`, `AssistantBubble` |
| 3 | Streaming text | `StreamingText.jsx` | `StreamingText`, `StreamedParagraph` |
| 4 | Prompt input | `PromptInput.jsx` | `PromptInput` |
| 5 | Trust badges | `TrustBadges.jsx` | `TrustBadges` |
| 6 | Thinking skeleton | `ThinkingSkeleton.jsx` | `ThinkingSkeleton` |
| 7 | Pricing card | `PricingCard.jsx` | `PricingCard` (accepts a `plan` object) |
| 8 | Navbar with Beta badge | `Navbar.jsx` | `Navbar` |
| 9 | Footer + API status | `Footer.jsx` | `Footer`, `ApiStatusCard` |
| 10 | Toast | `Toast.jsx` | `Toast`, `ToastViewport`, `useToasts` |

Shared: `StatusDot` (pulsing status indicator), `useAutogrow` (auto-growing textarea hook).

## Want more?

The Pro kit adds 40 components across Chat UI (branching, markdown, code blocks,
attachments), Dashboard (usage charts, API keys, billing), Onboarding, Pricing,
Marketing sections, and utility/error states.

## License

Free for personal and commercial projects. Redistribution or resale of the kit itself
is not permitted.

Full text: `LICENSE.txt`.
