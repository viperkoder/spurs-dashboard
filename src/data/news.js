// News Centre — cached fallback headlines + RSS configuration
// The dashboard fetches ALL RSS_SOURCES simultaneously on every load.
// Falls back to NEWS array below if all feeds fail.
// NO 24-hour cache — fresh on every load so you never miss breaking news.
//
// NOTE: this array is intentionally kept short right now. It previously
// contained 14 entries pulled from Sky Sports' /rss/12040 feed, but that
// feed leaks general Sky Sports content (Wimbledon, rugby, F1, golf, NFL)
// during quiet news periods rather than staying Spurs-only — 12 of the 14
// were off-topic. Rather than fabricate replacement headlines with unverified
// URLs, this was trimmed to the entries that were confirmed accurate.
// Tomorrow's automation run will repopulate this properly via
// updateNewsFallback(), which now filters every headline through
// isSpursRelevant() before writing here (see shared.js + update-dashboard.js).
export const NEWS = [
  {title:"Micky van de Ven names five hardest strikers he has faced, Tottenham tipped to sign one", source:"SpursWeb", date:"12 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/micky-van-de-ven-names-five-hardest-strikers-he-has-faced-tottenham-tipped-to-sign-one/"},
  {title:"Tottenham Wanted Me But My Agent Wanted More Money, Now I Play In Belgium's Third Tier - GiveMeSport", source:"Google News", date:"12 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMijgFBVV95cUxNYko4QzNYajFwRG13bmJMVUtibkNRUGg5YlFjSTlIbDBLUjhCWTFPaVkyUWNDWnJCcUNYNDY2TWtZMmo5SldZTTlxREV6WGdMTGtaUUViU3diM0RoLU9mTHVob1JuWnVVWVJoSWRob1Y3M0pEX1o1bE5oaE1SYzBSMTRMTGtBeHJxMTMzZzhB?oc=5"},
  {title:"Tottenham fans will not like Alan Shearer&#8217;s score prediction for Spurs vs Hull", source:"SpursWeb", date:"12 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-fans-will-not-like-alan-shearers-score-prediction-for-spurs-vs-hull/"},
  {title:"German media hail &apos;magic&apos; Mikey Moore as Tottenham loanee inspires huge victory", source:"football.london", date:"12 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/mikey-moore-spurs-koln-bundesliga-35048444"},
  {title:"Video: Fisnik Asllani scores hat-trick in front of Tottenham scouts as De Zerbi searches for new striker", source:"SpursWeb", date:"12 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/fisnik-asllani-scores-hat-trick-in-front-of-tottenham-scouts-as-de-zerbi-searches-for-new-striker/"},
  {title:"Fisnik Asllani scores hat-trick in front of Tottenham scouts as De Zerbi searches for new striker - Spurs Web", source:"Google News", date:"12 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMi0AFBVV95cUxNWC16T213OVdkZGFJV2h0aHBDeEpyV1JOU2hncVJzaHlwTk9CaER0YkNkZ0xqQWotUHR4T1hBd2hkZ3VoQzdVemM4MURpZ2NtX2I2cVVnRVZTSUF6M1NJYXR3S2ozTXdUQmplUVB4NFJGdWRmTG5KV2gyRzRwcFdpNl93X1MxbHBOVTdURVotWENBTXR2d3hfVmRzckFOekNkV2ZGc0hmZkNxV2YtQjBCRGI2NE9jTEVRQU55Y0thS1prNlNrQWdLX3Z4Y1ZWQks5?oc=5"},
  {title:"Lewis Hall in, Destiny Udogie out? Tottenham express interest in Newcastle star", source:"SpursWeb", date:"12 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/lewis-hall-in-destiny-udogie-out-tottenham-express-interest-in-newcastle-star/"},
  {title:"Tottenham guaranteed to be without nine players for Hull clash as squad confirmed - Football London", source:"Google News", date:"12 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMipwFBVV95cUxPSzZWSkE4UXVDNzF5MzFnVkE5M1ZEUGdpS3hvTUxBdlVfeVJlb244WXJ3TmptZnI1MDlVX1E3c3JmSW5qd3VwNXItOGdlcFgtUnRLQkpZLXdRQVBNU3NJQW9kR1VRNG50N0hWRUM2MElxSFhMM3k0MG96Y2t2ZC1waEN3RzVqbFpGbENTUGdVNkJnclFVYS1UMkJLTHJzcmM2dnZYVVdrOA?oc=5"},
  {title:"Tottenham fans will love what 9.1 Mikey Moore just did after hitting his first Koln brace", source:"SpursWeb", date:"12 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/mikey-moore-scores-brace-earns-9-1-10-rating-then-hits-the-heung-min-son-celebration/"},
  {title:"FA Youth Cup Report | Wanderers 0 Tottenham Hotspur 1 - Bolton Wanderers FC", source:"Google News", date:"12 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMihgFBVV95cUxQX1J1ZmNQVmlCMEZzREhTaE5jaWlYVGpZYmpBcWRNWGx4d3I4RFJoLW80NnNScjZmbTB4QlFKWlRTT054ZnFqRGZQcl9wNUtWR0UxVlpiOGt6RG5oZG1mM1RjZFJfOEFoNHpsUEEzRUhSWlVSZEdGN04xSG5IcU1uUlBseDI3UQ?oc=5"},
  {title:"Louis Saha thinks Tottenham have already shown their hand with Will Lankshear return", source:"SpursWeb", date:"12 Dec 2026", tag:"Injury", url:"https://www.spurs-web.com/spurs-news/louis-saha-thinks-tottenham-have-already-shown-their-hand-with-will-lankshear-return/"},
  {title:"Tottenham &#8216;getting serious&#8217; with £69m Antonio Nusa interest, RB Leipzig may need to sell", source:"SpursWeb", date:"12 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-getting-serious-with-69m-antonio-nusa-interest-rb-leipzig-may-need-to-sell/"},
  {title:"Roberto De Zerbi climbs Tottenham manager points-per-game ranks, Nuno is up next", source:"SpursWeb", date:"12 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/roberto-de-zerbi-climbs-tottenham-manager-points-per-game-ranks-nuno-is-up-next/"},
  {title:"Boast fires Under-18s to FA Youth Cup win at Bolton - Tottenham Hotspur", source:"Google News", date:"12 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiqAFBVV95cUxOYW5QUHhmQ29xa01zZi1SNndQRGlRejduRFRsSWcwQmRMb3ZLWm5CZzdTSlFEc2kxOExDaUJHeG91T19PdlZfcWZWUTJNYzVleF9BWVloQ0ZBd1VWeUxHTEZGenRMYm5ZSnVFYnVoeTRneUo4M3Nnbjl0U3UzdkVmUjdoMldHeUgwMXZHNFBvQ2JkZ25UZTZrU2xKY0lWYUNlcEtxaEZ5Slk?oc=5"},
];

// RSS sources — ALL fetched simultaneously on every page load.
// These sites carry breaking news from Romano, Ornstein, O'Keefe, Jacobs, Moretto, Szy, Gold
// within minutes of their posts on X.
// r/coys is a COMMUNITY source (isCommunity:true) — often reposts/quotes the same
// journalists above, so it's treated as a corroborating signal in the automation's
// confidence scoring, never a standalone primary source. See NewsPanel for the
// "Community" badge shown on its items.
export const RSS_SOURCES = [
  { name:"Sky Sports Spurs",   url:"https://www.skysports.com/rss/12040",                                                                    priority:1 },
  { name:"BBC Sport Spurs",    url:"https://feeds.bbci.co.uk/sport/football/teams/tottenham-hotspur/rss.xml",                                priority:1 },
  { name:"TEAMtalk",           url:"https://www.teamtalk.com/feed",                                                                          priority:2 },
  { name:"SpursWeb",           url:"https://www.spurs-web.com/feed",                                                                         priority:2 },
  { name:"football.london",    url:"https://www.football.london/tottenham-hotspur-fc/?service=rss",                                          priority:2 },
  { name:"Google News Spurs",  url:"https://news.google.com/rss/search?q=Tottenham+Hotspur&hl=en-GB&gl=GB&ceid=GB:en",                      priority:3 },
  { name:"r/coys (Reddit)",    url:"https://www.reddit.com/r/coys/new.rss",                                                                   priority:3, isCommunity:true },
];

// CORS proxies for browser-based RSS fetching, tried in order per source.
// Free public proxies (allorigins, codetabs, corsproxy) are unreliable/rate-limited
// individually, but trying several in sequence makes live fetch far more resilient —
// only fails for a source if ALL of these are down at once.
export const CORS_PROXIES = [
  "https://api.allorigins.win/raw?url=",
  "https://api.codetabs.com/v1/proxy?quest=",
  "https://corsproxy.io/?url=",
];

// Journalists monitored for Spurs intelligence.
// Their breaking news reaches the RSS_SOURCES above within 5-30 minutes.
export const JOURNALISTS = [
  { name:"Fabrizio Romano",   handle:"@FabrizioRomano",  beat:"Transfer confirmations — Here We Go",         platform:"X / Substack"      },
  { name:"David Ornstein",    handle:"@David_Ornstein",   beat:"Official club confirmations",                  platform:"The Athletic / X"  },
  { name:"Paul O'Keefe",      handle:"@pokeefe1",         beat:"Spurs-specific daily intel and replies",       platform:"X"                 },
  { name:"Alasdair Gold",     handle:"@AlasdairGold",     beat:"Dedicated Spurs correspondent — club, squad, boardroom", platform:"football.london / X" },
  { name:"Matteo Moretto",    handle:"@MatteMoretto",     beat:"European transfers, Italian and Spanish links",platform:"Relevo / X"        },
  { name:"Ben Jacobs",        handle:"@JacobsBen",        beat:"Transfer intel, Premier League",               platform:"CBS Sports / X"    },
  { name:"Szy",               handle:"@SzymonStefanik",   beat:"Central European player links",                platform:"X"                 },
  { name:"Gianluca Di Marzio",handle:"@DiMarzio",         beat:"Italian club and player transfers",            platform:"Sky Sport Italia"  },
];
