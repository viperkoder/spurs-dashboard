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
  {title:"Tottenham vs Bournemouth LIVE - Goal and score updates, confirmed team news, live stream details", source:"football.london", date:"26 Dec 2026", tag:"Official", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-vs-bournemouth-live-goal-35084040"},
  {title:"&#8216;You have to spend money&#8217; &#8211; Roberto De Zerbi sends clear message to Tottenham hierarchy", source:"SpursWeb", date:"26 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/you-have-to-spend-money-roberto-de-zerbi-sends-clear-message-to-tottenham-hierarchy/"},
  {title:"Roberto De Zerbi admits he regrets not signing 31-year-old hero for Tottenham", source:"SpursWeb", date:"26 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/roberto-de-zerbi-admits-he-regrets-not-signing-31-year-old-hero-for-tottenham/"},
  {title:"Harry Redknapp sets minimum target for Tottenham and says one star is &#8216;unlucky&#8217; not to play more", source:"SpursWeb", date:"26 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/harry-redknapp-sets-minimum-expectation-for-tottenham-and-singles-out-one-summer-signing/"},
  {title:"Tottenham summer signing joins former Spurs defender in WhoScored’s Team of the Season so far", source:"SpursWeb", date:"26 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/tottenham-summer-signing-joins-former-spurs-defender-in-whoscoreds-team-of-the-season-so-far/"},
  {title:"Tottenham XI vs Bournemouth: Predicted lineup and confirmed team news - London Evening Standard", source:"Google News", date:"26 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMi8gFBVV95cUxOZE1nWFRwZWtWOEVydUw4dXNQMUpLSl9nSnN1RUd0bVE0cXJ1ZGpuU21DYlNiNVpUWVBUTUxxZ3VGVFpBcE5rYnQzNFVRU2p3bGY2Sk05WkNDcENjRW55YXZjaUd2aUUzVVhRRGt2S25ubF9sT1VveUZYLUJoQ0FWZm81U2lxMm9NdzVFNWhGcEk3N0N1MGl0dFE5Zm9XcU93NGkwODFTWngyWFI0ZHpvanFWb082dFFXRUJya01PZ0FZVENCdjVxX0pvUWNGTTZ2VkttRUNwSEk1WTNWVFJJeEJfLXlIMllIbEhkOHVISUg5dw?oc=5"},
  {title:"Tottenham guaranteed to be without nine players for Bournemouth as squad decided - Football London", source:"Google News", date:"26 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMipAFBVV95cUxONU5QcFRzUUJNdXF3bndTR1lvTTZ0QVBoSnNUamNTOFRXQlM4U2N1SnU0WUd4dnB2NVNSVGE0VmZ2S1VIUEh0aWtCODlzS0NuUzNZS0VIM0hScDZpV2gxaWV6Vl80UHg3Zk8xZ0lBQ25lc0JGbk50UXFGMHRHZ3NJSmtiR1djU19Ja3AwbXdpYlBnVjlTV1ZGWmtWMEE1bnJmVHdiQQ?oc=5"},
  {title:"Club adviser: Tottenham transfer 'chain' could end with Omar Marmoush sale after deal agreed - Football Insider", source:"Google News", date:"26 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMi5wFBVV95cUxNVWlEaFVYdFhwV0JYRlpvVE53Tmh0NzhxNENFbFc5eS1nUS13cnhfb2QzVGJfckVZWWh4elEtSG1xMkgwcEdNSjNUQTVaZDlEWVhuWHpGaWRycXBnbVoyMHc0VkNVbjRtaEFvbFo2Z2JjNFRZRXhEZXE5V1VGZks0b1kyOGFEQUdTei1HdzNhVUJFbzgzTlRZLUtPSmNNbXY0Z01nZzREdlhGRkZFS09nY0REQTYzazBhNjVjRjFvQWpLUXlYbjBUXzRkang2Y1NoODVRdnJBZHpxRjZjemdWb2FHY05Dc2M?oc=5"},
  {title:"Tottenham vs Bournemouth Prediction, Tips and Odds | Premier League - TNT Sports", source:"Google News", date:"26 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiogFBVV95cUxQdGhyVnZGWmZ0UUkxUjA1NV9iYklCcnZCTG5zdDFmNDZHUk9CYlE1eC1CTGVlZUI5UmRlU0NYT3UwZm95dzM1UjRjakd3dGJVNm9keU1nNlF2dWhtNURUYjc3UlVSQmRTZ2R1ZVNGcl94YVBudGtZWWZXeDg4OUJWV2czNzVPUE42X25Wd3ZYNGpsR3IyVjA2SEZzVlRuM0lGMGc?oc=5"},
  {title:"Spurs could see £120m bid accepted to sign their biggest talent since Bale - Football FanCast", source:"Google News", date:"26 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMiqgFBVV95cUxOVkZrU2F3U2ZKczhsRkhYcS1qbThvajZMTDJMRk1wY0NZLWltY1VycUJ3T2VBWmlRUmVRbkxmZDlMSmRIQVJZTHk3MDEzVUprc0NzdGtZSWJ6NHE5SmI4SEVvNTM3RUFuekVXNENWOV9EVDRiaVJuMU44aUJ3dzdwamxVeWNfWTFFOHZWT05aSmJCVkRhM1JTMUdlQ1U0R2t6dWNFaEtzeVp4Zw?oc=5"},
  {title:"Tottenham predicted team vs Bournemouth - De Zerbi mixes line-up for double festive clash", source:"football.london", date:"26 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-predicted-team-vs-bournemouth-35105278"},
  {title:"Roberto De Zerbi picks out biggest Tottenham change and the stats that back up his claim", source:"football.london", date:"26 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-news-de-zerbi-bournemouth-35096956"},
  {title:"Tottenham ready to meet £25m asking price and send officials to Brazil for transfer talks", source:"SpursWeb", date:"25 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/tottenham-ready-to-meet-25m-asking-price-and-send-officials-to-brazil-for-transfer-talks/"},
  {title:"Arsenal send scouts to watch Tottenham target who could replace Pedro Porro", source:"SpursWeb", date:"25 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/arsenal-send-scouts-to-watch-tottenham-target-who-could-replace-pedro-porro/"},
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
