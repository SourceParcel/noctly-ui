# Noctly UI Free

Ten building blocks for the interface of an AI product, for **React**, **Blazor** and plain **HTML**.
Dark theme, full source, free for personal and commercial projects.

![The Noctly UI Free demo page: navbar, hero and prompt input](images/free-hero.jpg)

## What is inside

| Component | What it does |
|---|---|
| Hero | Animated gradient with a prompt input as the call to action |
| Chat bubbles | A user and assistant pair with avatars |
| Streaming text | Text that appears token by token |
| Prompt input | Grows with the text, counts characters, sends |
| Trust badges | A row of short facts, for example which models you support |
| Thinking skeleton | Typing dots and shimmer lines while the model works |
| Pricing card | A plan with a token allowance |
| Navbar | With a Beta badge |
| Footer | With API status |
| Toast | "Generation complete" and similar messages |

![Prompt input](images/free-input.png)

## Start

**React** (React 18, Tailwind CSS 3)

```bash
cd react
npm install
npm run dev
```

The demo opens at `http://localhost:5173`. More in [react/README.md](react/README.md).

**Blazor** (.NET 8, Server and WebAssembly)

```bash
cd blazor
dotnet run --project NoctlyUI.Blazor.Demo.Server
```

A ready NuGet package is in `blazor/nupkg`. No Node.js needed. More in
[blazor/NoctlyUI.Blazor/README.md](blazor/NoctlyUI.Blazor/README.md).

**HTML**

Open [html/ui-kit-free.html](html/ui-kit-free.html) in a browser. Tailwind and the icons come from a CDN.

## Good to know

- This is a UI kit. There is no backend and no AI API inside; the demo shows sample text.
- Dark theme only.
- The React components are JavaScript (JSX), without TypeScript types.

## Noctly UI Pro

Pro adds 40 components: a complete chat with streaming, Stop and branches, a usage dashboard with API keys,
three pricing pages, onboarding, error states and landing sections. One-time price, full source.

![Noctly UI Pro: chat](images/pro-chat.png)

| Edition | Price at launch |
|---|---|
| Pro for React and HTML | $39 |
| Pro for Blazor | $39 |
| Both | $59 |

The store opens soon. The link will be here.

## License

Free for personal and commercial projects, any number of projects and developers. You may not resell or
redistribute the kit itself. The full text is in [LICENSE.txt](LICENSE.txt).

Questions: sourceparcel@gmail.com
