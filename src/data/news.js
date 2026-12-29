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
  {title:"Van Hecke reveals exciting shared ambition he and Van de Ven have at Tottenham", source:"SpursWeb", date:"29 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/van-hecke-reveals-exciting-shared-ambition-he-and-van-de-ven-have-at-tottenham/"},
  {title:"&#8216;I&#8217;m confident&#8217; &#8211; Roberto De Zerbi shuts down Conor Gallagher transfer rumours at Tottenham", source:"SpursWeb", date:"29 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/im-confident-roberto-de-zerbi-shuts-down-conor-gallagher-transfer-rumours-at-tottenham/"},
  {title:"Marcos Senesi may not like what De Zerbi just said about his Tottenham prospects after £17m rumour", source:"SpursWeb", date:"29 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/marcos-senesi-may-not-like-what-de-zerbi-just-said-about-his-tottenham-prospects-after-17m-rumour/"},
  {title:"Tottenham fans may be concerned as De Zerbi changes his tune on Dejan Kulusevski", source:"SpursWeb", date:"29 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-fans-may-be-concerned-as-de-zerbi-changes-his-tune-on-dejan-kulusevski/"},
  {title:"Roberto De Zerbi drops hint about James Maddison’s involvement against Brighton - Spurs Web", source:"Google News", date:"29 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMitwFBVV95cUxNNlVGR0FIZXI1ZGNzVFJ6Zi1pckVxMlRHaEdsRFRsMU5fYWZqekpWVlYyTjlJYm9FQVhBYmVjM3JTTi02enM3c0ROZ0lNcFJFX0t1YmNrNUQxRVBZaXdqSVhmc1VlN2R5M1RkWGRnRUwzOG95YTB0N256OU9Ubk00Q3BuZl9vUEozb2RQQkx5eTdXSjRRUWtSVFBBRkJIdm0yaW5XWmh2SVpTZkxmRnU3Q0VUZ0JKTVU?oc=5"},
  {title:"Chris Sutton predicts Tottenham vs Brighton score and bad atmosphere in N17", source:"SpursWeb", date:"29 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/chris-sutton-predicts-tottenham-vs-brighton-score-and-bad-atmosphere-in-n17/"},
  {title:"Tottenham outcast signs with new agents with view to securing January transfer", source:"football.london", date:"29 Dec 2026", tag:"Official", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/tottenham-transfer-news-alfie-dorrington-35113834"},
  {title:"'How do you recover?' - Fans fear for axed Spurs star after De Zerbi comments - The Sun", source:"Google News", date:"29 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMilgFBVV95cUxQcExUWFJYSGlwTDBRWndJR2NVdkVlRlhnMWFRSGNZLW9DSHB3ek1KZ0FHdmRJanJxcUQ2TUNmT1Q0a2RfRmJSSUZDMXVsN1BncWJCSm1xblJ4dmF1bHVOek5qUFh6X2F3VkZCTHJlU05TUXdweE1jc1dhRjdBUXprb0hLajE3ZVhJck5HTGNmTWRJcFQzdmc?oc=5"},
  {title:"Micaiah Fanoiki: Tottenham release, patience at Brentford and Muay Thai influence - Brentford FC", source:"Google News", date:"29 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiqwFBVV95cUxPRml6MFBmaVhRYXB6UE9DSzVHNHNlMFRMczRCdHhjdDhvbGlWdjhhRlVXcUlvQkVwT2UtcUV5RHdJYXhwM2RSWjB1X2p3QkVzbHZqZGdVazBJTG5lQlJ2WE1WTzBxcU5ILVhEVnF1bmNmcVh5bk41T1pXMDdra2NPbXl6ejVjM1hfTHZKWDBDbGhmVmQtalotMFlTWkp1d2FiNXpQUk85WnhqN28?oc=5"},
  {title:"'Hibs eye Tottenham centre-back Alfie Dorrington' - gossip - BBC", source:"Google News", date:"29 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMiXEFVX3lxTE0waFFKN0Z2ZEJpX1hVWWxTZFVtbkZMcGFHbDhYQldxTzR4OHFfenN6aWtRRVh1akV4WUx1OHI4VThKY2N3R3ZHSXhEVGxCaHU1V1lIbzdaX0hSb0Fi?oc=5"},
  {title:"De Zerbi reveals decision on selling £35m Spurs star to Man Utd as three other January transfers ruled out - Football365", source:"Google News", date:"29 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMiswFBVV95cUxNUVFlRmtnOVJ5VzhNM0JyN01iQlp6Tll0eXpCLXNtVzlvWERvUV9XWnZtUEJnZ0l0MXJ1LWx6T0U0MDhmYjZveVQ1VWlEM09UNFR6UEpGck5yaDA5WDVrUnFBV3lEbmN6YkI1UE01dDFqUVNGaVA0OVpXZThkckQ1Y1lhVDdaNG4zemlVMTJ3X1otd2xSeDhYRlFxaU9INnlBZ1RPYUFuc2VWQjRZVmRId1RtTQ?oc=5"},
  {title:"'Hibs eye Tottenham centre-back Dorrington' - gossip - BBC", source:"Google News", date:"29 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMiaEFVX3lxTFBNS1h1Wl8wRlBxMU1zZjlROEhNazk1UzNHbWpGaHpJdHpqVXE3eklkUUh1MG1TSG1YZU85dlhxNEwzYnlBWUhkUVdtSl9EcThSczNvbmdnUXlvSVhkOHc4T3Q0WWpvVFAt?oc=5"},
  {title:"Tottenham vs Brighton preview – Predicted XI, team news and score prediction as De Zerbi faces Maddison dilemma", source:"SpursWeb", date:"29 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-match-previews/tottenham-vs-brighton-preview-predicted-xi-team-news-and-score-prediction-as-de-zerbi-faces-maddison-dilemma/"},
  {title:"Tottenham guaranteed to be without 10 players for Brighton as tough squad decision made", source:"football.london", date:"29 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-guaranteed-without-10-players-35111740"},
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
