using Microsoft.AspNetCore.Components;

namespace NoctlyUI.Blazor;

/// <summary>Visual treatment for the Navbar's tier badge. Solid is used for Pro; Outline for Free/Beta.</summary>
public enum BadgeVariant
{
    Outline,
    Solid,
}

/// <summary>
/// A single Navbar link. Provide <see cref="OnClick"/> for section-switching (renders a button) or
/// leave it null and set <see cref="Href"/> for a plain anchor — mirrors the React version's
/// <c>l.onClick ? &lt;button&gt; : &lt;a&gt;</c> branch.
/// </summary>
public record NavLinkItem(string Label, string? Href = "#", bool Active = false, EventCallback? OnClick = null);
