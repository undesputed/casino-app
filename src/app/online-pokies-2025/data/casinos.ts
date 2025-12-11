interface Feature {
  name: string;
  available: boolean;
  details: string;
}

export interface CasinoData {
  id: string;
  rank: number;
  title: string;
  rating: string;
  features: Feature[];
  description: string[];
}

export const casinoReviews: CasinoData[] = [
  {
    id: "neospin",
    rank: 1,
    title: "Neospin Casino ⭐⭐⭐⭐⭐ (9.8/10) - Best Overall Casino for Aussies",
    rating: "9.8",
    features: [
      {
        name: "Welcome Offer",
        available: true,
        details:
          "Up to AU$11,000 + 300 free spins over first 3 deposits (40x wagering on bonus + deposit, 30-day validity, max bet AU$7.50).",
      },
      {
        name: "Huge Game Library / Slots & Casino Games",
        available: true,
        details:
          "7,000+ pokies and casino games from major providers including Pragmatic Play, NetEnt, Play'n GO, Microgaming and Betsoft.",
      },
      {
        name: "Live Casino",
        available: true,
        details:
          "Wide range of live blackjack, roulette, baccarat and game show tables.",
      },
      {
        name: "Sportsbook / Sports Betting",
        available: true,
        details:
          "Great sports betting markets available. Live-betting available but no option for live-streaming.",
      },
      {
        name: "Mobile Compatible (No App Required)",
        available: true,
        details:
          "Fully optimised for iOS & Android; games load in 2–3 seconds on 4G/5G.",
      },
      {
        name: "Varied Payment Methods & PayID Support",
        available: true,
        details:
          "PayID withdrawals in under 5 minutes; also supports Neosurf, Skrill/Neteller (12–24 hrs) and crypto (10–30 mins).",
      },
      {
        name: "VIP / Loyalty Programme",
        available: true,
        details:
          "Multi-tier VIP system with cashback, exclusive bonuses and personalised perks.",
      },
    ],
    description: [
      "Neospin Casino comes out swinging with one of the biggest casino game libraries available to Australian players. With more than 7,000 games spanning classic 3-reel pokies, Megaways titles, progressive jackpots pushing past the AU$1 million mark, and a full suite of casino table games, it's built for players who want options: lots of them.",
      "What really stands out is the advanced filtering system. You can sort pokies by RTP, volatility, mechanics, or provider, which makes it incredibly easy to zero in on anything above the 96.5% RTP sweet spot. Demo mode is also available, so you can take games for a spin before putting real money on the line.",
      "Mobile compatibility is excellent. Everything runs directly in your browser with no apps to install, and game performance stays smooth even on average mobile connections.",
      "PayID is fully integrated, meaning authenticated accounts can move money in or out within five minutes during normal AEST business hours. Deposits start from AU$10 and scale up to AU$10,000, and withdrawals are processed as soon as they're approved. Weekend payouts may slow slightly (2–12 hours) but still outperform most Aussie-facing casinos. If PayID isn't an option with your bank, the platform also supports Neosurf, crypto, and major e-wallets.",
      "The welcome package is huge, up to AU$10,000 plus 100 free spins over three deposits, though the combined wagering on both deposit and bonus is something to keep in mind at 40x. The 30-day window, however, is generous by industry standards.",
      "Most player complaints center around three practical issues: KYC verification can take 12–24 hours if documents aren't uploaded cleanly, weekend withdrawal processing slows things down, and certain Australian banks occasionally block transactions unless international transfers are enabled.",
    ],
  },
  {
    id: "skycrown",
    rank: 2,
    title:
      "SkyCrown Casino ⭐⭐⭐⭐⭐ (9.7/10) - Best Online Casino for Fastest PayID Withdrawals in Australia",
    rating: "9.7",
    features: [
      {
        name: "Welcome Offer",
        available: true,
        details:
          "Up to AU$8,000 + 400 free spins across four deposits (45x wagering on bonus only, 21-day limit, max bet AU$6, spins on Big Bass Bonanza at AU$0.25).",
      },
      {
        name: "Huge Game Library / Slots & Casino Games",
        available: true,
        details:
          "6,000+ pokies including Buffalo, Lightning Link, Queen of the Nile, Wolf Gold, Sweet Bonanza & Razor Shark; providers include Pragmatic Play, NetEnt, Microgaming & Play'n GO.",
      },
      {
        name: "Live Casino",
        available: true,
        details:
          "300+ Evolution & Ezugi tables, including Australian Blackjack, Speed Baccarat & Lightning Roulette; AU$1–10,000 bet limits.",
      },
      {
        name: "Sportsbook / Sports Betting",
        available: false,
        details: "SkyCrown is casino-only with no sports betting section.",
      },
      {
        name: "Mobile Compatible (No App Required)",
        available: true,
        details:
          "HTML5 games load instantly on Safari and Chrome; mobile performance mirrors desktop quality.",
      },
      {
        name: "Varied Payment Methods & PayID Support",
        available: true,
        details:
          "PayID deposits in seconds; withdrawals in ~10 minutes post-approval. AU$20 minimum deposit; AU$10,000 max per transaction; AU$30,000 daily withdrawal limit.",
      },
      {
        name: "VIP / Loyalty Programme",
        available: true,
        details:
          "5-tier VIP system offering 5–20% cashback, exclusive bonuses & higher-level perks.",
      },
    ],
    description: [
      "SkyCrown Casino delivers a strong all-round experience for Australian players, offering more than 6,000 pokies ranging from classic pub favorites to modern high-volatility titles. Big-name providers like Pragmatic Play, NetEnt, Microgaming, and Play'n GO keep the library fresh and diverse, while the sorting tools make it easy to find the style of game you prefer.",
      "The live casino section is equally impressive, with over 300 Evolution and Ezugi tables covering everything from Australian Blackjack to Lightning Roulette. Bet limits range from AU$1 to AU$10,000, making the platform suitable for both casual players and high rollers.",
      "Mobile performance is excellent thanks to smooth HTML5 optimization across Safari and Chrome. Everything loads quickly and feels just as responsive as desktop play.",
      "Banking stands out for its speed: PayID deposits are instant, and withdrawals typically land within 10 minutes once approved. Limits are generous, and our own test withdrawal arrived in just 11 minutes. If PayID isn't an option, players can rely on additional payment methods.",
      "The welcome bonus offers strong value with up to AU$8,000 and 400 free spins, though the 45x wagering is slightly higher than average. Weekly reloads and VIP cashback help offset this for ongoing players.",
      "Common player concerns tend to be practical rather than critical: public holidays slow processing times, unclear documents can delay verification, and medium-volatility pokies usually clear bonuses faster. Overall, satisfaction remains consistently high, supported by reliable 24/7 live chat and quick response times.",
    ],
  },
  {
    id: "hellspin",
    rank: 3,
    title:
      "HellSpin Casino ⭐⭐⭐⭐½ (9.5/10) - Best Casino for Mobile Experience for Australian Users",
    rating: "9.5",
    features: [
      {
        name: "Welcome Offer",
        available: true,
        details:
          "Up to AU$4,600 + 150 free spins across four deposits",
      },
      {
        name: "Huge Game Library / Slots & Casino Games",
        available: true,
        details:
          "4,000–5,500+ games with high-RTP and high-volatility focus. Key titles include Gates of Olympus (96.5%), Sweet Bonanza (96.51%), The Dog House Megaways (96.55%), Gonzo's Quest, Dead or Alive 2, and Nolimit City's Fire in the Hole & Tomb Stone RIP.",
      },
      {
        name: "Live Casino",
        available: true,
        details: "200+ Evolution Gaming and Pragmatic Play Live tables.",
      },
      {
        name: "Sportsbook / Sports Betting",
        available: false,
        details:
          "HellSpin is purely a casino platform; no sportsbook available.",
      },
      {
        name: "Mobile Compatible (No App Required)",
        available: true,
        details:
          "Fully optimized for mobile browsers; intensive Megaways titles run smoothly without frame rate drops.",
      },
      {
        name: "Varied Payment Methods & PayID Support",
        available: true,
        details:
          "PayID withdrawals take 1–60 minutes (most under 1 hour); factors affecting timing include withdrawal amount, business hours, and weekday processing.",
      },
      {
        name: "VIP / Loyalty Programme",
        available: true,
        details:
          "4-tier loyalty system offering cashback, bonuses, and exclusive perks.",
      },
    ],
    description: [
      "HellSpin Casino prioritizes quality over quantity, delivering a curated selection of 4,000–5,500 games with a focus on high-RTP and high-volatility pokies. Pragmatic Play dominates the library with top titles like Gates of Olympus, Sweet Bonanza, and The Dog House Megaways. NetEnt adds classics such as Gonzo's Quest and Dead or Alive 2, while Nolimit City's extreme volatility titles offer potential wins exceeding 50,000x.",
      "The site's dark red and black interface is visually striking but highly functional, with intuitive search and filtering tools. The live casino section features over 200 Evolution Gaming and Pragmatic Play Live tables, catering to both casual and high-stakes players.",
      "Mobile performance is smooth, even with graphics-intensive Megaways games, and no app is required to play.",
      "The Welcome bonus gives up to A$4600 and 150 free spins across 4 deposits. A minimum deposit of AUD 30 is required. Winnings from free spins carry a 40x wagering requirement.",
      "Banking is efficient, with PayID withdrawals processed in 1–60 minutes depending on the amount, business hours, and weekday timing. In testing, an AU$500 withdrawal was completed in just 22 minutes post-KYC.",
    ],
  },
  {
    id: "lucky-dreams",
    rank: 4,
    title:
      "Lucky Dreams Casino ⭐⭐⭐⭐½ (9.4/10) - Best Online Casino in Australia for Pokies",
    rating: "9.4",
    features: [
      {
        name: "Welcome Offer",
        available: true,
        details:
          "Up to AU$10,000 + 500 bonus spins across five deposits (40x wagering, 30-day limit).",
      },
      {
        name: "Huge Game Library / Slots & Casino Games",
        available: true,
        details:
          "9,500+ games from 50+ providers, including 7,000+ pokies such as Buffalo, Lightning Link, Money Train 3 (98% RTP, 50,000x), and San Quentin xWays (96.03%, 150,000x). Filters sort by RTP, volatility, max win, and feature type.",
      },
      {
        name: "Live Casino",
        available: true,
        details:
          "400+ Evolution Gaming, Pragmatic Play Live, and Ezugi tables with AU$0.50–25,000 bet ranges.",
      },
      {
        name: "Sportsbook / Sports Betting",
        available: false,
        details:
          "Lucky Dreams is purely a casino platform; no sportsbook is available.",
      },
      {
        name: "Mobile Compatible (No App Required)",
        available: true,
        details:
          "Fully optimized for iOS and Android browsers, games load smoothly without app installation.",
      },
      {
        name: "Varied Payment Methods & PayID Support",
        available: true,
        details:
          "PayID withdrawals take 6–24 hours (12 hours on average for non-VIP, 2–6 hours for VIP). Our test: AU$1,200 requested at 11:00 PM arrived at 9:47 AM next day (~11 hours).",
      },
      {
        name: "VIP / Loyalty Programme",
        available: true,
        details:
          "Multi-tier system with progressive benefits, cashback, exclusive bonuses, and faster withdrawals for higher tiers.",
      },
    ],
    description: [
      "Lucky Dreams Casino has the largest library as Real money casino in our rankings, with over 9,500 games from 50+ providers. The pokies selection is particularly impressive, ranging from pub classics like Buffalo and Lightning Link to high-volatility hits such as Money Train 3 and San Quentin xWays, offering massive potential payouts. Advanced filters make it easy to sort by RTP, volatility, max wins, or feature types. Rare provider content like Hacksaw Gaming, BTG Megaways, and Nolimit City is also available.",
      "The live casino features 400+ tables across Evolution Gaming, Pragmatic Play Live, and Ezugi, covering all major games with bets from AU$0.50 up to AU$25,000.",
      "Mobile play is smooth and responsive without the need for an app, maintaining full functionality on modern browsers.",
      "Banking via PayID is generally reliable, taking 6–24 hours for withdrawals (2–6 hours for VIPs). First withdrawals may take longer due to KYC verification, and weekend or peak-time requests can slow processing.",
      "The welcome package is generous, with five deposits offering up to AU$10,000 plus 500 spins. Wagering requirements are fair at 40x, and weekly reloads enhance ongoing value. Despite minor delays in withdrawals and support, Lucky Dreams remains highly rated for its vast game library and fair bonus conditions.",
    ],
  },
  {
    id: "bitstarz",
    rank: 5,
    title:
      "BitStarz Casino ⭐⭐⭐⭐ (9.2/10) - Best Crypto-based Casino For Aussies",
    rating: "9.2",
    features: [
      {
        name: "Welcome Offer",
        available: true,
        details:
          "Up to 300% crypto bonus up to 5 BTC + 180 free spins. Wagering requirement: 40x, relatively high compared to other crypto casinos.",
      },
      {
        name: "Huge Game Library / Slots & Casino Games",
        available: true,
        details:
          "2,500+ games from NetEnt, Microgaming, Pragmatic Play, Betsoft, and Endorphina. Low-RTP games (<94%) rarely appear.",
      },
      {
        name: "Live Casino",
        available: true,
        details:
          "200+ Evolution Gaming tables, including Bitcoin-specific live dealer games.",
      },
      {
        name: "Sportsbook / Sports Betting",
        available: false,
        details: "BitStarz is a casino-only platform; no sportsbook available.",
      },
      {
        name: "Mobile Compatible (No App Required)",
        available: true,
        details:
          "Fully optimized for iOS and Android browsers; smooth gameplay without downloads.",
      },
      {
        name: "Varied Payment Methods & PayID Support",
        available: true,
        details:
          "PayID withdrawals 3–5 minutes (5% failure rate; fallback to bank 2–3 days or crypto 10–15 min). Crypto deposits/withdrawals in 10–15 minutes; unlimited max (manager approval for AU$100,000+).",
      },
      {
        name: "VIP / Loyalty Programme",
        available: true,
        details:
          "4-tier VIP system with crypto perks, cashback, exclusive bonuses, and higher withdrawal limits.",
      },
    ],
    description: [
      "BitStarz Casino pioneered cryptocurrency gambling and has maintained a strong reputation for over 10 years. The platform offers a mix of traditional and crypto payments, supporting Bitcoin, Ethereum, Litecoin, Dogecoin, and Tether alongside AUD via PayID, cards, and e-wallets.",
      "The game library includes over 2,500 titles from top providers like NetEnt, Microgaming, Pragmatic Play, Betsoft, and Endorphina. Low-RTP games under 94% are generally excluded, helping players focus on high-quality, rewarding titles.",
      "Live casino coverage is robust, with 200+ Evolution Gaming tables, including Bitcoin-specific games for crypto players.",
      "Mobile play is smooth and fully functional on browsers without needing an app.",
      "Banking is fast and versatile: PayID withdrawals take 3–5 minutes but may fail about 5% of the time, requiring fallback options. Crypto withdrawals are consistent at 10–15 minutes, with generous limits.",
      "The welcome package is crypto-focused, offering up to 5 BTC and 180 free spins with 40x wagering. Player notes include occasional geo-blocking of certain titles and bonus abuse flags, but overall satisfaction is high, backed by reliable support and strong professional complaint resolution.",
    ],
  },
  {
    id: "king-billy",
    rank: 6,
    title:
      "King Billy Casino ⭐⭐⭐⭐ (9.0/10) - Best Online Casino for Australian High Rollers",
    rating: "9.0",
    features: [
      {
        name: "Welcome Offer",
        available: true,
        details:
          "Up to AU$2,500 + 250 free spins on first deposit (50x wagering, 7-day limit, max bet AU$5).",
      },
      {
        name: "Huge Game Library / Slots & Casino Games",
        available: true,
        details:
          "4,000+ pokies from Pragmatic Play, NetEnt, Microgaming, Play'n GO, Yggdrasil, Quickspin. 95% of pokies RTP 96%+, 200+ games over 97% RTP. High-volatility titles include Dead or Alive 2, Jammin' Jars, Book of 99. 50+ table game variants included.",
      },
      {
        name: "Live Casino",
        available: true,
        details:
          "150+ Evolution Gaming tables with AU$1–15,000 bet ranges.",
      },
      {
        name: "Sportsbook / Sports Betting",
        available: false,
        details:
          "King Billy focuses solely on casino gaming; no sportsbook available.",
      },
      {
        name: "Mobile Compatible (No App Required)",
        available: true,
        details:
          "Fully optimized for iOS and Android browsers; games load quickly without an app.",
      },
      {
        name: "Varied Payment Methods & PayID Support",
        available: true,
        details:
          "PayID withdrawals in 1–3 minutes for verified accounts. Testing: AU$2,000 withdrawal approved in 1 minute, funds received in 2 minutes.",
      },
      {
        name: "VIP / Loyalty Programme",
        available: true,
        details:
          "Royal-themed 5-tier VIP: Peasant, Knight, Count, Duke, King. Higher tiers unlock faster withdrawals, personal account manager, exclusive tournaments, and 10–25% monthly cashback.",
      },
    ],
    description: [
      "King Billy Casino is for both high rollers and regular players with a flexible gaming experience and premium services. Its library of over 4,000 pokies includes a strong focus on high-RTP games, with most titles exceeding 96% RTP and over 200 surpassing 97%. High-volatility favorites such as Dead or Alive 2, Jammin' Jars, and Book of 99 deliver massive win potential, while table games offer 50+ variations of blackjack, roulette, and baccarat.",
      "The live casino section features 150+ Evolution Gaming tables, supporting a wide range of bets from AU$1 to AU$15,000.",
      "Mobile performance is smooth across iOS and Android browsers without requiring downloads, keeping gameplay fast and reliable.",
      "Banking via PayID is one of the fastest available, with withdrawals for verified accounts processed in 1–3 minutes. Testing confirms rapid processing times even for large amounts.",
      "The welcome package gives new players up to AU$2,500 and 250 free spins, with a 50x wagering requirement to be completed in 7 days.",
      "The royal VIP program has five tiers, namely Peasant, Knight, Count, Duke, and King, unlocking perks such as faster withdrawals, a personal account manager, exclusive tournaments, and monthly cashback of 10–25%. While first withdrawals for new accounts may take slightly longer (3–6 hours) and strict max bet limits apply, the overall service quality is high, reflected in a 4.4/5 rating with professional support responding within 10 minutes during business hours.",
    ],
  },
  {
    id: "7bit",
    rank: 7,
    title:
      "7Bit Casino ⭐⭐⭐⭐ (8.9/10) - Best Australian Casino for Extensive Gaming Experience",
    rating: "8.9",
    features: [
      {
        name: "Welcome Offer",
        available: true,
        details:
          "Up to AU$10,800 + 250 free spins across first four deposits (40x wagering, 30-day limit).",
      },
      {
        name: "Huge Game Library / Slots & Casino Games",
        available: true,
        details:
          "2,000+ pokies from Betsoft, NetEnt, Microgaming, Pragmatic Play, and Endorphina. Crypto-themed pokies included; fair RTP games prioritized.",
      },
      {
        name: "Live Casino",
        available: true,
        details:
          "Variety of live dealer games included (providers not specified).",
      },
      {
        name: "Sportsbook / Sports Betting",
        available: false,
        details: "7Bit is a casino-only platform; no sportsbook available.",
      },
      {
        name: "Mobile Compatible (No App Required)",
        available: true,
        details:
          "Fully optimized for iOS and Android browsers; smooth gameplay without app downloads.",
      },
      {
        name: "Varied Payment Methods & PayID Support",
        available: true,
        details:
          "PayID deposits are instant (AU$15 minimum); withdrawals 3–5 minutes for verified accounts. Crypto deposits/withdrawals (Bitcoin, Litecoin, Ethereum, Dogecoin, Bitcoin Cash) take 10–20 minutes with unlimited max.",
      },
      {
        name: "VIP / Loyalty Programme",
        available: true,
        details:
          "Multi-tier loyalty system with rewards scaling by VIP level.",
      },
    ],
    description: [
      "7Bit Casino blends crypto-friendly gambling with support for traditional payment methods. The game library features over 2,000 pokies from top providers including Betsoft, NetEnt, Microgaming, Pragmatic Play, and Endorphina, with a focus on Bitcoin-themed and fair RTP titles.",
      "Banking is fast and convenient: PayID deposits are instant, withdrawals clear in 3–5 minutes for verified accounts, and cryptocurrency deposits/withdrawals are processed in 10–20 minutes with generous limits.",
      "The welcome bonus provides up to AU$8,000 and 50 free spins, with a 40x wagering requirement over 30 days. Weekly promotions like reload bonuses and free spins further enhance value.",
      "Mobile performance is strong on both iOS and Android browsers, and customer support is available 24/7 via live chat, typically responding in 3–5 minutes.",
      "While primarily designed for crypto users, 7Bit also accommodates traditional payments effectively, making it a solid choice for a wide range of players.",
    ],
  },
  {
    id: "rabona",
    rank: 8,
    title:
      "Rabona Casino ⭐⭐⭐⭐ (8.8/10) - Best Australian Online Casino for Safety and Security",
    rating: "8.8",
    features: [
      {
        name: "Welcome Offer",
        available: true,
        details:
          "Casino: 100% match up to AU$500 + 200 free spins (35x wagering). Sportsbook: 100% free bet up to AU$500 (35x rollover).",
      },
      {
        name: "Huge Game Library / Slots & Casino Games",
        available: true,
        details:
          "5,000+ casino games including slots, table games, and live dealer titles.",
      },
      {
        name: "Live Casino",
        available: true,
        details:
          "Live dealer tables included within the 5,000+ casino games.",
      },
      {
        name: "Sportsbook / Sports Betting",
        available: true,
        details:
          "Full sportsbook covering football, basketball, cricket, rugby, tennis, and Australian sports with competitive odds.",
      },
      {
        name: "Mobile Compatible (No App Required)",
        available: true,
        details:
          "Fully optimized for mobile browsers; casino and sportsbook features run smoothly on iOS and Android.",
      },
      {
        name: "Varied Payment Methods & PayID Support",
        available: true,
        details:
          "PayID withdrawals under 5 minutes for verified accounts. Same balance and bonuses can be used across casino and sportsbook.",
      },
      {
        name: "VIP / Loyalty Programme",
        available: true,
        details:
          "Multi-tier VIP program awarding loyalty points for both casino and sports. Points can be redeemed for cashback, reload bonuses, and personal account management.",
      },
    ],
    description: [
      "Rabona Casino combines a full-featured online casino and sportsbook in one platform, offering over 5,000 casino games alongside a competitive sportsbook covering football, basketball, cricket, rugby, tennis, and Australian sports.",
      "Banking is fast and reliable, with PayID withdrawals processed in under five minutes for verified accounts. Players can use the same balance and bonuses across both casino and sportsbook products.",
      "The welcome offers are tailored to the product: casino players can claim up to AU$500 + 200 free spins, while sports players receive a 100% free bet up to AU$500. Both come with a 35x wagering or rollover requirement.",
      "Mobile play is smooth, with both the casino and sportsbook fully optimized for iOS and Android browsers without the need for downloads.",
      "The VIP program spans both casino and sportsbook, allowing loyalty points to be earned and redeemed for cashback, reload bonuses, and personal account management, rewarding consistent players across all activities.",
    ],
  },
  {
    id: "wildblaster",
    rank: 9,
    title:
      "WildBlaster Casino ⭐⭐⭐⭐ (8.7/10) - Best Online Casino For Australian Slot Enthusiasts",
    rating: "8.7",
    features: [
      {
        name: "Welcome Offer",
        available: true,
        details: "Up to AU$1,500 + 200 free spins (40x wagering).",
      },
      {
        name: "Huge Game Library / Slots & Casino Games",
        available: true,
        details: "3,800+ pokies from various providers.",
      },
      {
        name: "Live Casino",
        available: false,
        details: "No live dealer games mentioned.",
      },
      {
        name: "Sportsbook / Sports Betting",
        available: false,
        details: "WildBlaster is a casino-only platform.",
      },
      {
        name: "Mobile Compatible (No App Required)",
        available: true,
        details: "Fully optimized for iOS and Android browsers.",
      },
      {
        name: "Varied Payment Methods & PayID Support",
        available: true,
        details:
          "PayID withdrawals in 1–5 minutes for amounts under AU$5,000; minimum deposit AU$10.",
      },
      {
        name: "VIP / Loyalty Programme",
        available: false,
        details: "Not specified.",
      },
    ],
    description: [
      "WildBlaster Casino is perfect for budget-conscious players, offering over 3,800 pokies and a very low minimum deposit of AU$10. PayID withdrawals are fast, typically clearing in 1–5 minutes for amounts under AU$5,000.",
      "The welcome package includes AU$1,500 plus 200 free spins with a 40x wagering requirement, providing good value for new players who want quick access to funds.",
      "While there is no live casino or sportsbook, the platform is fully mobile-optimized, allowing smooth gameplay on iOS and Android browsers. Its low deposit requirement and fast payouts make it an ideal choice for casual and budget players.",
    ],
  },
  {
    id: "ozwin",
    rank: 10,
    title:
      "Ozwin Casino ⭐⭐⭐⭐ (8.6/10) - Best Australian Online Casino for Themed Experience",
    rating: "8.6",
    features: [
      {
        name: "Welcome Offer",
        available: true,
        details:
          "Up to AU$4,000 + 100 free spins. Weekly promotions include Friday reloads and weekend cashback.",
      },
      {
        name: "Huge Game Library / Slots & Casino Games",
        available: true,
        details:
          "2,500+ pokies with a strong Australian theme and wizard branding.",
      },
      {
        name: "Live Casino",
        available: false,
        details: "No live dealer games mentioned.",
      },
      {
        name: "Sportsbook / Sports Betting",
        available: false,
        details: "Ozwin is a casino-only platform.",
      },
      {
        name: "Mobile Compatible (No App Required)",
        available: true,
        details:
          "Fully optimized for iOS and Android browsers; no app needed.",
      },
      {
        name: "Varied Payment Methods & PayID Support",
        available: true,
        details: "PayID withdrawals clear in 1–3 minutes.",
      },
      {
        name: "VIP / Loyalty Programme",
        available: true,
        details:
          "Multi-tier VIP program offering exclusive perks and rewards.",
      },
    ],
    description: [
      "Ozwin Casino offers a uniquely Australian-themed gaming experience with over 2,500 pokies featuring wizard-inspired branding. The platform is fully mobile-optimized, ensuring smooth gameplay on both iOS and Android without the need for an app.",
      "Banking is fast and convenient, with PayID withdrawals typically clearing in 1–3 minutes.",
      "The welcome package provides AU$2,000 plus 100 free spins, complemented by weekly promotions such as Friday reloads and weekend cashback. A VIP program rewards regular players with exclusive perks, making Ozwin an appealing choice for both casual and loyal Australian players.",
    ],
  },
];
