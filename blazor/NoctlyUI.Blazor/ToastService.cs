namespace NoctlyUI.Blazor;

/// <summary>
/// Shared toast state. This is the Blazor equivalent of the React kit's <c>useToasts()</c> hook —
/// but since Blazor has no hooks, toasts need somewhere to live that isn't tied to one component's
/// lifetime, so any component or service can push a toast without prop-drilling. Register it once:
/// <code>builder.Services.AddScoped&lt;ToastService&gt;();</code>
/// then <c>@@inject ToastService Toasts</c> wherever you want to push, and drop a single
/// &lt;ToastViewport /&gt; near the root of your layout to render them.
/// </summary>
public class ToastService
{
    public record ToastItem(int Id, string Title, string? Meta);

    private readonly List<ToastItem> _toasts = new();
    private int _nextId;

    public IReadOnlyList<ToastItem> Toasts => _toasts;

    /// <summary>Raised whenever the toast list changes; <see cref="ToastViewport"/> subscribes to this to re-render.</summary>
    public event Action? OnChange;

    public void Push(string title, string? meta = null, int ttlMs = 4200)
    {
        var id = ++_nextId;
        _toasts.Add(new ToastItem(id, title, meta));
        OnChange?.Invoke();
        _ = DismissAfterAsync(id, ttlMs);
    }

    public void Dismiss(int id)
    {
        _toasts.RemoveAll(t => t.Id == id);
        OnChange?.Invoke();
    }

    private async Task DismissAfterAsync(int id, int ttlMs)
    {
        await Task.Delay(ttlMs);
        Dismiss(id);
    }
}
