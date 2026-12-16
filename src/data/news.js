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
  {title:"Man United consider Will Lankshear bid that would both hurt and help Tottenham", source:"SpursWeb", date:"16 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/man-united-consider-will-lankshear-bid-that-would-both-hurt-and-help-tottenham/"},
  {title:"Stats show why Tottenham are so interested in Younes Ebnoutalib as Solanke replacement", source:"SpursWeb", date:"16 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/stats-show-why-tottenham-are-so-interested-in-younes-ebnoutalib-as-solanke-replacement/"},
  {title:"Danny Mills warns Tottenham against &#8216;horrendous business&#8217; that would cost them £70m", source:"SpursWeb", date:"16 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/danny-mills-warns-tottenham-against-horrendous-business-that-would-cost-them-70m/"},
  {title:"Danny Mills warns Tottenham against ‘horrendous business’ that would cost them £70m - Spurs Web", source:"Google News", date:"16 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiugFBVV95cUxPWTNuTzRNOWtmMkFDOC1Mdy14d1pFZVhIM2dXOXZ3MmdvMzA2U1FWeFhrQ21wNFBXS0RXZ0NvaE5CRHR3Q0ZtdXZjNkVrQ1RXRkllMy15N1lXV2ZZb3lXMWhiVHQ4dEhzZk4tZHNJc0JIeTV0Y0ZpX3JtTWpTWTFXNmxCMW1WN0xhVTZMbGJUQlZIMGM2dkxyNFk1cHdpSkg1WUxpRDJwbHhoUG1saTBlWWQxamdOX0ZiMkE?oc=5"},
  {title:"Tottenham can sign 'next Nuno Mendes' as Destiny Udogie transfer upgrade - Football London", source:"Google News", date:"16 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMisgFBVV95cUxNcVhGcVJqZkJreUNXcElFakRGZ1J2WUV4RkJ1bmRmZGhpU2ZXeDRYRWkzeDZhQTlRNjBjUlliTW9SNnV0Q25kdTNJbjJpOWNzalJkNFhZR1VZWnZ4VGNBZzVJRm9fUTRJSjlMOXBDa281NVAtZW9kdXp4V3lBeUlRNUZrMlJiMU9xZ1lTXzhWNE9yVURuWFQyM1dfLWpiOW5mY0dWV1h3SXBNM05HX0lpTW9B0gG3AUFVX3lxTE1oeFZDXzV6TXFtWENybFdHLXQwZUhkU0FaMjhlMFNmTTl2Z1ZPWWVYTmZyU0pLM1lfc216VHlUNTFROUlPdGlLYW0zcERPRDlneVJXWmlLcFVPT3k3ZWVwYkVrSWRyTXJuVS1Qc3NGTWJOcVZPLXRTUFRqR2lQZGZoVVhlR1pHWjllSnhpSnhhendnMGhHUjdkMWh6dGk0VHhLcGNTelRlMVdnUDJVTXBydXluNkhWYw?oc=5"},
  {title:"Tottenham can sign &apos;next Nuno Mendes&apos; as Destiny Udogie transfer upgrade", source:"football.london", date:"16 Dec 2026", tag:"Official", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/totteham-transfers-destiny-udogie-nagida-35063533"},
  {title:"Tottenham have to ask awkward questions about Archie Gray right now - Hotspur HQ", source:"Google News", date:"16 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMipAFBVV95cUxPWjduVzVITjBwbE16OWdJZjJ5b2FackR2b05nWWc1N1p3dGZnSXphT2p5RjV4TmF0NGNBUzUtNk1QX2RpemhTTXRXWTkwcnFNVGdDOEN1cHN1dzFrS05XT05OU1ZOT2ZJNjVoOFZBdU5JS2RqbEZvUjI2S29ETVREMzJSSWJxbUh0bEVDRjBoYmREbndXMFBOM2pBbzZQdktyM2xWYg?oc=5"},
  {title:"Tottenham&#8217;s top two striker targets are both playing in Portuguese football", source:"SpursWeb", date:"16 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenhams-top-two-striker-targets-are-both-playing-in-portuguese-football/"},
  {title:"Tottenham’s desperate striker search going down the riskiest route - Hotspur HQ", source:"Google News", date:"16 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiigFBVV95cUxNbDdrNEJZZkV6TGpKVHBWVTNqVHdEMkxLNy1FWDVnMXNYS0FQWV82UmRkRkdVUTdHWFc3S0RSUldIMzZQR0dPU2lkM1ZQbmVIM3RSVl9rdnlxOEt2aV9LWFNiT3N6bUhJS1pvTVdRQWI1dVBvQ2NlUDFtaG8zQXJPdTJYSGZObWRnS2c?oc=5"},
  {title:"'They're all crazy' - Sergej Jakirovic's response to Crooks and McBurnie Tottenham celebration - Hull Live", source:"Google News", date:"16 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMirgFBVV95cUxONHJ2QmgwdkFXWkJJcjJxRFBPMGhqUHdsb3hIUkdSS3dVWUFLbzRkSzJ5T2dHamJxcFJ3WDVEd1JBeTU5cFo3TGRBZXRhRVlsWGUtMkZWdmF6R3NQWFRGYk8wMUFtWE9CRjZGQ0RMYkltcm1FbUc1bEdrQnpGMy02MnpRUk1LOWFUZjhLeGwwOU10dmRSa2RyTkVpN2RRU2xkNllLcnBYanI4OUR5Z2c?oc=5"},
  {title:"Tottenham have one major advantage over Liverpool ahead of crucial Anfield clash", source:"SpursWeb", date:"16 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-have-one-major-advantage-over-liverpool-ahead-of-crucial-anfield-clash/"},
  {title:"Tottenham told to pay £83.7m for goal machine who nearly joined Chelsea as two strikers targeted", source:"football.london", date:"16 Dec 2026", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/tottenham-transfers-samu-chelsea-pavlidis-35062421"},
  {title:"Five questions we want Roberto De Zerbi to answer before Liverpool vs Tottenham", source:"SpursWeb", date:"16 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/five-questions-we-want-roberto-de-zerbi-to-answer-before-liverpool-clash-tottenham/"},
  {title:"Three winners and three losers from Tottenham&#8217;s self-inflicted defeat to Hull City", source:"SpursWeb", date:"16 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/three-winners-and-three-losers-from-tottenhams-self-inflicted-defeat-to-hull-city/"},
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
