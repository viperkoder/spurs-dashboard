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
  {title:"&#8216;Courage&#8217; &#8211; De Zerbi sends clear message to Tottenham squad ahead of Arsenal", source:"SpursWeb", date:"04 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/courage-de-zerbi-sends-clear-message-to-tottenham-squad-ahead-of-arsenal/"},
  {title:"Tottenham loanee outlines &apos;dream&apos; to gatecrash Roberto De Zerbi plans after World Cup blip", source:"football.london", date:"04 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/tottenham-news-kota-takai-loan-35010624"},
  {title:"Seven players could miss Tottenham vs Arsenal, North London derby injury update", source:"SpursWeb", date:"04 Dec 2026", tag:"Injury", url:"https://www.spurs-web.com/spurs-news/seven-players-could-miss-tottenham-vs-arsenal-north-london-derby-through-injury/"},
  {title:"&#8216;Why not?&#8217; &#8211; De Zerbi hints Luca Williams-Barnett could start for Tottenham vs Arsenal", source:"SpursWeb", date:"04 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/why-not-de-zerbi-hints-luca-williams-barnett-could-start-for-tottenham-vs-arsenal/"},
  {title:"Roberto De Zerbi delivers Tottenham injury update on Maddison and Solanke before Arsenal clash", source:"SpursWeb", date:"04 Dec 2026", tag:"Injury", url:"https://www.spurs-web.com/spurs-news/roberto-de-zerbi-delivers-tottenham-injury-update-on-maddison-and-solanke-before-arsenal-clash/"},
  {title:"Spurs latest: De Zerbi expects Maddison to be back for derby", source:"Sky Sports Spurs", date:"04 Dec 2026", tag:"Club", url:"https://www.skysports.com/football/live-blog/12040/13025489/tottenham-transfer-news-rumours-and-gossip-live-updates-and-latest-on-deals-signings-loans-and-contracts"},
  {title:"'I don't see a world where Tottenham win the derby'", source:"BBC Sport Spurs", date:"04 Dec 2026", tag:"Interview", url:"https://www.bbc.co.uk/sport/football/videos/cky86yep5wjdo?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Roberto De Zerbi reveals real reason James Maddison missed Tottenham  vs Fulham", source:"SpursWeb", date:"04 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/roberto-de-zerbi-reveals-real-reason-james-maddison-missed-tottenham-vs-fulham/"},
  {title:"De Zerbi&apos;s big January transfer problem but he will fix one Tottenham issue soon", source:"football.london", date:"04 Dec 2026", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/de-zerbis-big-january-transfer-35009553"},
  {title:"How to watch Tottenham vs Arsenal: Kick-off time, TV channel, team news, predictions", source:"SpursWeb", date:"04 Dec 2026", tag:"Fixtures", url:"https://www.spurs-web.com/spurs-news/how-to-watch-tottenham-vs-arsenal-kick-off-time-tv-channel-team-news-predictions/"},
  {title:"Tottenham 1-1 Fulham Match Report: Lucas Bergvall rescues a point ahead of North London derby", source:"SpursWeb", date:"04 Dec 2026", tag:"Fixtures", url:"https://www.spurs-web.com/spurs-match-reports/tottenham-1-1-fulham-match-report-lucas-bergvall-rescues-a-point-ahead-of-north-london-derby/"},
  {title:"How Man Utd plan on structuring Richarlison transfer in ‘panic’ signing from Tottenham - Football365", source:"Google News", date:"04 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMimwFBVV95cUxOUlVib1BBdDZRamZRZTJvRVZzeUJfRW02ZERNLXVtY1ZDYXhwUmdKcGVxWjhTSDJfdEJfcE1iMU0yVEM5WFNkWmtsQ1BDdnRCUjl5NktrZGtNWEJRVUxFRzUwWWtDMUszaVM5NFROamRpTjM2ZHN4OTRYZU1oM1ZCUnYxc1FFNlBYOC1xZ2hva3hxdk9iaU9ocTRLdw?oc=5"},
  {title:"Five things we learned from Tottenham’s 1-1 draw with Fulham", source:"SpursWeb", date:"04 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/five-things-we-learned-from-tottenhams-1-1-draw-with-fulham/"},
  {title:"Tottenham fan 'fuming' after draw with Fulham", source:"BBC Sport Spurs", date:"04 Dec 2026", tag:"Interview", url:"https://www.bbc.co.uk/sport/football/videos/cqvg2dzx5z8go?at_medium=RSS&amp;at_campaign=rss"},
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
