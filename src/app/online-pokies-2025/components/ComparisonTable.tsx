export default function ComparisonTable() {
  const casinos = [
    {
      rank: 1,
      name: "Neospin Casino",
      minDeposit: "AU$10-30",
      games: "7,000+",
      withdrawalTime: "Instant to few minutes",
      bonus: "Up to AU$10,000 + 100 FS",
    },
    {
      rank: 2,
      name: "SkyCrown Casino",
      minDeposit: "AU$20-30",
      games: "6,000+",
      withdrawalTime: "~10 minutes",
      bonus: "Up to AU$8,000 + 400 FS",
    },
    {
      rank: 3,
      name: "HellSpin Casino",
      minDeposit: "AU$20",
      games: "4,000-5,500+",
      withdrawalTime: "1-60 minutes",
      bonus: "Upto AU$4,600 + 150 free spins",
    },
    {
      rank: 4,
      name: "Lucky Dreams Casino",
      minDeposit: "AU$30",
      games: "9,500+",
      withdrawalTime: "Up to 24 hours",
      bonus: "Up to AU$10,000 + 500 bonus spins",
    },
    {
      rank: 5,
      name: "Playfina Casino",
      minDeposit: "AU$20-30",
      games: "4,000+",
      withdrawalTime: "24-48 hours",
      bonus: "AU$2,600 + 800 FS",
    },
    {
      rank: 6,
      name: "Casinonic Casino",
      minDeposit: "AU$20-30",
      games: "1,500+",
      withdrawalTime: "Instant / very fast",
      bonus: "Upto AU$5,000",
    },
    {
      rank: 7,
      name: "King Billy Casino",
      minDeposit: "AU$20-30",
      games: "4,000+",
      withdrawalTime: "1-3 minutes",
      bonus: "AU$2,500 + 250 FS",
    },
    {
      rank: 8,
      name: "BitStarz Casino",
      minDeposit: "AU$20",
      games: "2,500+",
      withdrawalTime: "3-5 minutes",
      bonus: "Up to 5 BTC + 180 free spins.",
    },
    {
      rank: 9,
      name: "7Bit Casino",
      minDeposit: "AU$15-30",
      games: "2,000+",
      withdrawalTime: "3-5 minutes",
      bonus: "AU$10,800 + 250 free spins",
    },
    {
      rank: 10,
      name: "Rabona Casino",
      minDeposit: "AU$20-30",
      games: "Large library",
      withdrawalTime: "Under 5 minutes",
      bonus: "Up to AU$500 + 200 free spins",
    },
    {
      rank: 11,
      name: "WildBlaster Casino",
      minDeposit: "AU$10",
      games: "3,800+",
      withdrawalTime: "1-5 minutes",
      bonus: "Up to AU$1,500 + 200 free spins",
    },
    {
      rank: 12,
      name: "Ozwin Casino",
      minDeposit: "AU$20",
      games: "2,500+",
      withdrawalTime: "1-3 minutes",
      bonus: "AU$4,000 + 100 free spins.",
    },
    {
      rank: 13,
      name: "LevelUp Casino",
      minDeposit: "AU$20",
      games: "Various",
      withdrawalTime: "1-2 hours",
      bonus: "Up to AU$ 8,000 + 200 FS",
    },
    {
      rank: 14,
      name: "Ricky Casino",
      minDeposit: "AU$20",
      games: "Moderate",
      withdrawalTime: "1-2 hours",
      bonus: "Up to AU$7,500 + 550 FS",
    },
    {
      rank: 15,
      name: "Casino Infinity",
      minDeposit: "AU$20",
      games: "Mid-sized",
      withdrawalTime: "Under 2 hours",
      bonus: "Up to AU$10,000 + 200 FS",
    },
    {
      rank: 16,
      name: "Boho Casino",
      minDeposit: "AU$30",
      games: "Several thousand",
      withdrawalTime: "1-3 hours",
      bonus: "Up to AU$3,000 + 225 FS",
    },
    {
      rank: 17,
      name: "BillyBets Casino",
      minDeposit: "AU$30",
      games: "Moderate",
      withdrawalTime: "Timing varies",
      bonus: "Up to AU$750 + 200 FS",
    },
    {
      rank: 18,
      name: "Gransino Casino",
      minDeposit: "AU$15",
      games: "Moderate",
      withdrawalTime: "Timing varies",
      bonus: "Up to AU$5,500 + 200 FS",
    },
    {
      rank: 19,
      name: "Wild Tokyo Casino",
      minDeposit: "Varies",
      games: "Pokies and casino games",
      withdrawalTime: "Depends on method",
      bonus: "up to €1,800 + 630 FREE SPINS",
    },
    {
      rank: 20,
      name: "Rolling Slots Casino",
      minDeposit: "AU$15-20",
      games: "Medium-size",
      withdrawalTime: "Under 1 hour",
      bonus: "up to €3,500 + 730 FREE SPINS",
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Complete Solepower&apos;s Comparison Table: Our 20+ Best Australian
          Online Casinos for Pokies (PayID, Games &amp; Bonuses)
        </h2>
        <div className="overflow-x-auto shadow-md rounded-lg">
          <table className="w-full border-collapse bg-white">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th scope="col" className="px-4 py-3 text-left font-semibold">
                  Rank
                </th>
                <th scope="col" className="px-4 py-3 text-left font-semibold">
                  Casino Name
                </th>
                <th scope="col" className="px-4 py-3 text-left font-semibold">
                  Min PayID Deposit
                </th>
                <th scope="col" className="px-4 py-3 text-left font-semibold">
                  Approx Games / Pokies
                </th>
                <th scope="col" className="px-4 py-3 text-left font-semibold">
                  Typical PayID Withdrawal Time
                </th>
                <th scope="col" className="px-4 py-3 text-left font-semibold">
                  Notable Bonus / Offer
                </th>
              </tr>
            </thead>
            <tbody>
              {casinos.map((casino, index) => (
                <tr
                  key={casino.rank}
                  className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                >
                  <td className="px-4 py-3 border-b border-gray-200 text-gray-900">
                    {casino.rank}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-200 font-semibold text-blue-600">
                    {casino.name}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-200 text-gray-900">
                    {casino.minDeposit}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-200 text-gray-900">
                    {casino.games}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-200 text-gray-900">
                    {casino.withdrawalTime}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-200 text-gray-900">
                    {casino.bonus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
