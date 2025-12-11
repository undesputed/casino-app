export default function CategoryHighlights() {
  const categories = [
    {
      category: "Best Overall",
      casino: "Neospin Casino",
      highlights:
        "7,000+ pokies, instant PayID withdrawals, AU$10,000 welcome package, highly reliable.",
    },
    {
      category: "Best for Pokies",
      casino: "Lucky Dreams Casino",
      highlights:
        "9,500+ games, includes major providers (Pragmatic Play, NetEnt, Microgaming), filters by RTP and volatility.",
    },
    {
      category: "Fastest Withdrawals (PayID)",
      casino: "SkyCrown Casino",
      highlights:
        "PayID payouts in ~10 minutes post-approval, many reports confirm under 15-minute total times.",
    },
    {
      category: "Best Mobile",
      casino: "HellSpin Casino",
      highlights:
        "Fully optimized for mobile browsers, fast loading, intuitive navigation, no app required (iOS & Android).",
    },
    {
      category: "Best for High Rollers",
      casino: "King Billy Casino",
      highlights:
        "High-limit PayID support, 1–3 minute withdrawal speeds, VIP program with dedicated managers and higher limits.",
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
          Solepower Editor&apos;s Top Picks: Best Online Pokies Australia by
          Category (Fast Payouts, Mobile, High Rollers)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((item, index) => (
            <article
              key={index}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold text-blue-600 mb-3">
                {item.category}
              </h3>
              <p className="text-lg font-semibold text-gray-900 mb-2">
                {item.casino}
              </p>
              <p className="text-gray-700 leading-relaxed">{item.highlights}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
