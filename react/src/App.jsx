import {
  Navbar,
  Hero,
  TrustBadges,
  ChatBubbles,
  StreamingText,
  PromptInput,
  ThinkingSkeleton,
  PricingCard,
  ToastViewport,
  useToasts,
  Footer,
} from './components'

function SectionHeader({ num, title, note }) {
  return (
    <div className="mb-6 flex items-baseline gap-3">
      <span className="font-mono text-sm text-violet">{num}</span>
      <h2 className="font-display text-2xl font-semibold tracking-tight">{title}</h2>
      <span className="text-sm text-dim">{note}</span>
    </div>
  )
}

export default function App() {
  const { toasts, push, dismiss } = useToasts()

  const fireToast = () =>
    push({ title: 'Generation complete', meta: '1,842 tokens · 3.1s · smart-model' })

  return (
    <div className="bg-base font-sans text-ink antialiased">
      {/* 08 · Navbar */}
      <Navbar />

      {/* 01 · Hero with prompt-input CTA */}
      <Hero onSubmit={() => {}} />

      {/* 05 · Trust badges */}
      <TrustBadges />

      <main className="mx-auto max-w-6xl space-y-20 px-5 py-20">
        <section id="c-chat">
          <SectionHeader num="02" title="Chat bubbles" note="user / assistant pair with avatars" />
          <ChatBubbles />
        </section>

        <section id="c-stream">
          <SectionHeader num="03" title="Streaming text" note="JS token stream + pure-CSS fallback" />
          <StreamingText />
        </section>

        <section id="c-input">
          <SectionHeader num="04" title="Prompt input" note="auto-grow textarea · char counter · send" />
          <PromptInput onSend={fireToast} />
        </section>

        <section id="c-skeleton">
          <SectionHeader num="06" title="Thinking skeleton" note="typing dots + shimmer lines" />
          <ThinkingSkeleton />
        </section>

        <section id="c-pricing">
          <SectionHeader num="07" title="Pricing card" note="token-based plan" />
          <PricingCard />
        </section>

        <section id="c-toast">
          <SectionHeader num="10" title="Toast" note="generation complete · auto-dismiss" />
          <div className="rounded-2xl border border-edge bg-panel p-8 text-center">
            <button
              onClick={fireToast}
              className="rounded-xl border border-edge bg-raised px-5 py-2.5 text-sm font-medium transition hover:border-violet/50"
            >
              Simulate generation
            </button>
            <p className="mt-3 font-mono text-xs text-dim">toast appears bottom-right, dismisses in 4s</p>
          </div>
        </section>
      </main>

      {/* 09 · Footer with API status */}
      <Footer />

      {/* 10 · Toast viewport */}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </div>
  )
}
