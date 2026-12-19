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
  {title:"Inter Milan overtake Tottenham in race to sign Antonin Kinsky competition from PSG", source:"SpursWeb", date:"19 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/inter-milan-overtake-tottenham-in-race-to-sign-antonin-kinsky-competition-from-psg/"},
  {title:"Gakpo shows why Spurs wanted him; Donnarumma proves a problem for Man City", source:"Sky Sports Spurs", date:"19 Dec 2026", tag:"Club", url:"https://www.skysports.com/football/news/12040/13625687/xxxx-premier-league-hits-and-misses"},
  {title:"Tottenham press conference LIVE - De Zerbi on Solanke, Fernandes and Liverpool", source:"football.london", date:"19 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-press-conference-live-de-35080093"},
  {title:"Gakpo double helps Liverpool beat Spurs - BBC", source:"Google News", date:"19 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiZkFVX3lxTFBqMEo3VEFIRjF1V0pJanNVdVhFaUVkRG5YakdMVGxkd3NVWnVFZTdiTmRGUWxydGVNNWhMekdETUViSFhIZmlXekphNm9odFh2ZFZmcVRmNjFLQ1dGM3NEMU41c1lNdw?oc=5"},
  {title:"Gakpo stays cool amid bedlam to fire Liverpool to victory over Spurs - The Telegraph", source:"Google News", date:"19 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiqAFBVV95cUxObWVSSEJZRDVmZlBrZFY3MFl1bW9uV0FtZU8wVUhZZDBONkZuN1ZQMDdWZUltRGpDbUxCNUM0dnlQbGhIOWQtXzJSOVFXOFNLTzdweTZmeG1zYW1oVEdhZFIzREphRG1sblhYOGVCY1hyVWJ3TEpCZGRTeGZpS1FvZ2h4Uk5VMXFKTkxlME9fX0tCRDBMNU1DZkxqVS0xTmZaVzRvdUtIcm0?oc=5"},
  {title:"Liverpool vs Tottenham LIVE: James Maddison goal but Cody Gakpo scores twice", source:"football.london", date:"19 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/liverpool-tottenham-live-mateus-fernandes-35073239"},
  {title:"Roberto De Zerbi gets response from Cody Gakpo as Tottenham transfer discussed", source:"football.london", date:"19 Dec 2026", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/news/roberto-de-zerbi-gets-response-35080056"},
  {title:"Tottenham player ratings as 4/10 star hands Liverpool an early Christmas present", source:"SpursWeb", date:"19 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/tottenham-player-ratings-as-4-10-star-hands-liverpool-an-early-christmas-present/"},
  {title:"Tottenham player ratings vs Liverpool - Solanke nightmare but one Spurs star gets 8/10", source:"football.london", date:"19 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-player-ratings-vs-liverpool-35079796"},
  {title:"Gakpo hits double to haunt Spurs again as Liverpool go third", source:"Sky Sports Spurs", date:"19 Dec 2026", tag:"Club", url:"https://www.skysports.com/football/liverpool-vs-tottenham-hotspur/report/559600"},
  {title:"Gakpo stars while Solanke flops - player ratings for Liverpool v Spurs", source:"BBC Sport Spurs", date:"19 Dec 2026", tag:"Club", url:"https://www.bbc.co.uk/sport/football/articles/crkgvg1k3qdyo?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Liverpool 2-1 Tottenham: How the players rated in the Premier League at Anfield - BBC", source:"Google News", date:"19 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiaEFVX3lxTFB3LW1QRTNTbG5qTWN2eElRaFdsS2N0dHdIODM5SXNLV2VWMlNWMXRvZGlUOU95RWlwUmdCTXVVTTJLSkt3a012RzViR2pTRWFoYk9CMUEtMW5pa3V5LWlGTFJVSDBqUHdx?oc=5"},
  {title:"Liverpool 2-1 Tottenham Hotspur: Premier League – as it happened - Al Jazeera", source:"Google News", date:"19 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMipgFBVV95cUxQZ3BFakFoWmEtQnNPQ0M1LXpOeXNZeG5qaVJkUjlwdW85dUV6dk12Y1hOS0NpeHdsakRVMlczM0RnVFo5YWd0MjlDTGxmaGJvc29vbktOQnJCUkpLUXdfb0tyUlhQeU9HU25jSVY2WTk5OVpHWG5XYjVaVTBZeDkwbC1tNDlFOUVVR0dsd2dIa2I2NUhEbk5RczJhSG0zLVdIT2FWZUtR0gGrAUFVX3lxTFBNLVJRQ2UyLXJFazhaNklNU0pNbDdOYkVDV0F3Um00dXFfVWtPeElpT1Zob0VManplQ2ZPaHNRdWg4ZFZsdTJSWUJZZGIzeFAtekJ0OW4zbHlXb2VOMUstSXEteENEbjR5eHlTQkZRZFZiUGtSQ2c5NHRYUEk5UkpXN2VVTHdhNHpNcWNPVlAzZW1WRlFtTDZDdUs0ZnZmQmhCYWdmcjZ3ZnRGYw?oc=5"},
  {title:"Tottenham half-time player ratings vs Liverpool as 4/10 star fails to impress", source:"SpursWeb", date:"19 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-half-time-player-ratings-vs-liverpool-premier-league/"},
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
