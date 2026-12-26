# Noctly UI for Blazor

Ten free components for the interface of an AI product: chat bubbles, streaming text, prompt input,
thinking skeleton, pricing card, toasts and more. Dark theme, compiled CSS, no Node.js.
For Blazor Server and WebAssembly on .NET 8 and newer.

![The demo page: navbar, hero and prompt input](https://raw.githubusercontent.com/SourceParcel/noctly-ui/main/images/free-hero.jpg)

## Install

```bash
dotnet add package NoctlyUI.Blazor
```

1. Register the toast service in `Program.cs`:

   ```csharp
   builder.Services.AddScoped<NoctlyUI.Blazor.ToastService>();
   ```

2. Add the fonts and the stylesheet to the `<head>` of `App.razor` (`index.html` for WebAssembly):

   ```html
   <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
   <link rel="stylesheet" href="_content/NoctlyUI.Blazor/css/noctly-ui.css" />
   ```

3. Remove the Bootstrap `<link>` that the Blazor project template puts in the same file. Bootstrap has classes
   with the same names (`border`, `px-4`, `gap-3`) and other values, and it overrides the kit. The `a` rule in the
   template's `app.css` does the same to the links in `Navbar` and `Footer`.

4. Give the page an interactive render mode, as in the example below. On a static page the components
   show up but do not react to clicks. A standalone WebAssembly app does not need this line.

5. Put the components inside an element with `bg-base font-sans text-ink`, as in the example, or set these
   classes on `<body>`. Some of them take their text color from it.

## Example

```razor
@page "/chat"
@rendermode InteractiveServer
@using NoctlyUI.Blazor
@inject ToastService Toasts

<div class="bg-base px-5 py-20 font-sans text-ink">
    <div class="mx-auto max-w-2xl space-y-5">
        @foreach (var message in _messages)
        {
            if (message.FromUser)
            {
                <UserBubble Initials="ME">@message.Text</UserBubble>
            }
            else
            {
                <AssistantBubble Meta="your-model">
                    <StreamedParagraph Text="@message.Text" />
                </AssistantBubble>
            }
        }

        @if (_thinking)
        {
            <ThinkingSkeleton Meta="model is thinking" />
        }

        <PromptInput OnSend="Send" />
    </div>

    <ToastViewport />
</div>

@code {
    private record Message(bool FromUser, string Text);

    private readonly List<Message> _messages = new();
    private bool _thinking;

    private void Send(string text)
    {
        _messages.Add(new Message(true, text));
        _ = ReplyAsync(text); // not awaited: the input is cleared when Send returns
    }

    private async Task ReplyAsync(string prompt)
    {
        _thinking = true;
        await Task.Delay(1500); // call your model here
        _messages.Add(new Message(false, $"You wrote: {prompt}. The answer of your model goes here and appears word by word."));
        _thinking = false;
        Toasts.Push("Reply is ready", "your-model");
        await InvokeAsync(StateHasChanged);
    }
}
```

## Components

| Component | What it does |
|---|---|
| `Hero` | Animated gradient with a prompt input as the call to action |
| `ChatBubbles`, `UserBubble`, `AssistantBubble` | Messages with avatars |
| `StreamingText`, `StreamedParagraph` | Text that appears word by word |
| `PromptInput` | Grows with the text, counts characters, Enter sends |
| `ThinkingSkeleton` | Typing dots and shimmer lines while the model works |
| `TrustBadges` | A row of short facts, for example which models you support |
| `PricingCard` | A plan with a token allowance |
| `Navbar` | With a Beta badge |
| `Footer`, `ApiStatusCard` | With API status |
| `Toast`, `ToastViewport`, `ToastService` | "Generation complete" and similar messages |

The source and a demo page with every component are on
[GitHub](https://github.com/SourceParcel/noctly-ui).

## Good to know

- This is a UI kit. There is no backend and no AI API inside: you call your model yourself.
- `StreamedParagraph` animates a text you already have. It does not read a stream from a model.
- The attach and microphone buttons in `PromptInput` are drawn only. They do nothing until you change the source.
- The kit does not work side by side with Bootstrap: see step 3.
- The stylesheet includes the Tailwind CSS base reset, so it also changes plain headings, links and buttons.
  Look at your other pages after you add it.
- The stylesheet has only the classes the kit uses. Write your own CSS for your layout, or build the kit from source.
- Dark theme only.

## Noctly UI Pro

Pro for Blazor adds 40 components: a complete chat with streaming, Stop and branches, a usage dashboard with
API keys, three pricing pages, onboarding, error states and landing sections. One-time price, full source.
[See Pro and prices](https://github.com/SourceParcel/noctly-ui#noctly-ui-pro)

## License

Free for personal and commercial projects, any number of projects and developers. You may not resell or
redistribute the kit itself. The full text is in `LICENSE.txt` inside the package.

Questions: sourceparcel@gmail.com
