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
  {title:"Richarlison agrees to join Trabzonspor from Tottenham", source:"BBC Sport Spurs", date:"22 Dec 2026", tag:"Club", url:"https://www.bbc.co.uk/sport/football/articles/cmdxx6kdr9p7o?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Tottenham vs Bournemouth head-to-head record could be a good Boxing Day omen", source:"SpursWeb", date:"22 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-vs-bournemouth-head-to-head-record-could-be-a-good-boxing-day-omen/"},
  {title:"Three obvious Tottenham starting XI changes for Bournemouth clash after Liverpool bruising", source:"football.london", date:"22 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/players/tottenham-lineup-bournemouth-williams-barnett-35090372"},
  {title:"Tottenham: Move for €100m-rated striker in jeopardy as 55-goal star makes decision &#8211; report", source:"TEAMtalk", date:"22 Dec 2026", tag:"Club", url:"https://www.teamtalk.com/tottenham-hotspur/samu-aghehowa-spurs-move-doubts-transfer-choice"},
  {title:"&#8216;A player we admire&#8217; &#8211; Trabzonspor hint at Tottenham deal as Richarlison starts medical", source:"SpursWeb", date:"22 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/a-player-we-admire-trabzonspor-hint-at-tottenham-deal-as-richarlison-starts-medical/"},
  {title:"Tottenham predicted line-up vs Bournemouth as Luca Williams-Barnett returns to XI", source:"SpursWeb", date:"22 Dec 2026", tag:"Injury", url:"https://www.spurs-web.com/spurs-news/tottenham-predicted-line-up-vs-bournemouth-as-luca-williams-barnett-returns-to-xi/"},
  {title:"Tottenham have already made up their minds on Ollie Watkins January deal - Insider - Football Insider", source:"Google News", date:"22 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMizgFBVV95cUxQMnJ5UWhVQ0JrNTNRSjBUeklmSUJMX1NZYXN2THlGWlJvcTJNSlZEaDZqMHgyT1h3VHdfaUJxMzA1eW5raVg4a1FSMXU0UWVJNGI0cnhVRV9CTmh1RXFDdlJRRWRUVDg2Q1o4b3J4OXpsM3k1ajJnR21WbFEwdURObDY1TlNud2Z6aC1lY1BKTjQ4NjlBNGxEUjNuUi1VNFNjZl91R0F4eGdhZENiTWFqdzhyYnFGUUZvcUpHM2dfMC0xaVUzT1FKSEg2U0lxZw?oc=5"},
  {title:"Tottenham transfer update: Pedro Porro&#8217;s &#8216;dream&#8217;, surprise £17m profit and De Zerbi reunion", source:"SpursWeb", date:"22 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-transfer-update-pedro-porros-dream-surprise-17m-profit-and-de-zerbi-reunion/"},
  {title:"Inside Anfield: The best views and unseen footage from Liverpool 2-1 Tottenham - Liverpool FC", source:"Google News", date:"22 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMirwFBVV95cUxNUzN5cGI2ZWVOZDBmSFBNd0tsdG1MWmZPRklyZHpKLWFCVzJtOU83SExZM2pIM3EzbkFvT2VTaDFBRTczMXBPSE4xM1VvTTk1bnlnZXJxc0xrTHB0MUZmd0Y3TXVTNUdab0hqb1RUMXdHaXJ5NndwUnFXWXpfa0JCNnBSNUdldVpXdUFOaENKNWZuS0J1WnV3Y0licGEwVUxjRVNHZWpMMVNJWXFNWHZN?oc=5"},
  {title:"How to watch Tottenham vs Bournemouth on Boxing Day: Kick-off time, TV channel, team news, predictions", source:"SpursWeb", date:"22 Dec 2026", tag:"Fixtures", url:"https://www.spurs-web.com/spurs-news/how-to-watch-tottenham-vs-bournemouth-on-boxing-day-kick-off-time-tv-channel-team-news-predictions/"},
  {title:"17-year-old scores 94th-minute winner as Tottenham U21s come from 2-0 down to beat Brighton", source:"SpursWeb", date:"22 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-match-reports/tottenham-u21s-brighton-armend-muslika-comeback/"},
  {title:"Tottenham want four new signings but January dilemma awaits - London Evening Standard", source:"Google News", date:"22 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMikAFBVV95cUxPbklZZGpxb1FVMkVOY2dPX1M1Y3ZMekh1dlRsSlNiaTdSREgxX0picmd3Vm8zeEtBNEZKbGhFMnlwaDk3bEhrR0FqN21DYkNISDZUY2hGRDdXQ0xwUlU3SFpoQW5pT0h3aGRPS2FnU3NsZGdJWTBJZU5EQlpPenVuNHlfOEJOSmNVdG5sdlJ3QUo?oc=5"},
  {title:"Jan Paul van Hecke names the two Tottenham problems Roberto De Zerbi must immediately fix", source:"football.london", date:"22 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/van-hecke-de-zerbi-spurs-35085267"},
  {title:"Tottenham have been given four transfer green lights worth £152m - Football London", source:"Google News", date:"22 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMisAFBVV95cUxPMk1HQlpkRE9kYzNMb21hWDN6Tk5aVVp1bmhJZ3NkMzN2bWZYMno5NENlN3ZwVWw2WTZHN2lCWmNHSVA0U284YjZFbTlhWHlvSnlNUG10Sm8wWDU1U0ZwanM0cHBJY29YZ3g4S0NBN3duV19sLUxVcjU0aXJ2cktzQU1oQjdWNG1uVm1BT2pPZUNSMGctM2h0eS00N05QQ3dUVmRlODFtRzQ2aGFic01MRdIBtgFBVV95cUxORzV5ZGJYSVZpMTlCWEtYUkpoZ25IVmtsWUFTYTJwdDdIRjZmU0diUHpPT2MtV1loNkJEMU1hU3h0UWhHbmpqT0s3MjE5S0x6WXc4M19vQU1QM2hCYkk1MXhROXEyZGlvM2U5aXdfMDQyLXhYQWEwRVk2YmM1eUdycWFpcVB0OGdxdV91aTE3LUlSOGotc0cwTjNEQ1JicS12Sml4Umo2TjBWNXJsazRkaHpEWExjQQ?oc=5"},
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
