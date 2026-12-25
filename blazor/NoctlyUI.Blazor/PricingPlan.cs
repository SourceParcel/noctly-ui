namespace NoctlyUI.Blazor;

/// <summary>Optional token/credit usage block shown on a <see cref="PricingPlan"/> card.</summary>
public record PricingCredits(string Label, string Amount, int UsedPct, string Note);

/// <summary>Plan data for <see cref="PricingCard"/>. Mirrors the React version's <c>plan</c> object 1:1.</summary>
public record PricingPlan(
    string Name,
    string Price,
    string Period,
    IReadOnlyList<string> Features,
    string Cta,
    string? Tag = null,
    string? Tagline = null,
    PricingCredits? Credits = null,
    string? Footnote = null)
{
    public static PricingPlan Default { get; } = new(
        Name: "Builder",
        Tag: "POPULAR",
        Tagline: "For shipping your first AI product",
        Price: "$29",
        Period: "/month",
        Credits: new PricingCredits("Monthly credits", "2,000,000 tokens", 62, "1.24M used · resets in 11 days"),
        Features: new[]
        {
            "All models, fast and smart",
            "Overage at $0.90 / 100K tokens",
            "3 API keys · 2 seats",
            "Email support",
        },
        Cta: "Start 7-day trial",
        Footnote: "No card required"
    );
}
