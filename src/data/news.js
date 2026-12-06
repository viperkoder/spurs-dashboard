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
  {title:"Tottenham player ratings vs Arsenal as 8.5/10 star shines in the North London Derby", source:"SpursWeb", date:"06 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-player-ratings-vs-arsenal-north-london-derby/"},
  {title:"Tottenham player ratings vs Arsenal - Six 8/10s with Kudus special and Williams-Barnett fearless", source:"football.london", date:"06 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-player-ratings-vs-arsenal-35018972"},
  {title:"Tonali's all-action display but no Havertz threat - Tottenham v Arsenal ratings", source:"BBC Sport Spurs", date:"06 Dec 2026", tag:"Interview", url:"https://www.bbc.co.uk/sport/football/articles/c893reykwez5o?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Tottenham Hotspur 1-1 Arsenal: How the players rated - BBC", source:"Google News", date:"06 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMia0FVX3lxTE1TTkpGdGp0Y1NFVWhFWlo0LWhMTWZKLWg2c1ZCMm9CcHpyWWxtV3JsN2MtZ0dmbndnLXFsMjFteW9GSWl3dS1sYlZtT3l6V0RQbzV3WDZhYV9Ub3YzbDFaTHRmZ1dwVldCRUY0?oc=5"},
  {title:"Tottenham v Arsenal LIVE: Latest score and updates from tense North London derby - The Independent", source:"Google News", date:"06 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMixwFBVV95cUxPN1ZuVWVyYzFwSnA4TkFfem1XT3BiWmxBRFA1b2RJMzVHaHpoQWp3MFN5enBCbE9PRnJaTFB3UnNHaWRSUE1jNTN0U3dpZkFOYUI5ZlAwbWFoR3hubVJZWndub2NfSkszalRweUY5UUhiMXM4R1hWSlE0a2VxT1ZwZHRnTlRWbXZkRW1XZzRIVG1oNTdZcndvVDFUaEZYZlVQMEFCN2FRTHB4bm15Y0I5eVBGVVRtZFA2X1JXbVh3NjdMWS1IOHRJ?oc=5"},
  {title:"Tottenham vs Arsenal LIVE: Gabriel header from Rice free-kick cancels out Kudus acrobatic strike", source:"football.london", date:"06 Dec 2026", tag:"Club", url:"https://www.football.london/arsenal-fc/news/tottenham-vs-arsenal-live-updates-34990769"},
  {title:"Tottenham Hotspur 1-1 Arsenal: Premier League – as it happened - Al Jazeera", source:"Google News", date:"06 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMimwFBVV95cUxNbFk0NUQtbFoydUYtSktaLVdFN3VNSHZHb2E5WUJLSEVBUE1jT2FINkZuaGg5S0pPblQtWEYzeVhKbEt6a2J4Q0ZPdmVIWW9XZUVJd1U0Tm5zQ2g0V2U0empCTEktdXJpZnJ0QWI3QWtYLVdzZElRU1RibnpWdW50ZUEzNmh0NUc3TXRnNlBvSVBTZlJtYkY4OVRuMNIBoAFBVV95cUxPNUo3S2tnUVhPRkhvb0MzRHAyZG5zZjhubmxiMzU5M3VyVVFZNE5tODRFeFJPb2RycTdybVU5eERoM2R0djkwSThxaHNPV2lRZW1kckd6eV9OYzl0RENrNjBNWUt6cTNmN1Zoc3dwa1NIamNYQlVFV1hSa0cwRzBMQ2oxcUxscmtQNnFwT21XX2MxQWU1ZnBIcjFfTjVUdG9C?oc=5"},
  {title:"Tottenham half-time player ratings vs Arsenal as 8/10 star lights the touch paper", source:"SpursWeb", date:"06 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-half-time-player-ratings-vs-arsenal-as-8-10-star-lights-the-touch-paper/"},
  {title:"Tottenham: Positive update on Xavi Simons as return from ACL injury nears", source:"TEAMtalk", date:"06 Dec 2026", tag:"Injury", url:"https://www.teamtalk.com/tottenham-hotspur/xavi-simons-update-spurs-acl-injury"},
  {title:"Kudus acrobatic wonder strike fires Spurs ahead in the NLD!", source:"Sky Sports Spurs", date:"06 Dec 2026", tag:"Club", url:"https://www.skysports.com/watch/video/13620893/goal-m-kudus-37-tottenham-hotspur-1-0-arsenal"},
  {title:"Tottenham v Arsenal: Premier League – live - The Guardian", source:"Google News", date:"06 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMizwFBVV95cUxQODU2N0xrZTFBSXVXZ0ZhR2NTa1VwbnlMSVFQNHZFZEhKZkdLby1nY0I4MHYzdndyUm40R1daWDhsTjh0ZWVhRDEzN3BoR084eE9aeVFhaWVBMG13NElyT3E1NGt2aVJmSF9DOWRFbm9rZTZqamZtQlJteUVVWFUwX1ZYZVdVdHBIR3duaHU0aGYxVjZ6S3BGQ19LNlB0bWo4RWpxd2M1OW9aLU5jZlhPV1oxODNKZGZ6RkFCSjgwRDlBSENoNGdIeDA5bGgzMms?oc=5"},
  {title:"Tottenham confirmed team vs Arsenal - Luca Williams-Barnett and James Maddison start", source:"football.london", date:"06 Dec 2026", tag:"Official", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-confirmed-team-vs-arsenal-35018467"},
  {title:"Tottenham confirmed XI vs Arsenal – James Maddison starts", source:"SpursWeb", date:"06 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/tottenham-confirmed-starting-xi-vs-arsenal-december-2026/"},
  {title:"Tottenham vs Arsenal LIVE! Premier League score updates, news, prediction, lineups and how to watch or stream - Sky Sports", source:"Google News", date:"06 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMi8AFBVV95cUxPSFhmbUJ3dklxZThtUnpkNm92dG16Qk16d2JaalhYQjJ3b3BWY3dSMW9GZkExa1did2JkU2FkYkpHRWpoeWhkSFlHTnp1dmhIdHRPOU9QOW5UcWlPNkpnSGFpNnVXNnJHQVlZV19KWXlvVmx2TUg0c21CT2IyRnljdEt6Y21xZ1A4b1hBQVdwWGw4Mkh5cjVDTEQ5WGVZdzdURnZsZXBaRlJMRkI0Szc1WHc2a1k5RUREWTJuV3M5bFg5NFB4OVY4bnlBeWxpTlVIYUs1bnFybTVNaWZOVFRzYzZkcUFFVFlTWTlEMFBiOVY?oc=5"},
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
