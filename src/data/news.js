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
  {title:"De Zerbi reveals what he just told Omar Marmoush about Tottenham struggles", source:"SpursWeb", date:"13 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/de-zerbi-reveals-what-he-just-told-omar-marmoush-about-tottenham-struggles/"},
  {title:"&#8216;We have to go strong&#8217; &#8211; Roberto De Zerbi reveals Tottenham&#8217;s January transfer plans", source:"SpursWeb", date:"13 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/we-have-to-go-strong-roberto-de-zerbi-reveals-tottenhams-january-transfer-plans/"},
  {title:"&#8216;Magic&#8217; Mikey Moore earns rave reviews in German press after Köln brace, Tottenham will be thrilled", source:"SpursWeb", date:"13 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenhams-mikey-moore-earns-rave-reviews-in-germany-after-koln-brace-vs-leipzig/"},
  {title:"Tottenham face Van de Ven selection dilemma as Hull prepare to welcome back key man - Opinion", source:"SpursWeb", date:"13 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/why-tottenham-should-rest-micky-van-de-ven-against-hull-city/"},
  {title:"Why Tottenham should rest Micky van de Ven against Hull City - Spurs Web", source:"Google News", date:"13 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiugFBVV95cUxOTVpVMy1mX3MxcGdtVEdsMTNTWWNqZXYwdWtNdjhHOGMyU1VOQ3pPS292ZWJfRE5UWHBZdU1YT2ZhYTRWb2FZdDhtXzJ0UUs3MmdoUkl2N0lEQkxNQWEzT091bVJtYUh2M1ZBMEFmRDlOWWZ1V3RMbFlKaTVfUGNCUS1xVy1CeXZab1F1RTZQRDFMQUpEN1Zma0ozbkptdWotRGZCbEVtSlVMd09kUEdYaDh0YUZpLUVxakE?oc=5"},
  {title:"Bayern Munich eye Tottenham wonderkid as Spurs&#039; transfer stance emerges", source:"SpursWeb", date:"13 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/bayern-munich-eye-mikey-moore-transfer-as-tottenhams-stance-emerges/"},
  {title:"Bayern Munich eye Mikey Moore transfer as Tottenham’s stance emerges - Spurs Web", source:"Google News", date:"13 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMiqAFBVV95cUxNMENmNnljYUNJazB6MkdWRVU5Q2RnNXBwSUdtSk8xeDZvRUVOd2dxWDkxN0lSTWNnVXlOZVlMLV9JMnVhNkNxdXhfa2ZXUGl5UFJSaVZPck9tRy1VZTgzMjJKWFZEUGNMODlvaFljVVFMUXBKSkRxTGpOUHkxOEhOejIyQ3BZYzlxOGlSRGJENnppZVV3LW40QVpjUmZHUlA3VklUWnd6ZFo?oc=5"},
  {title:"Tottenham have three stars who could be key to beating stubborn Hull City defence", source:"SpursWeb", date:"13 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/tottenham-have-three-stars-who-could-be-key-to-beating-stubborn-hull-city-defence/"},
  {title:"Destiny Udogie price revealed by former Tottenham man amid Man Utd links - TEAMtalk", source:"Google News", date:"13 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMihwFBVV95cUxPVGRJQlZYQXI4QWl5bXcwTjVfdzNfWmU5N0F6N0dVbk12MDR5ZnM4UlBlZUVONGJOQnBXUGlBbDh0NlNBd1Q0NzNrMlAzTHlCcWEyR3k1MUtxZWhfNVctRDV5eGd3QUF0S0czYkZBOTlwQkNEU2JBU1p6MXRpNVVoZks5ZURyVjQ?oc=5"},
  {title:"Mikey Moore reveals how Son Heung-min helped him at Tottenham after two-goal display", source:"SpursWeb", date:"13 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/mikey-moore-reveals-how-son-heung-min-helped-him-at-tottenham-after-two-goal-display/"},
  {title:"Tottenham face the Premier League’s biggest clash of styles against Hull City", source:"SpursWeb", date:"13 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/tottenham-face-the-premier-leagues-biggest-clash-of-styles-against-hull-city/"},
  {title:"Tottenham eye double transfer swoop that could repeat Kyle Walker masterstroke", source:"SpursWeb", date:"13 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-eye-double-transfer-swoop-that-could-repeat-kyle-walker-masterstroke/"},
  {title:"&#8216;Tottenham offered £7.5m for me last summer but I said no&#8217; &#8211; Peyton Miller", source:"SpursWeb", date:"13 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-offered-7-5m-for-me-last-summer-but-i-said-no-peyton-miller/"},
  {title:"Tottenham closely watching stunning Ligue 1 star in same role as summer signing", source:"TEAMtalk", date:"13 Dec 2026", tag:"Official", url:"https://www.teamtalk.com/tottenham-hotspur/watching-nazinho-monaco-spurs-summer-signing"},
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
