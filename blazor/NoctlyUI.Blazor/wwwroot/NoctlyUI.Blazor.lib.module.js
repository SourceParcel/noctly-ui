// Auto-loaded by Blazor at startup (JS initializer convention: {PackageId}.lib.module.js).
// No manual <script> tag needed in consuming apps, for Server or WASM hosting alike.
//
// This is the ONLY JS in the whole free-tier package, and it does exactly one
// thing pure Blazor can't: conditionally preventDefault() based on which key
// was pressed, so Enter submits a prompt without inserting a newline first.
// Everything else (reading Shift state, trimming text, invoking the callback,
// clearing the value) stays in C# — see Hero.razor / PromptInput.razor.
function submitOnEnter() {
  document.addEventListener(
    'keydown',
    (e) => {
      if (
        e.key === 'Enter' &&
        !e.shiftKey &&
        e.target instanceof HTMLTextAreaElement &&
        e.target.hasAttribute('data-enter-submit')
      ) {
        e.preventDefault();
      }
    },
    true,
  );
}

// Blazor Web Apps (blazor.web.js) call afterWebStarted; standalone WebAssembly and
// classic Blazor Server apps call afterStarted. Only one of the two runs in an app.
export { submitOnEnter as afterWebStarted, submitOnEnter as afterStarted };
