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
  {title:"Tottenham expected to defy De Zerbi statement with Conor Gallagher transfer", source:"SpursWeb", date:"31 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-expected-to-defy-de-zerbi-statement-with-conor-gallagher-transfer/"},
  {title:"Roberto De Zerbi sweating over four Tottenham stars ahead of Man City", source:"football.london", date:"31 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/roberto-de-zerbi-sweating-over-35122991"},
  {title:"&#8216;Still recovering from laughing&#8217; &#8211; Tottenham signing described as worst deal of 2026", source:"SpursWeb", date:"31 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/still-recovering-from-laughing-tottenham-signing-described-as-worst-deal-of-2026/"},
  {title:"‘Still recovering from laughing’ – Tottenham signing described as worst deal of 2026 - Spurs Web", source:"Google News", date:"31 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMiugFBVV95cUxQMS03Z0pXWWhoaTREOGZvdDByNGI2MEUteHAwTlEzbDZrS2xBYnc0RVFmOWxUWjhaT3NpdzlIR1ZXZXozYW0wbWUwcGhaM1JESFVrWFRKWldCamNGY1lzZ1U0d1RIRHpPTHF6a2pybHdSa3hKdjU5aTNTbkJfMUp6d1ZLVkJ1azNEbDl6Xzd0REd3NG9vRmd6a1hWSlJGR2pvNEhNYlh3a3ZsR25VR1JlaE05RmtvUl9pWEE?oc=5"},
  {title:"How to watch Man City vs Tottenham: Kick-off time, TV channel, team news, predictions", source:"SpursWeb", date:"31 Dec 2026", tag:"Fixtures", url:"https://www.spurs-web.com/spurs-news/how-to-watch-man-city-vs-tottenham-kick-off-time-tv-channel-team-news-predictions/"},
  {title:"2026 Calendar Year Table: Encouraging signs for Man United but not for Spurs - talkSPORT", source:"Google News", date:"31 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMiigFBVV95cUxOUDFBQkY1bFM5VDBBa0JXcFpmTnZxQ01Eb0kwTkMxMVRoNV9WQ1dmd0ZYQ0JvUnVESkVlcFl1Rm5FTG5LeGZKUlBsNlYwOGdsVVRKcEVfZjc1VFhYUWRvWkZIVm5kcC05MFBObUJMMExwNlZ6aDJKXy1VdWJrZHFHZ19vRVZHWnotNFE?oc=5"},
  {title:"Antoine Semenyo names surprise Tottenham defender among toughest to face", source:"SpursWeb", date:"31 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/antoine-semenyo-admits-tottenham-defender-is-one-of-the-toughest-to-face/"},
  {title:"Andy Robertson explains big Tottenham boost for Man City as honest goalscoring remark made - Football London", source:"Google News", date:"31 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiogFBVV95cUxQWHJQTjRWMEdRZmEwOVY5U3pmZnFBWVlIQTNtaTVEdUstUnlSa1p3b0p2X2JfMS1EVWZQVm5NNjZQMUE4VFZ3MjQySkRVZWhqT1dtMXpHMVYwTTBsZllsd3Y0aGxLbVRPWmRZeXZVMVlsaFJfVC1FM1VrWWhlNTJpZjRyOUtYM0NBS25fampxSkljTmk5XzhoaUNIVW5RS1hCckHSAacBQVVfeXFMUDE0bjQ1bllsM09RNVJJbE5pMXVKQ2xCODdGd3FrZTg2R2JLWjJjYmM5NmJweXBUaVlEZDNZOHFod0hoRjN2Q3lmeXkzZWdFWTNhWkt3ME12WmtMVERFT2dtVWp5WlRrU1VDR05qSjNoZXJzbXVBU1ZYRWdncGhVQ0tSWTV0NzRBMTdNMFEzZkhLV2d0eFRCMktQbHVzakw4Nm8zTUZJUFU?oc=5"},
  {title:"Tottenham now in official talks for striker signing with Serie A side open to selling in January - Football365", source:"Google News", date:"31 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMiyAFBVV95cUxQWW5jQmxXalZqRW1VbUNyQVBMSGZZd2dDWHVpSkNLTWx0VGdkaFpkNzc1RkhMU0J0WjQ4SmV2UDdzQ0hpR1JvWjR2cTNzUThsVGdObUJIMFZTS2hNcE9VU1lwdHBHUTVIOVlFaDBlNjQxV2tkNllqMjBQeE54UUFrR2ZJd0RlWGZHU3E3cEM0TzdzTjlLdFJQNjVtVUplNlVjd0tpdFJzeGJQVC1Ua2hfUUxmemdxQUJ2OGsybHlSQWNjNmFpZVJlXw?oc=5"},
  {title:"Supercomputer predicts how likely Tottenham are to beat Man City yet again", source:"SpursWeb", date:"31 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/supercomputer-predicts-how-likely-tottenham-are-to-beat-man-city-yet-again/"},
  {title:"Kudus, Tonali and Tosin: Tottenham injury update ahead of Man City clash - 3 Added Minutes", source:"Google News", date:"31 Dec 2026", tag:"Injury", url:"https://news.google.com/rss/articles/CBMixwFBVV95cUxQTjNmcXpLcHB2NGR3VGR6SXZsS3JvT19Ba251OElON3Q0LU1aUkFnQWJCb1JVTzhDNzNKR0xvdHBfZGdyWlY3blF0aTVaNGgweGRwajJDZmwya0UxaWtQZ1JQNV9rT1RubUotcFNoNkswaW5iT2RNbTNpcFdtUExtbUN1aXBDQnEyU1Q0WWZXNTRrNGllVGs1VEZVUnlNNk1Sb1A4RDlXRjZhTkZERWtiVEs4UjNaNjF4Q0xfbnJUX0ZHR1g4OEg0?oc=5"},
  {title:"Tottenham&#8217;s 2026 awards show: Best player, best goal, biggest redemption and more", source:"SpursWeb", date:"31 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/tottenhams-2026-awards-show-best-player-best-goal-biggest-redemption-and-more/"},
  {title:"Supercomputer predicts Tottenham&#8217;s Premier League finish after Brighton draw", source:"SpursWeb", date:"31 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/supercomputer-predicts-tottenhams-premier-league-finish-after-brighton-draw/"},
  {title:"Supercomputer predicts Tottenham’s Premier League finish after Brighton draw - Spurs Web", source:"Google News", date:"31 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiswFBVV95cUxQdTZWSXZSMFJySWt4RW8xNmIyNTVKc2JqandBY3lyemFZWGx5emN4WGhOa0stOFpEaTJOeW0xVGxSbU4xaUg5bXNOUmtRbURTaTg1RWI2YVpTRWN0WU9oSFhNZUZVT0M5UE45YUhPV3ZBNGpHZ29hV1hjV19FMWxzWHhBd1Jac0pZcHdXd0FiMHJxOGRHeWtvVXd6a3E1NzJVX1RnamFRbUhjTV85dW9WRkJ0OA?oc=5"},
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
