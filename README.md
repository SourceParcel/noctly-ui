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

**React** (React 18 and newer)

```bash
npm install noctly-ui
```

Ready CSS and TypeScript types, no Tailwind CSS needed. The steps after that and an example are on
[npmjs.com](https://www.npmjs.com/package/noctly-ui).

To change the components, take the source. It uses React 18 and Tailwind CSS 3:

```bash
cd react
npm install
npm run dev
```

The demo opens at `http://localhost:5173`. More in [react/README.md](react/README.md).

**Blazor** (.NET 8 and newer, Server and WebAssembly)

```bash
dotnet add package NoctlyUI.Blazor
```

The steps after that and an example are on [nuget.org](https://www.nuget.org/packages/NoctlyUI.Blazor). No Node.js needed.
To run the demo page from the source:

```bash
cd blazor
dotnet run --project NoctlyUI.Blazor.Demo.Server
```

More in [blazor/NoctlyUI.Blazor/README.md](blazor/NoctlyUI.Blazor/README.md).

**HTML**

Open [html/ui-kit-free.html](html/ui-kit-free.html) in a browser. Tailwind and the icons come from a CDN.

## Good to know

- This is a UI kit. There is no backend and no AI API inside; the demo shows sample text.
- Dark theme only.
- The React source is JavaScript (JSX). TypeScript types come with the npm package.

## Noctly UI Pro

Pro adds 40 components: a complete chat with streaming, Stop and branches, a usage dashboard with API keys,
three pricing pages, onboarding, error states and landing sections. One-time price, full source.

![Noctly UI Pro: chat](images/pro-chat.png)

| Edition | Price at launch | |
|---|---|---|
| Pro for React and HTML | $39 | [Buy](https://buy.polar.sh/polar_cl_j2S1G58sRWqHKH98H1B9YIEP4PBGs8MCtu79a1fQheS) |
| Pro for Blazor | $39 | [Buy](https://buy.polar.sh/polar_cl_exF68unfY47OxLiBGSTxA3JqBzi8G087E6fsE0DQ0qW) |
| Both | $59 | [Buy](https://buy.polar.sh/polar_cl_ycUK6sySzE3DJbknFxgFAiRakHJnuTp4P21hp0noH1r) |

You pay through [Polar](https://polar.sh) and then download the ZIP archives. If you have ordered here before, Polar
first sends a sign-in code to your email.

**Refunds:** you receive source code, which can't be returned, so the price is not refundable once you have
downloaded it, except where the law or Polar's refund policy says otherwise. Not sure yet? Try the free
edition first.

## License

Free for personal and commercial projects, any number of projects and developers. You may not resell or
redistribute the kit itself. The full text is in [LICENSE.txt](LICENSE.txt).

Questions: sourceparcel@gmail.com
