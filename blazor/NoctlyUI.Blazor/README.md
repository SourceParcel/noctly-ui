# Noctly UI — Blazor (Free)

10 AI-native Razor components, ported 1:1 from the React/HTML free tier: dark-first,
built for streaming, token counters, prompt inputs, rate-limit states.

## Installation

Two ways to get the components into your app — pick whichever fits how you work.

### Option A — NuGet package (recommended)

A ready-to-use package is included in `nupkg/NoctlyUI.Blazor.1.0.4.nupkg`. Point NuGet
at that folder once, then install normally, from your own app:

```bash
dotnet nuget add source ./nupkg --name noctly-ui-local
dotnet add package NoctlyUI.Blazor --version 1.0.4
```

(Or in Visual Studio: Tools → NuGet Package Manager → Package Sources → add the
`nupkg` folder, then install `NoctlyUI.Blazor` from the Package Manager UI as usual.)
Future versions install the same way with a version bump — no re-copying source files.

### Option B — Reference the source directly

Copy the `NoctlyUI.Blazor` folder into your solution and add a project reference:

```bash
dotnet sln add NoctlyUI.Blazor/NoctlyUI.Blazor.csproj
dotnet add YourApp/YourApp.csproj reference NoctlyUI.Blazor/NoctlyUI.Blazor.csproj
```

Full source, easiest to customize, no NuGet source setup — same approach used for the
`NoctlyUI.Blazor.Demo.Server` / `NoctlyUI.Blazor.Demo.Wasm` hosts included here.

## Setup

1. Reference `NoctlyUI.Blazor` using either option above
   (both Blazor Server and Blazor WebAssembly are supported — see the two demo hosts in this folder).
2. **Add the namespace** to `_Imports.razor`:
   ```razor
   @using NoctlyUI.Blazor
   ```
   Without it the app still builds, with a warning, but the components render nothing.
3. **Register `ToastService`** in `Program.cs` (required for `<Toast>`/`<ToastViewport>`,
   used by the Prompt input's send confirmation):
   ```csharp
   builder.Services.AddScoped<NoctlyUI.Blazor.ToastService>();
   ```
4. Link the compiled stylesheet in your `App.razor` (or `index.html` for WASM):
   ```html
   <link rel="stylesheet" href="_content/NoctlyUI.Blazor/css/noctly-ui.css" />
   ```
5. **Remove Bootstrap.** The Blazor project template links it in the same file. Bootstrap has classes with the
   same names (`border`, `px-4`, `gap-3`) and other values, and it overrides the kit. In the template's `app.css`
   also remove the `html, body` and `a` rules: they override the kit's font and link colors.
6. **Set the base classes** on `<body>` (or on an element around the components): some components take their
   text color from it.
   ```html
   <body class="bg-base font-sans text-ink antialiased">
   ```
7. **Enable interactivity.** In .NET 8 Blazor Web Apps, pages render as static HTML by
   default — none of these components' `@bind`/`@onclick` will work unless the page (or
   the whole app) opts into an interactive render mode. The simplest is global, in `App.razor`:
   ```razor
   <Routes @rendermode="InteractiveServer" />
   ```
   (or `InteractiveWebAssembly` / `InteractiveAuto` — see Microsoft's render-mode docs).
   This is easy to miss and produces no compile error — components just silently don't respond.
8. Add the fonts (Space Grotesk, Inter, JetBrains Mono) via Google Fonts — see the demo
   hosts' `App.razor` / `index.html` for the exact `<link>` tags.

## Browsing the components

Open `NoctlyUI.sln`, set `NoctlyUI.Blazor.Demo.Server` (or `.Demo.Wasm`) as the startup
project, and run — this shows every component in this package on one page.

## Rebuilding the CSS

The compiled `wwwroot/css/noctly-ui.css` ships pre-built, so this step is optional unless
you change `wwwroot/css/input.css` (e.g. add your own components' classes to the `@source`
scan). Download the standalone Tailwind CLI for your OS from
https://github.com/tailwindlabs/tailwindcss/releases/latest, place it as
`NoctlyUI.Blazor/tools/tailwindcss` (or `tailwindcss.exe` on Windows), then just build —
an MSBuild target picks it up automatically. No Node.js required.

## Components

| # | Component | File |
|---|-----------|------|
| 1 | Hero (animated gradient + prompt CTA) | `Hero.razor` |
| 2 | Chat bubbles | `ChatBubbles.razor`, `UserBubble.razor`, `AssistantBubble.razor` |
| 3 | Streaming text | `StreamingText.razor`, `StreamedParagraph.razor` |
| 4 | Prompt input | `PromptInput.razor` |
| 5 | Trust badges | `TrustBadges.razor` |
| 6 | Thinking skeleton | `ThinkingSkeleton.razor` |
| 7 | Pricing card | `PricingCard.razor` (accepts a `PricingPlan`) |
| 8 | Navbar with Beta badge | `Navbar.razor` |
| 9 | Footer + API status | `Footer.razor`, `ApiStatusCard.razor` |
| 10 | Toast | `Toast.razor`, `ToastViewport.razor`, `ToastService.cs` |

Shared: `StatusDot.razor`, `Icons/` (12 hand-written SVG icon components, exact paths
from Lucide's own source — no icon package dependency).

## A note on the Toast architecture

React's version uses a `useToasts()` hook — Blazor has no hooks, so this port uses a
scoped DI service (`ToastService`) instead. Any component or injected service can call
`Toasts.Push(...)`; drop one `<ToastViewport />` near your layout root to render them.
This is the idiomatic Blazor equivalent, not a workaround.

## License

Free for personal and commercial projects. Redistribution or resale of the kit itself
is not permitted.

Full text: `LICENSE.txt`. Licenses of the open-source parts: `THIRD_PARTY_NOTICES.txt`.
