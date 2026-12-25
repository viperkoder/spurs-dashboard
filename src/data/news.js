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
  {title:"Alan Shearer predicts more frustration for Tottenham against Bournemouth", source:"SpursWeb", date:"25 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/alan-shearer-predicts-more-frustration-for-tottenham-against-bournemouth/"},
  {title:"Tottenham may add £60m to January transfer warchest as Roberto De Zerbi allowed to splash cash", source:"football.london", date:"25 Dec 2026", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/tottenham-add-60m-january-transfer-35069161"},
  {title:"Tottenham Hotspur vs. Bournemouth Premier League Preview - Cartilage Free Captain", source:"Google News", date:"25 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMixgFBVV95cUxQRm5mR3pFamE4R2FsdkxaemhYcDM1X3NfOVZ0NnRsYk1rdms3ZHNmMHQ1UFJ5RkQ1STVFSl9ueDVULTF1UGpYWXJfNzVFbWdORWo1SmE1aG1JZHlrdlh1Q3R0UG53SnJCVExaTjhocEtQVU1ZencyNWVRTTZwVHJsVjNLM0o3M1VVNEt1TjRjWEVsTmlhUC1USmFhNENEZndZLW5aeE1BZnp3OEgwMXE1SGYtSkNNU2JrbzhkcmlnZ0F3SDN1VGc?oc=5"},
  {title:"Richarlison reacts as Tottenham confirm £10m January transfer - London Evening Standard", source:"Google News", date:"25 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMioAFBVV95cUxQdFRxY0hmSzB6TWxoOUFOSkNNb2M1WXRIRG9zZWx4dDJhSnFaYkZKWjVBQVZpM2ZZQ1ZGTGtqSjJVb2hiaW8wSEhPNXFSUi1ZcnVYQ2tLcDNpMEk1NVAtaWYwam1COTl6dkJham9iaGQteUFXNk9hUjRRQUh6cm9yV0ZaTlRrVzZ0THhVN0NmcVBfV1NmWTVzc3VHS0dwVG1N?oc=5"},
  {title:"Chris Sutton predicts Tottenham vs Bournemouth score in four goal Boxing Day thriller", source:"SpursWeb", date:"25 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/chris-sutton-predicts-tottenham-vs-bournemouth-score-in-four-goal-boxing-day-thriller/"},
  {title:"Tottenham are wasting Mateus Fernandes' key weapon, stats prove it - Football Insider", source:"Google News", date:"25 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMiuAFBVV95cUxQNk5MOHA5dEpMOWZtSXR6anV2WjNZeXVxLWFkYzY5UHRmTmRJWjY5THlRTDBTcjRldUlQdzNfS3FEMmpCalVCbHpYbl93S0V4eXZueVFzSTY1a2lfUXpsUnVpNm5CV3F5LVM4WE01cTgzaDdfNEFma1pzRGt6a2xPMlotcjdndmNzMWtJZG9OVVhMd0Jha1p1akRyakxXWF9mNnZKamtuYVpYZ1ZGLTR1UXo1M0xaV3RG?oc=5"},
  {title:"3 Roberto De Zerbi changes that will lead to a Tottenham win vs Bournemouth - Hotspur HQ", source:"Google News", date:"25 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMirwFBVV95cUxOUUcyWndTYU55OENSY1kweHlWWTRxSW1PLWc1dnVlSHA3TEdTRmZXOG1STUNQajVKTW1jWUNiNVZDaUR4aFZ1SjktOVM2LVdmRXZIRUUtOGlvdzJwNGRPbUFrNkFzazEyaFZmUlZ1VUltV1FyNEFUUzZNVzRGUDN4YnhTTThPYVpyVHNsNGJ4TTJnbGgyQ3llejlpNmhIandQVWd2QlFjTl9td1cyaGJv?oc=5"},
  {title:"Video: Xavi Simons looks excellent in finishing drills as he steps up Tottenham return", source:"SpursWeb", date:"25 Dec 2026", tag:"Injury", url:"https://www.spurs-web.com/spurs-news/xavi-simons-looks-excellent-in-finishing-drills-as-he-steps-up-tottenham-return/"},
  {title:"6 Transfers Tottenham Can Complete In January - GiveMeSport", source:"Google News", date:"25 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMijAFBVV95cUxQaWRNRTBxZG5JdWhsN2cwSjFVWFJhbFY5aWVGTGc5RENjU0R2UkRKLWo0ZmZObTZtel96ZE9QcG0yWGFIdUF0SkJWNVdUUU94aXBuSHoyZG51dFRRRGhGcmlFQmJxWVZBcHljUEowcHBRNzJJMk9oZVkycUdtYlJ1bk11dzVBYk5ENE85Uw?oc=5"},
  {title:"Tottenham&apos;s dream January window as transfer trick bags £70m striker and 5 moves sealed", source:"football.london", date:"25 Dec 2026", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/tottenhams-dream-january-window-transfer-35099523"},
  {title:"Spurs re-enter talks to sign their best attacker since Heung-min Son - Football FanCast", source:"Google News", date:"25 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMiqAFBVV95cUxPNXRaLUNfODN3OEoyUVk1Uktscmo3MVprcTItY3k4Q0hFQVBDS05DdTYwMndMMEVoZHBVUGhpNnMtZnh1bHc5Y1VnUmUyQVNyMG1pdm9NUmI4SFRjTXRxT2Yyc2tsNklKQTlFWTFnNGNwVXA3RlU3cFVTa1JiVzQyc1RqOVR4M19FaTVFZFc0WnRoay1kNnNEVUtTTnZtVjc3X21IQUl6dy0?oc=5"},
  {title:"The 9 players set to miss Tottenham vs Bournemouth after Luca Williams-Barnett update", source:"football.london", date:"25 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/9-players-set-miss-tottenham-35096314"},
  {title:"Tottenham receive good news and bad news for hopes of signing Alejandro Balde", source:"SpursWeb", date:"24 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/tottenham-receive-good-news-and-bad-news-for-hopes-of-signing-alejandro-balde/"},
  {title:"Mateus Fernandes is worst in Premier League at one thing, shows why he&#8217;s not a Tottenham regular", source:"SpursWeb", date:"24 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/mateus-fernandes-is-worst-in-premier-league-at-one-thing-shows-why-hes-not-a-tottenham-regular/"},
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
