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
  {title:"Tottenham agree €10m deal with Trabzonspor for sale of Richarlison - The Guardian", source:"Google News", date:"21 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMimAFBVV95cUxOREhmTDYzYzk3bFN4c1ZjclJnTWhZV0RldzVRNmJXR1hpNzE0TzdzVGdyQ3JHajBFcGJRRER2VzB5bDY5YndRQnZmMmdkZ1JvUUJSN0pXck1mUXFOSTdIZ1VRRWNzcFgxcEd4ZTRpbDgwY2s3eFBsREFKeld6cXYtaEJxbmx2a3ZyaW42SmFxZWNyUjBSOTI1UA?oc=5"},
  {title:"Supercomputer predicts Tottenham&#8217;s Premier League finish after defeat to Liverpool", source:"SpursWeb", date:"21 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/supercomputer-predicts-tottenhams-premier-league-finish-after-defeat-to-liverpool/"},
  {title:"Roberto De Zerbi picks first January sacrifice in ruthless Tottenham transfer decision", source:"football.london", date:"21 Dec 2026", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/roberto-de-zerbi-richarlison-spurs-35085396"},
  {title:"Tottenham: Fabrizio Romano confirms TWO Spurs transfers worth £70m – ‘Here we go’ - TEAMtalk", source:"Google News", date:"21 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMirAFBVV95cUxNWTMzODBIMG4zd3VyU2NzOEYxMS1WTkRKVVNIMUNCMFFpLXhKcElnN1R6cVZlYUV6eldEV1lRb0poeThVbkw1YS1JeHJXRXNPZHlJSXEwQV9icVZjMFNLUzYwVDZWekNzV2JYQ0daZ2d6Q3BNRHdmNVVtZ1ZhUVRqQVNmamFuTElfdGZjRmpmMUpYTDN2WlJ1ZlFHbC1zaHdISlFRbGNkX3FoRHQ2?oc=5"},
  {title:"&#039;Here we go&#039; - Fabrizio Romano says Tottenham are one medical away from £10m January deal", source:"SpursWeb", date:"21 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/here-we-go-fabrizio-romano-provides-huge-update-on-richarlisons-tottenham-exit/"},
  {title:"Tottenham initiate contact to sign €45m Bundesliga striker after securing Richarlison exit &#8211; report", source:"TEAMtalk", date:"21 Dec 2026", tag:"Official", url:"https://www.teamtalk.com/tottenham-hotspur/spurs-initiate-contact-sign-frankfurt-striker-younes-ebnoutalib-january-deal"},
  {title:"Andy Robertson reveals one thing Roberto De Zerbi is obsessed with in Tottenham training", source:"SpursWeb", date:"21 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/andy-robertson-reveals-one-thing-roberto-de-zerbi-is-obsessed-with-in-tottenham-training/"},
  {title:"Tottenham agree first £10m sale for January but the player still has to give green light", source:"SpursWeb", date:"21 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-agree-10-richarlison-sale-but-one-step-remains-for-transfer-green-light/"},
  {title:"Tottenham effectively given Evanilson green light after source's reveal - Football Insider", source:"Google News", date:"21 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMiwAFBVV95cUxNWmJsUkhpeUVaYnRyTHZXdjByV3dEZjNObm1MdFlHVzVlLVQ1Q3gtejlfWF9Ba3hEcFlmVVNRLUpQOW5fdVhSTEkzSHRUdjRMblZxRS1wU0l3eGxVREtfckRpcDNLSjQ4TTdhdTdtS2RrdzY2NVc0M0NGaGZvZ3RpZ2RSLUFPOWpaMGxyREhPSHRCREktQ05WRVN0TU1UVzNUclhtbU1waWpONU0yN2EwYXFuNUZjWUV0aUtES1M5SW0?oc=5"},
  {title:"Ref Watch: Should Tottenham Hotspur have had a penalty for Destiny Udogie trip against Liverpool? - Sky Sports", source:"Google News", date:"21 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMi3gFBVV95cUxOaEdZTTF6M1J1TXA3X2duQXZKWFRDNlRYV09Jc3FGUXUxS085LXdCaGx4Mm15T1VGZlFkdWVJU0VpVHU3TUktZTBzS3NCb0xzZnJBc3FMa2pUNmtfc3JwSTJ6R1N4ejlNNTY4WHlvb09BTVdCY0Q2RVlCSFh0YUNZVncyZHA0OXd2Q3pTT1BqVGFfSGZ6UTFnWkkxdGRCR2ZOSjJfREFwQXZ4aDYyaHlVSEVhTlFZN1ZFQWs4S0FoUWV3dnQyM19tejhnWDgzMkpCLWlfcHlfMkZxQ2oxU0E?oc=5"},
  {title:"Tottenham Hotspur: £10m Richarlison transfer agreed as De Zerbi weighs up FOUR replacements", source:"TEAMtalk", date:"21 Dec 2026", tag:"Transfer", url:"https://www.teamtalk.com/tottenham-hotspur/richarlison-nightmare-over-spurs-outcast-agrees-10m-trabzonspor-transfer"},
  {title:"Tottenham 18-year-old talent has quietly become De Zerbi&#8217;s regular &#8217;21st man&#8217;", source:"SpursWeb", date:"21 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-18-year-old-talent-has-quietly-become-de-zerbis-regular-21st-man/"},
  {title:"Spurs agree £10m Richarlison sale with flop, 29, in line to join PL legend - The Sun", source:"Google News", date:"21 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMigwFBVV95cUxQdXVJa0NqY1lKd3QwUWhsbFJsQ0doTEdTV2hSdExEYUdnQUNTMGtOcXlDUWlQekVUQnJqckNQdDBMSzdvT3laaW14b0R1MDBEOHM1RFdTT3VHeDVfUF9GTy1qeHZQWHhVTDhualo3TElVZ3IycHFQdXQwdERRQWhuY2JVNA?oc=5"},
  {title:"Tottenham agree to sell Richarlison to Trabzonspor", source:"BBC Sport Spurs", date:"21 Dec 2026", tag:"Club", url:"https://www.bbc.co.uk/sport/football/articles/cmdxx6kdr9p7o?at_medium=RSS&amp;at_campaign=rss"},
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
