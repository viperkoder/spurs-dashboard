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
  {title:"Tottenham tipped to move for striker with twice as many goals as Solanke and Marmoush combined", source:"SpursWeb", date:"08 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-tipped-to-move-for-striker-with-twice-as-many-goals-as-solanke-and-marmoush-combined/"},
  {title:"Tottenham dealt Eli Junior Kroupi transfer setback as Bournemouth take firm January stance", source:"SpursWeb", date:"08 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-dealt-eli-junior-kroupi-transfer-setback-as-bournemouth-take-firm-january-stance/"},
  {title:"Ask the Ref: Did Arsenal get lucky against Spurs? Should Dan Burn have won a penalty for Newcastle? - The New York Times", source:"Google News", date:"08 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiwwFBVV95cUxQR1B5TVU2aVU3eG9lenZycDJPNWxkZ2k4Ul9EV0h2SEZXNkc4WDdrNTNDVk5tSHVReEktUXBoLTBLaENVYUJPSWIyOVpXWWVpajlaZ1MxVjVUbjVxQVFydW9TT1o1N1BkNDRvRzBibmVBV1pBem1VNHBFdmpvLVl0d2E5UlFLMUgza2xVbXBEM1BQY2tnQXVJVmlMaWhmM2psNHFlZXRabDRkUlVab1U0a0NwRG9FYk9qenA0SEVXYkxYZFk?oc=5"},
  {title:"&#8216;Anonymous&#8217; Tottenham star torn to shreds for doing &#8216;almost nothing&#8217; since summer transfer", source:"TEAMtalk", date:"08 Dec 2026", tag:"Transfer", url:"https://www.teamtalk.com/tottenham-hotspur/anonymous-star-pape-sarr-torn-shreds-almost-nothing-summer-transfer"},
  {title:"AS Roma have two concerns about signing Tottenham defender Destiny Udogie in January - Report", source:"SpursWeb", date:"08 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/as-roma-have-two-concerns-about-signing-tottenham-defender-destiny-udogie-in-january/"},
  {title:"Micky van de Ven and three Tottenham teammates at risk of Premier League suspension", source:"SpursWeb", date:"08 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/micky-van-de-ven-and-three-tottenham-teammates-at-risk-of-premier-league-suspension/"},
  {title:"Antonio Nusa speaks out amid Tottenham and Arsenal January transfer interest", source:"SpursWeb", date:"08 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/antonio-nusa-speaks-out-amid-tottenham-and-arsenal-january-transfer-interest/"},
  {title:"Toby Alderweireld has one big Tottenham concern that must be resolved in the transfer window", source:"football.london", date:"08 Dec 2026", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/news/toby-alderweireld-one-big-tottenham-35027349"},
  {title:"De Zerbi praised for Williams-Barnett decision as &#8216;huge guts&#8217; enhanced Tottenham &#8211; insider", source:"TEAMtalk", date:"08 Dec 2026", tag:"Club", url:"https://www.teamtalk.com/tottenham-hotspur/roberto-de-zerbi-praised-luca-williams-barnett-huge-guts-spurs"},
  {title:"Andy Robertson&#039;s impressive stats show why Spurs pulled off one of their smartest summer signings", source:"SpursWeb", date:"08 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/andy-robertsons-impressive-statistics-show-why-tottenham-pulled-off-one-of-their-smartest-summer-signings/"},
  {title:"Tottenham&#8217;s goalscoring charts expose a major problem for Roberto De Zerbi", source:"SpursWeb", date:"08 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenhams-goalscoring-charts-expose-a-major-problem-for-roberto-de-zerbi/"},
  {title:"Tottenham could miss out on £23.6m as Juventus reconsider Pape Matar Sarr deal", source:"SpursWeb", date:"08 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-could-miss-out-on-23-6m-as-juventus-reconsider-pape-matar-sarr-deal/"},
  {title:"Tottenham Hotspur&apos;s official Christmas jumper can be reduced below £9.50 with clever deal", source:"football.london", date:"08 Dec 2026", tag:"Official", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-hotspur-christmas-jumper-official-35025504"},
  {title:"Destiny Udogie: Manchester United in contact over deal for Spurs defender - The Peoples Person", source:"Google News", date:"08 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMiqgFBVV95cUxQN3ZtZG9CSXE1VXlOTzZuc01RdmpPNWZOaW42NGw0eFRGVUU1bnRQOUpkaHVZRWFwVTcxRjZTMlhYRlBGR2piRVJVSlEtNVhIVkIwZTJkVWEtYzNYTzBjR2daVmJvSFI3eWNpWjNhelZEMFVPZFpfOEVpYWtxSjg2d29TYTBhQzJFQk9WRFh5WllGMFd6N0pvbXJBaWRwMWpXRFdoU1ZBNkRkdw?oc=5"},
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
