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
  {title:"The next Harry Kane? Tottenham starlet Oliver Boast opens up on early comparisons", source:"SpursWeb", date:"27 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-starlet-oliver-boast-opens-up-on-early-comparisons-to-harry-kane/"},
  {title:"8.3/10 Tottenham star was the unsung hero on Boxing Day with 93% stat", source:"SpursWeb", date:"27 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/8-3-10-tottenham-star-was-the-unsung-hero-on-boxing-day-with-93-stat/"},
  {title:"Spurs 1-0 Bournemouth: James Maddison hits winner as Tottenham see off Cherries in Premier League clash - Sky Sports", source:"Google News", date:"27 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMi5gFBVV95cUxOMnhMZ2xLVDZDOUpKQ0lodlZ5RS0weFRIbzVTYUc4cEhnUVZMSkhsM1Z3Y1otOHdMWkdPbXc4R1lyVTRMSjhjUE1hYlZBNkx3dVFPcFpHY19ST3ljZEhXdnlxWF9LSm5BVkxkZjhRYmdUUVd3NDIybUVVRW1GdTZSQldPX0h4SzFCeFVhSlZJOFh6ZnFUSEZSSFlXZzF2cUlwaUJPV21Gc0EwbEtlSHMzQklSOTR6VVEzUjNzVnlGeFR2SzJFcW1BNlIwZDNCUmZ5TTAxSUlVMU9EVmdyNEVFcmtUWnZHQQ?oc=5"},
  {title:"Tottenham poised to trigger release clause of 56-goal LaLiga striker as January race ignites", source:"TEAMtalk", date:"27 Dec 2026", tag:"Club", url:"https://www.teamtalk.com/news/tottenham-poised-trigger-release-clause-56-goal-laliga-striker-january-race-ignites"},
  {title:"James Maddison thinks &#039;excellent&#039; Tottenham star needs more credit amid criticism", source:"SpursWeb", date:"27 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/james-maddison-says-dominic-solanke-is-doing-three-things-excellently-at-tottenham/"},
  {title:"Roberto De Zerbi says £60m Tottenham star is &#8216;not doing enough&#8217;, which is why he was dropped", source:"SpursWeb", date:"27 Dec 2026", tag:"Interview", url:"https://www.spurs-web.com/spurs-news/roberto-de-zerbi-says-60m-tottenham-star-is-not-doing-enough-which-is-why-he-was-dropped/"},
  {title:"Tottenham January Transfer Window Preview: What do Spurs need and who is linked? - TNT Sports", source:"Google News", date:"27 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMi9gFBVV95cUxNRG5fZzVxaFZVWmxiYlNBOGJBQmRMbnk4YWlWV3lBRWVOZXl1Q2diTXkzSGpsdUVTSHRMOUp3QmI0UVd3bEdHWkUyTjhFV29CRUxOb3BhSURpZXhETEdSWTRpSmJnRXQyWUE1MmdxR1ZCSXMxRE9MaDVpTVNjeEtlRFJoS3drN2t0MUJNbjNOR05PdnAza29jZFBPd2xzUU1EVjRhem5xVHhkei1aaUhsOHkweHlfVHNDRzYzZmpVNHNHU2NWemtzWVpzTDZJQkdGWUhCQzJpbk1MZWFlNy1DaTlmQ2JSUkFfclRNRk1fQ2lWVDU2UlE?oc=5"},
  {title:"Tottenham 1-0 Bournemouth match report: James Maddison delivers on Boxing Day", source:"SpursWeb", date:"27 Dec 2026", tag:"Fixtures", url:"https://www.spurs-web.com/spurs-match-reports/tottenham-1-0-bournemouth-match-report-james-maddison-delivers-on-boxing-day/"},
  {title:"Tottenham: Brutal De Zerbi slams axed star &#8216;not doing enough&#8217; after winless streak ends", source:"TEAMtalk", date:"27 Dec 2026", tag:"Club", url:"https://www.teamtalk.com/tottenham-hotspur/brutal-de-zerbi-slams-axed-star-not-doing-enough-after-winless-streak-ends"},
  {title:"Tottenham&apos;s strange goalkeeper situation explained and what Kulusevski did off the pitch", source:"football.london", date:"27 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenhams-strange-goalkeeper-situation-explained-35107993"},
  {title:"Official Spurs Website - Tottenham Hotspur", source:"Google News", date:"27 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMiqAFBVV95cUxOWVdSd2JSek9GWnpnR081ZnhoR2xlT29RX29fMS01cjJTM0RKTXBxOGpod25Xc3JTbEVUVE52eXhiZDFWOTJubG5JLVl1bWtsMXlXOGFlQmE5NnBEQ3JFY2FzdkRJeVJYUTd5RmpCNWM2WTJuVnM4QnJSc2FHRTFobkdiQUQ1bURWT1lrMlBHTno0MmEySU8tNGFTTkFpYW9lTFAzM0hGOWU?oc=5"},
  {title:"Premier League highlights: Tottenham Hotspur 1-0 Bournemouth - BBC", source:"Google News", date:"26 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiaEFVX3lxTFBwZzJMNGNVSlM0bllPT1Q2ZkM4dnJtRFp3UVV2VEVZcEZzS1VPbTQwWDMweTVsWFNBZVAtVXN3aUV0SHdrOElDa2o2eTd1aUltOTBMTEtJM0gxQ0ZhWmdIc0c5bm1nMGRy?oc=5"},
  {title:"Tottenham have never lost contact with £60m transfer target and are now pushing again - report", source:"SpursWeb", date:"26 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-have-never-lost-contact-with-60m-transfer-target-and-are-now-pushing-again/"},
  {title:"Spurs 1-0 Bournemouth | Roberto’s verdict - Tottenham Hotspur", source:"Google News", date:"26 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMijAFBVV95cUxOaWNjMm16ZFhLbkpJaHIxeVJkMTRzeWZzbzFXZjdUdEVWeGl4V1lOWTZTYTgzemxxWHJsWHBKVTNXQzJsc1RXTmdoa0ZDWFdYdVJQakRUNUpSTWdvelNfNjFGR1lXUFVPU1I1R3ZaMnZyeW9DY0Y4V1RjTXViNGMwaURHdzN0dGstZTY4Rw?oc=5"},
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
