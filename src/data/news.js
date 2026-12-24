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
  {title:"Richarlison departs Spurs to join Trabzonspor in £10m deal", source:"BBC Sport Spurs", date:"24 Dec 2026", tag:"Transfer", url:"https://www.bbc.co.uk/sport/football/articles/cwd00g71kdk4o?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Richarlison transfer news: Brazil striker agrees £10m to join Trabzonspor from Tottenham - BBC", source:"Google News", date:"24 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMiaEFVX3lxTFBKRjFIVFpKZ3NGZEFsMGdZRWFWeDFUTWozeHo4MjBDVlA4a3ZBODkwczNYbGI3RnpMRDNFOTRWc2pGUzVJMHVkTGpIbEdTR0tCRzJUVzJOcTk2YnVrSE90aVNiLV9xbWZr?oc=5"},
  {title:"DONE DEAL: Richarlison leaves Tottenham for Trabzonspor - Yahoo Sports", source:"Google News", date:"24 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMimgFBVV95cUxQWjRLQkljVEZmTGs1MWRyUzZQRGM4SjBzYnU3V2NFTy1fZHZFM0oyS1RDb0FtaXZibFI2UDdQbG42N3FSRWoxV2tVTnpOQkdiSUFxQ1FtYWFjWXNwRlE4bFJLOGZpVlBtREtVS0h0dUdDQzcxSU40YWFMMjdOazByMlFvQkM4MVlIMFB3VnBEemJiTXd4RGhUOHlB?oc=5"},
  {title:"Trabzonspor sign Richarlison: Brazilian seals €12m transfer after Tottenham exile - Transfermarkt", source:"Google News", date:"24 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMiywFBVV95cUxOblZqX1dCMndWSHItSFp0X3drYXkwUm4wb1owTE9ZSnZmcG1qeXBpcE9jWnR0YzkxT0NLaFg1MjdHcGJhNjRTMkd0a1JBMUR6X1RmQVJzSWFzRDZOdUt4M3BhaTVZWk5DRkp0WTJDaVoxRF96S25FSlA3XzBTdDhEVVFmZUtCNFJaenV2aXJ3OUo4VlYtM0hobDBZbW56ak5TVzBlVkJoeXkwYkViVmYzRTRyYmwtVXNEaldBYWZsU3B3eWJfUGxFTDNtYw?oc=5"},
  {title:"Tottenham confirm Richarlison transfer exit to finally put end to messy saga", source:"football.london", date:"24 Dec 2026", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/richarlison-spurs-transfer-exit-trabzonspor-35102100"},
  {title:"Tottenham confirm first January sale in £10m boost to De Zerbi&#039;s transfer kitty", source:"SpursWeb", date:"24 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-confirm-richarlison-exit-as-trabzonspor-complete-10m-deal/"},
  {title:"Richarlison completes Trabzonspor transfer in £10million deal after being frozen out at Tottenham - The Sun", source:"Google News", date:"24 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMinwFBVV95cUxOS1h3RFZSb2RmQVUtWlhBcVZZWUU0YkJwNHQ2SXBobGRNQVZ0WDVZQ2ZMWXhMMDBsOTgwc3hhYUtfdjBjWmxQT3Z1Wi1xdGg0SW12RmczUmhYc2JDMjRPT2JRay0yWTJuSGFFSE5sazlwOUgyaEVkRXZjOFpQYlA5a2VSbXY2SUZSR0M0TEE2eFNXV28yd3B3MENjUVlPQW8?oc=5"},
  {title:"Transfer Centre LIVE! Richarlison leaves Spurs to join Trabzonspor", source:"Sky Sports Spurs", date:"24 Dec 2026", tag:"Transfer", url:"https://www.skysports.com/football/live-blog/12040/12476234/transfer-centre-live-football-transfer-news-updates-and-rumours"},
  {title:"Everton offered Tottenham player as Spurs green-light 'shock' January exit - Football FanCast", source:"Google News", date:"24 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMijAFBVV95cUxQWjI3OWpuV1BVQm45SWhXUGp1NlV1LXhzSDRxMlBVZlN1dDBsRno4MlE1aUNQaU5uTU05TVdycTlmSjVpXzFITmVEbkEzaU02a200eWljWHFPXzVCTEdDM2lFa0ZvU1RqRDVTeGxXTWxGVEI4ZXFmQVBNbzlrX0lBNjkxcTl0ODA4YmJmOQ?oc=5"},
  {title:"Seven players set to miss Tottenham vs Bournemouth, but key Cherries star passed fit", source:"SpursWeb", date:"24 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/seven-players-set-to-miss-tottenham-vs-bournemouth-but-key-cherries-star-passed-fit/"},
  {title:"Tottenham&apos;s next five fixtures compared to Chelsea and Liverpool as festive boost comes to light", source:"football.london", date:"24 Dec 2026", tag:"Fixtures", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenhams-next-five-fixtures-compared-35087195"},
  {title:"Simons takes big step towards Spurs comeback after 243 days out - talkSPORT", source:"Google News", date:"24 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMilAFBVV95cUxNLXhZWHE3MkpFUEtPRUZWaVRtdVZjM0xLZWdUeUsxcUwzLXNxdzdxVDlLY0pNdVQ5bkhMZFdBNms5VGllVmg1NmJiclh3c3BpN2d3dU9aWXlWVzItbUd5UVAxUzkyTk54VDZqVWVaVHdQR20wQ213VEpXb1J4NzllTU9CalhGZ1hRR2FJLXgzTThvQU95?oc=5"},
  {title:"&#8216;Loan until the end of the season&#8217; could offer Tottenham ideal striker solution in January", source:"SpursWeb", date:"24 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/loan-until-the-end-of-the-season-could-offer-tottenham-ideal-striker-solution-in-january/"},
  {title:"‘Loan until the end of the season’ could offer Tottenham ideal striker solution in January - Spurs Web", source:"Google News", date:"24 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMixAFBVV95cUxOTXpkdWtsSTNBVnpWLU1FdDFJb2lLSkZvS1pXNUhueWF2MjJmVU05WWJobFhZaFdnMUZPWWQ2RzRpczd4a295d3VEa1BYb0xQZnhvYUQ1Y3haeVJfdmRBNTRzRll6NVliQ1VpdVhwcU5RLXB4eTQtU29Xa09uNWdhdjNTc3psRTVZX1N5RmxCWGpVeXN6RHJrWVQwYllfcGhGOURabC13RmVwQmpWcGNGUm9nVHdtR09IcS1LZHhyVGNZZmdX?oc=5"},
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
