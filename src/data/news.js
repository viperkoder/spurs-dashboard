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
  {title:"An early predicted starting 11 for Tottenham vs. Arsenal - Hotspur HQ", source:"Google News", date:"01 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMilAFBVV95cUxQZUktam9LSGs0N2NZZ2JvcTd3R1dvQUNJbEltUTNET1VCSEVFRlNkWVdZYklJME1ZeGh3QjlHTHd6czhvY1FRVE5pSlFxLVhUY1pOZ2dOejl5b1F2anZlS08tM0xBVGZUcS1mWTFKbjJlMXFvX3lJS1FqUVJRTnRHN1RVUXl2aXllVUdteGJWaklCbTd6?oc=5"},
  {title:"Tottenham have four strikers at top of January transfer wishlist, including Aghehowa", source:"SpursWeb", date:"01 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-have-four-strikers-at-top-of-january-transfer-wishlist-including-aghehowa/"},
  {title:"Tottenham have the &#039;highest rated&#039; player in his position across the entire Premier League this season", source:"SpursWeb", date:"01 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/astounding-jan-paul-van-hecke-numbers-show-tottenham-upgraded-on-luka-vuskovic/"},
  {title:"Astounding Jan Paul van Hecke numbers show Tottenham upgraded on Luka Vuskovic - Spurs Web", source:"Google News", date:"01 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMitwFBVV95cUxPVjQzaFVTSUVmR1RqRTFocGNWNVZLWUFiZ0o3U3dWbzU2dWdZalhFNHctU2d4TTlKRVlMUDAzX3BQMXFEWGFHeFVTa2czb2ctY3NfcGlHUEoyYzJ5cnZoN3V1Y2x0UFc5aE5CcDlDWm43Y3VGaGQtUEJoTTdSMV9yZzA4cTB3UGg1MGphY2lnVXhWSFV0dWJ6YlJMeFZud1BsaUNlWGQtdThSMTc1Zks2dnpRMXJsY3M?oc=5"},
  {title:"Striker with 90 goals in 111 games dismisses Tottenham and Man United links as fake news", source:"SpursWeb", date:"01 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/ivan-toney-dismisses-tottenham-and-man-united-transfer-links-as-fake-news/"},
  {title:"Ivan Toney dismisses Tottenham and Man United transfer links as fake news - Spurs Web", source:"Google News", date:"01 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMisAFBVV95cUxOQ2lnQzI0T1VPNHROWFNEalFldm13UWFLY1Z6aEFoaUZBRzRrSk42SmhoZ2w2Xzh1TTNGN1ZKc2hidzZuUFJJWmNtcDRFQUhha0NWYmhnRVBTSnJNVlRONXM1UExMMy1qWktHblQ2MmE3YlVrX0xrVENtcVFrVVNjVUNrWFdBYWRmMWFGejg4TXd5b01nTVk0dzVoYzh3dkp2U1ZEbVZCRGlTZ0xrSWozRA?oc=5"},
  {title:"Richarlison to Man United update from Fabrizio Romano as Tottenham look to cash in", source:"SpursWeb", date:"01 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/richarlison-to-man-united-update-from-fabrizio-romano-as-tottenham-look-to-cash-in/"},
  {title:"&#8216;Spurs are not a great watch&#8217; &#8211; Chris Sutton&#8217;s Tottenham vs Fulham score prediction", source:"SpursWeb", date:"01 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/spurs-are-not-a-great-watch-chris-suttons-tottenham-vs-fulham-score-prediction/"},
  {title:"‘Spurs are not a great watch’ – Chris Sutton’s Tottenham vs Fulham score prediction - Spurs Web", source:"Google News", date:"01 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMitwFBVV95cUxPeUVVZjJjQWpXdFV6QVJwcGJuaHVJVzhOd1NvSXZJQ3NCRG5zOE1LZDVpeS11TXlwZGZzU0dMaWt6VkZVUGtqWUtQcXR5cU11UUFaSWNfb0xaZ3l5b1ZhMXVmN2hDeHc0RnNiYVpCWFp2aGZyS01DWFhidWRMR0dvSDNCSUNyc05oSzJUUGJBemdHaFVTYWFDYmZPbFZaY2Q1OXcxVXJYN3R6Sk9BdXI2Z3FxS0VYNGM?oc=5"},
  {title:"Tottenham reveal how they now measure academy success, including Will Lankshear hint", source:"SpursWeb", date:"01 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-reveal-how-they-now-measure-academy-success-including-will-lankshear-hint/"},
  {title:"Tottenham legend Jermain Defoe set to return to management after Woking disaster", source:"SpursWeb", date:"01 Dec 2026", tag:"Injury", url:"https://www.spurs-web.com/spurs-news/tottenham-legend-jermain-defoe-set-to-return-to-management-after-woking-disaster/"},
  {title:"Last 10 Tottenham players to score a Premier League brace before James Maddison, no room for Harry Kane", source:"SpursWeb", date:"01 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/records/last-10-tottenham-players-to-score-a-premier-league-brace-before-james-maddison-no-room-for-harry-kane/"},
  {title:"Tottenham vs Fulham predictions: 8-1 Bet Builder tip, team news and odds - Racing Post", source:"Google News", date:"01 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMi4AFBVV95cUxPZzZkVURidWxFQVpWcWZZSDBvOEl2Y3N3MnpHeUNMV2xwNW9Bd0J2cjhLdThsaFRPTWF3bjdMVHJtbHBGSl8tMll6bGo5TWxRMVI0TGdQZzdOX2FfRUh6NUN3LWNCLXVkWXhHbTF1SURid3dNUVpLZ3FhU1FWV2ROeDRzVGwtb2FMRi1mUUxscXR3YlpIVVBocjlGUFVXQm5xbWlRVU01cWJFVzJ6X3duT1VVczJJVkhOVlU1V3VHOEU2N0FoVG52S0xOU2p5UXBYaE1Jbm4xU2hNYk1LN29Naw?oc=5"},
  {title:"Tottenham monitor £26m former Juventus striker who has scored 25 goals in 49 games this season", source:"SpursWeb", date:"01 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-monitor-26m-cruzeiro-striker-kaio-jorge-after-25-goals-in-49-games/"},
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
