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
  {title:"Cody Gakpo reaches decision on joining Tottenham from Liverpool in January", source:"TEAMtalk", date:"28 Dec 2026", tag:"Club", url:"https://www.teamtalk.com/news/liverpool-tottenham-hotspur-cody-gakpo-january-transfer-latest"},
  {title:"Spurs attack face tough test as pressure ramps up on Moyes at Everton", source:"Sky Sports Spurs", date:"28 Dec 2026", tag:"Club", url:"https://www.skysports.com/football/news/12040/13628032/premier-league-talking-points-as-spurs-face-brighton-test-man-utd-chase-back-to-back-wins-aston-villa-and-liverpool-prepare-for-shoot-out"},
  {title:"De Zerbi reveals Marmoush and Maddison latest in three-man Spurs update - London Evening Standard", source:"Google News", date:"28 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMilwFBVV95cUxPOE84UEZiWGpsdVhDMjA3dEQ5bExwQ0lYN0ZrX2tJTXRPbV8xdXZ4QXQ1RTZhV0psZkNOclkwRWR0aW8xRVc5c2ljaFVGbEdNRTREemZINXFnY3JVOHZuSHB5aDVMYWNkNGtxM25FLVk5ZW85dmJWNWlXWEFEMkc5d01SX09zYmJpR3VzclhObEp1dWJuVjFR?oc=5"},
  {title:"Door opens for Tottenham to sign 13-goal striker making headlines in Germany", source:"TEAMtalk", date:"28 Dec 2026", tag:"Official", url:"https://www.teamtalk.com/tottenham-hotspur/door-opens-spurs-sign-13-goal-striker-making-headlines-germany"},
  {title:"Mauricio Pochettino wants to sign £35m Tottenham star he described as &#8216;priceless&#8217;", source:"SpursWeb", date:"28 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/mauricio-pochettino-wants-to-sign-35m-tottenham-star-he-described-as-priceless/"},
  {title:"De Zerbi identifies one Tottenham player nobody asks him about and delivers James Maddison doubt", source:"football.london", date:"28 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/de-zerbi-mentions-one-tottenham-35111472"},
  {title:"Tottenham to keep bidding and bidding for Liverpool star until deal finally agreed - Football365", source:"Google News", date:"28 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMinwFBVV95cUxPZkVKMWU1VUk4UGY3NEhzbkpMTk0yQ0R6RlRxX2Q2aHBrRVhvVW9KQTVrRFItTzlpbC1nSlpVby1uY29vRkY3cVNmckZ1SWJXYjdOVFR0ZEJNdWk3RkI4Tk9peGJ4dXEwUVBqUld6RWlEUXd4RXNfUHhHczRVaXN2ZGlyRnhFVlFOSEpzVThkYnE3VEZLWW9rd0MwbGNNdFU?oc=5"},
  {title:"Fabian Hurzeler press conference: Tottenham vs Brighton - BBC", source:"Google News", date:"28 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiaEFVX3lxTE9ndkxoZ1FFcU5jWEhXOHBwNndHbkNCWmU4dDdib0F0WnFXaEYtcnVYcVFPWlRfWkQwQWd3UTJvYklvc0UyVVJERzBMZjZLUHhNVjdkSTBZVThIY1c1WVNXQ3ByRHNnQ0s4?oc=5"},
  {title:"The 12 players set to miss Tottenham vs Brighton as Omar Marmoush gets stern warning", source:"football.london", date:"28 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-vs-brighton-team-news-35111489"},
  {title:"Roberto De Zerbi issues Tottenham team news update ahead of Brighton clash", source:"SpursWeb", date:"28 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/roberto-de-zerbi-issues-tottenham-team-news-update-ahead-of-brighton-clash/"},
  {title:"12 players could miss Tottenham vs Brighton in last match of 2026", source:"SpursWeb", date:"28 Dec 2026", tag:"Fixtures", url:"https://www.spurs-web.com/spurs-news/12-players-could-miss-tottenham-vs-brighton-in-last-match-of-2026/"},
  {title:"Roberto De Zerbi drops early Tottenham vs Brighton line-up hint with James Maddison update", source:"football.london", date:"28 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-de-zerbi-james-maddison-35111387"},
  {title:"Tottenham predicted XI to face Brighton as De Zerbi makes five changes", source:"SpursWeb", date:"28 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-predicted-xi-to-face-brighton-as-de-zerbi-makes-five-changes/"},
  {title:"Tottenham press conference LIVE - De Zerbi on transfers, injury news and Kulusevski", source:"football.london", date:"28 Dec 2026", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-press-conference-live-de-35110471"},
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
