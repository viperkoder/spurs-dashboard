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
  {title:"&#8216;We deserved to win&#8217; &#8211; Roberto De Zerbi goes strong in reaction to Tottenham 1-1 Brighton", source:"SpursWeb", date:"30 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/we-deserved-to-win-roberto-de-zerbi-goes-strong-in-reaction-to-tottenham-1-1-brighton/"},
  {title:"Tottenham handed major new double selection boost for Man City clash - London Evening Standard", source:"Google News", date:"30 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMikAFBVV95cUxPR3NiT2FDbVpZb21oa3BpRXU2REJyTnRuNElTeGVkeWlHODZqd1ZSUUpkaWJnOW5DZzRiRTRBZjNJM25FVS02bFVuakpEM285bzJOZEhMUVlGZld0akprM1hodHpwY0NKS0laOGpiMnlPN3lTYUFhTjNxVV9HWXFOYmtpVDRpVncwSzJRWkxvUWo?oc=5"},
  {title:"&#8216;I&#8217;ve never seen&#8217; &#8211; Tottenham&#8217;s Andy Robertson left frustrated by &#8216;strange&#8217; Brighton goal", source:"SpursWeb", date:"30 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/ive-never-seen-tottenhams-andy-robertson-left-frustrated-by-strange-brighton-goal/"},
  {title:"Sheffield Wednesday link to Tottenham Hotspur defender addressed by Dave Challinor - Yorkshire Post", source:"Google News", date:"30 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMiwgFBVV95cUxQd3lmaXZUSlhtdHpIT3RVbXVNOWlIT0M0WFJGRlFLYlMwTG5PdWY3c0dvUnFDOXNXX3ZkQW84THBJaEJhM1lJQm5tQUw0UTM5XzVrOEhocDVSR2ZEdnllOTZOX09fQmJrTkt5QTFrM1AyaGVxMEVXckFrRWJ4NDhtRGZndU1uRmktR2ZzeEhBd2gyd042aHpzd0p5aTQ3T3VoTWpUS1ZlTC1Tc0h3OVhfUEJ1aFNHT3E4NE93MzhyeTV0dw?oc=5"},
  {title:"Roberto De Zerbi hails &#039;sensitive&#039; Tottenham star after he passes a very public test", source:"SpursWeb", date:"30 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/roberto-de-zerbi-hails-omar-marmoush-reaction-after-public-tottenham-challenge/"},
  {title:"Kudus, Tonali, Marmoush, Udogie, Savio - Tottenham injury updates and return dates", source:"football.london", date:"30 Dec 2026", tag:"Injury", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-injury-news-return-dates-35117860"},
  {title:"Man Utd, Tottenham 'closely monitoring' Leeds United-linked attacker ahead of January transfer window - Sports Mole", source:"Google News", date:"30 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMi5AFBVV95cUxOWkxPeHBOYjZpdzNyRXJ0NHV2UDVrZUU0T3Y5RTZuYzFYSnU2Z29ZM1hWc050ZlpzeE5tYy1ITGYySWpsdXlzclk2Qmk2TThuRmlOcVVyOEQ3cDluTFFZUmVuaFE4RFBaYkhTTldOVHRHOFc4LTJaaXQ1MEctTzB0X2VQNjU0cTdiZEdhdm91bTN6RjJ0LTFFdUNZZFVkUFcwZEVuSHJyd0JLWm0xU2RKSW52UF9rY2hUeXVucWtsNnFPVzFrOGEzczlGWkp1ZmtEelVpUERWN2t4X0VER2s3OXU0M3o?oc=5"},
  {title:"Five Tottenham winners and three losers from frustrating Brighton draw", source:"SpursWeb", date:"30 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/five-tottenham-winners-and-three-losers-from-frustrating-brighton-draw/"},
  {title:"The Omar Marmoush problem Roberto De Zerbi must address as Tottenham ponder £34m transfer worry", source:"football.london", date:"30 Dec 2026", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/news/omar-marmoush-problem-roberto-de-35117565"},
  {title:"Galatasaray agree increased clause amount for Liverpool and Tottenham target - Liverpool FC", source:"Google News", date:"30 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMirgFBVV95cUxOYklJY1lQb2FFazJrb1FhY3JFSVJqX3F3U01UdnY0V2NfN3hQd1Jrb0tkYlBsby1MMDNMa28yVFVzd0hZeFo0eVdFcmswQkZqak9lU1ZpMEc4cG9jTEVZOXY0WEZGLUZkXzZIRlczWElEek83MU4tTm0xSnE3OWxqQTFvVGNhMGNEcElteTR5SjVBNjdUQngtdG82QklSUWZ6UVQ1QUpfcVpsOFRlMnc?oc=5"},
  {title:"To rotate or not? Spurs fan analyses De Zerbi's player swaps", source:"BBC Sport Spurs", date:"30 Dec 2026", tag:"Interview", url:"https://www.bbc.co.uk/sport/football/videos/c6vggp0x4ex5o?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Tottenham 1-1 Brighton match report: Marmoush sends message to De Zerbi", source:"SpursWeb", date:"30 Dec 2026", tag:"Fixtures", url:"https://www.spurs-web.com/spurs-match-reports/tottenham-1-1-brighton-match-report-marmoush-sends-message-to-de-zerbi/"},
  {title:"The Hoddle of Coffee: Tottenham Hotspur News and Links for Wednesday, December 30 - Cartilage Free Captain", source:"Google News", date:"30 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMi3AFBVV95cUxPcDZoUkVaMHYzejFETUJveW1TWnBDUDNzZ2F4YTc2WGNmWjl2aWpLTThocHZCS0pudTJhN29CaHNGWjZSQXNON1NkeWN4V2l6eFVYeXp2TWJ5bzNoWDJPT080S0tqTDNCUUN0YTl2VDVWbHNlN3ROU0xYblYzcFAtOXI5anBLM0puYnFSLURvMkFhcklhUy1pbXQtOGQ2a3Z0b3l5b1hGanFZbHZjdm1QSU95R3FSWjNHNzQ0YmQwTXlZb0kwMmRxcDNrYW5BSnlHVHFFc0EtOUJLSENT?oc=5"},
  {title:"What Piero Ausilio will give Tottenham and what it means for De Zerbi and Lange in the transfer window - Football London", source:"Google News", date:"30 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMirwFBVV95cUxPX0Zpa2pDbDQ4MXV0YWp1TUx1Zl93WlNnVXRBX3F2bHczREZLeVpRbWxLOF9McEswZm5pMzdOaExXSWxhMGZvaEpTUTZMYmdjRUhNLVJIVHZER3R6Tzg0RUE1NzBBbXQ2WUdJd0JRSzRyZXFnbHBsV0tFUmNTeUdQNVdVWkJkR2FmUkx2WEhLMUZTN1pmb1pLcVBRZDB6dHM2ZEFQRnRPNVdDN0daVmtn?oc=5"},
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
