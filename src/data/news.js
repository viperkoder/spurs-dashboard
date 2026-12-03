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
  {title:"Spurs latest: De Zerbi keen to stay at Tottenham for ‘a long time’", source:"Sky Sports Spurs", date:"02 Dec 2026", tag:"Club", url:"https://www.skysports.com/football/live-blog/12040/13025489/tottenham-transfer-news-rumours-and-gossip-live-updates-and-latest-on-deals-signings-loans-and-contracts"},
  {title:"Roberto De Zerbi promises more Tottenham rotation vs Fulham with Marcos Senesi comment", source:"SpursWeb", date:"02 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/roberto-de-zerbi-promises-more-tottenham-rotation-vs-fulham-with-marcos-senesi-comment/"},
  {title:"Tottenham Hotspur vs Fulham Premier League preview, team news, score prediction", source:"SpursWeb", date:"02 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-match-previews/tottenham-hotspur-vs-fulham-premier-league-preview-team-news-score-prediction/"},
  {title:"Tottenham&#8217;s chances of signing Ibrahim Maza in January just got a whole lot slimmer", source:"SpursWeb", date:"02 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/tottenhams-chances-of-signing-ibrahim-maza-in-january-just-got-a-whole-lot-slimmer/"},
  {title:"Troy Parrott receives Premier League offer, but Tottenham already used their sell-on clause", source:"SpursWeb", date:"02 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/troy-parrott-receives-premier-league-offer-but-tottenham-already-used-their-sell-on-clause/"},
  {title:"Tottenham handed £42m lifeline in Gustavo Varela race as Liverpool suffer transfer blow", source:"SpursWeb", date:"02 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-handed-42m-lifeline-in-gustavo-varela-race-as-liverpool-suffer-transfer-blow/"},
  {title:"Tottenham and Man United are scouting the same two Copa Libertadores winners", source:"SpursWeb", date:"02 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-and-man-united-are-scouting-the-same-two-copa-libertadores-winners/"},
  {title:"Mateus Fernandes names his four favourite Tottenham Hotspur legends of all time", source:"SpursWeb", date:"02 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/mateus-fernandes-names-his-four-favourite-tottenham-hotspur-legends-of-all-time/"},
  {title:"Harry Redknapp doubles down on his lofty Tottenham Premier League prediction", source:"SpursWeb", date:"02 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/harry-redknapp-doubles-down-on-his-lofty-tottenham-premier-league-prediction/"},
  {title:"Richarlison to Man United update: Tottenham may want more than £10m but loan is possible", source:"SpursWeb", date:"02 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/richarlison-to-man-united-update-tottenham-may-want-more-than-10m-but-loan-is-possible/"},
  {title:"Tottenham shoot up Opta&#8217;s global power rankings after 2-0 win over Sunderland", source:"SpursWeb", date:"02 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-shoot-up-optas-global-power-rankings-after-2-0-win-over-sunderland/"},
  {title:"Royal Mail release two special edition stamps to celebrate Tottenham Hotspur", source:"SpursWeb", date:"02 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/royal-mail-release-two-special-edition-stamps-to-celebrate-tottenham-hotspur/"},
  {title:"De Zerbi names the two Tottenham wonderkids to keep an eye on after Luca Williams-Barnett", source:"football.london", date:"02 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/de-zerbi-names-two-tottenham-35000687"},
  {title:"Tottenham name their Richarlison price tag as Man United enter four-horse race", source:"SpursWeb", date:"02 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-name-their-richarlison-price-tag-as-man-united-enter-four-horse-race/"},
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
