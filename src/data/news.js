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
  {title:"Former France and Spurs keeper Lloris retires at 39", source:"BBC Sport Spurs", date:"11 Dec 2026", tag:"Club", url:"https://www.bbc.co.uk/sport/football/articles/cq9vw4n2g01po?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Former France and Tottenham goalkeeper Hugo Lloris retires at 39 - BBC", source:"Google News", date:"11 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMia0FVX3lxTE9iRjkwNXBwenM4UGVvMURCMVY2WEFCMjFGaHZtbWh0ckhmYXFLcEIyS0NtT0Fia21zYUtxa1h6ZUx1T0NvdTQxbGZNdThCbHpUVk1VcU0xT2JSNlFmcXFTdnJON0kwNmZZaFhn?oc=5"},
  {title:"£25m for Will Lankshear? Middlesbrough set firm January stance amid Tottenham clauses", source:"SpursWeb", date:"11 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/25m-for-will-lankshear-middlesbrough-set-firm-january-stance-amid-tottenham-clauses/"},
  {title:"Tottenham ramp up £42m Gustavo Varela pursuit: Monza striker scores every 93 minutes", source:"SpursWeb", date:"11 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-ramp-up-42m-gustavo-varela-pursuit-monza-striker-scores-every-93-minutes/"},
  {title:"Tottenham Hotspur 1-0 Charlton Athletic | WSL highlights - Sky Sports", source:"Google News", date:"11 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMipwFBVV95cUxOdy1paTBLRlhVU1dpdW9yaWZjbTc3eVZTMko4VF8wVjQtMjgtcnZJOHktM0pCOVhSS25zNFlNTVF6THdkWlBTX2tna3lGckRSQm10RHJMTE95NzBNalNXaWtqMkpVbHJ5bkZwWUM5LTROakxrTV9IM2p1dDNRZ0ItQ2Q2dXRLa3ZZTF9KaUsyMmV0ODItbTFFOW5lYTJ5bjVXVzJuSXhhYw?oc=5"},
  {title:"Jamie O&#8217;Hara urges Man United to beat Tottenham to midfielder who could be &#8216;the future&#8217;", source:"SpursWeb", date:"11 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/jamie-ohara-urges-man-united-to-beat-tottenham-to-midfielder-who-could-be-the-future/"},
  {title:"Tottenham relegation hero dreams of joining Manchester United but it might not be that easy", source:"SpursWeb", date:"11 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/fabrizio-romano-reveals-what-richarlisons-dream-destination-is-in-january-tottenham/"},
  {title:"Ian Wright thinks one expensive Tottenham summer signing is &#8216;struggling&#8217;", source:"SpursWeb", date:"11 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/ian-wright-thinks-one-expensive-tottenham-summer-signing-is-struggling/"},
  {title:"&#8216;They could finish third&#8217; &#8211; Gary Neville throws his reputation behind big Tottenham prediction", source:"SpursWeb", date:"11 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/they-could-finish-third-gary-neville-throws-his-reputation-behind-big-tottenham-prediction/"},
  {title:"Second Tottenham legend announces retirement just 48 hours after Christian Eriksen", source:"SpursWeb", date:"11 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-legend-hugo-lloris-announces-retirement-just-48-hours-after-eriksen/"},
  {title:"Tottenham legend Hugo Lloris announces retirement just 48 hours after Eriksen - Spurs Web", source:"Google News", date:"11 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMitgFBVV95cUxPc1V3MEZwWHNhYmJZWFFzX2hZbVhVRFBTTEV5RTlzS2ktMHFTay1RMnlMbXgtQlJKX0VWMi1OY0RXYWNISl9oVjVfSkZHUHBtdUJRcUZVNlJPMDlPVTN3NV9yYUlULUdXYUNZWFc1U0Y0c0M1UHRYUXdHYTRpZGlPY3BrdjRod25NNjFhV0NFWUpkbkZVZVZZVl83VXlmMkZzN2hrRXhBTS1RaEd0M0VGOWd3cVJRdw?oc=5"},
  {title:"Tottenham handed double blow in Nicolo Tresoldi race as Harry Kane comes back to bite them", source:"SpursWeb", date:"11 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-handed-double-blow-in-nicolo-tresoldi-race-as-harry-kane-comes-back-to-bite-them/"},
  {title:"Hugo Lloris announces retirement - Tottenham Hotspur", source:"Google News", date:"11 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMihAFBVV95cUxNTnJ5UER6WmRoaUlXdldLdHl1WHlmcVNFbnB3c1BGSmdlelFYRUU1SHc1N0FkQXkzellzSzJtQUdJamJITS10Z2dxOEtmWVowMm1tSEl2Z3NmNU02OUVLaVJLX3FkZ0txdGVMOVBKVFk1RlhMUkdkckh6bTR6UjMwVEptZ3c?oc=5"},
  {title:"Tottenham could finally be handed chance to land Morgan Gibbs-White after latest twist", source:"SpursWeb", date:"11 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-could-finally-be-handed-chance-to-land-morgan-gibbs-white-after-latest-twist/"},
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
