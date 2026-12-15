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
  {title:"Roberto's update on Tosin's injury at Hull - Tottenham Hotspur", source:"Google News", date:"15 Dec 2026", tag:"Injury", url:"https://news.google.com/rss/articles/CBMijwFBVV95cUxQbDV3OVJ3cE8wOGNTcHZLRkp4R3d2eGlxWWdOWF9sY01XaExreEp5clRZTkVpWnZVRHhlZHpOMGFiOHl0N044RDRVRDlNRXZneGwyNXRuMHFRMHVIMkh2bFdCSTVieE5JeUljTUhSWWE3aG9vTDdGeHhkTzBZakdPdV9oMEsxYml1Q1cyTlRybw?oc=5"},
  {title:"Official Spurs Website - Tottenham Hotspur", source:"Google News", date:"15 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMilgFBVV95cUxQYlVXVXM2d1hHczBqVzlLZVJlNUx3dWEyNzdOS0k4SXF6RkhBRE9ON01ocEs3WkZKRnc4dlZiOG5fZmRxZDlFcUhpckQwdUR2Nm16TDAzSzR6NmlvRnFxQzlwbjItZWE0OGxPMThyQlN5VzZHRzE3RmdtNDYzY2s5STItTk05UzV0dnAxbmctWU0tbGJTVWc?oc=5"},
  {title:"De Zerbi's January dilemma as Tottenham striker problems laid bare", source:"BBC Sport Spurs", date:"14 Dec 2026", tag:"Interview", url:"https://www.bbc.co.uk/sport/football/articles/cmlyjld7l890o?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Hull 2-0 Spurs | Every word of Roberto De Zerbi’s post-match press conference - Tottenham Hotspur", source:"Google News", date:"14 Dec 2026", tag:"Fixtures", url:"https://news.google.com/rss/articles/CBMivAFBVV95cUxPd0Q5eGYxa2hOdER3czAtQ3E4Mkk5RVBUaTBuN1d0UUlTRlYzR1ZUdkppVU9CcjZNOV9SWDk0dFBfVjlaRElaTWhBVEdTOVU1VWRFSERFdlpFU3hEYnhWTUszVHJvdnNFRmpHZlA0V3dMNEJuUjdsa3ZUZDhqVmYtd055cUpkeE5MNFZmVkJfYll0WFZGLXl0R1BWOEh3NlVaMlVmc3AwMWdRa0ZFNzdsQVotOC1WWVBSVE11RQ?oc=5"},
  {title:"Hull City vs Tottenham LIVE! Premier League match updates, news, score and how to watch and stream - Sky Sports", source:"Google News", date:"14 Dec 2026", tag:"Fixtures", url:"https://news.google.com/rss/articles/CBMi4wFBVV95cUxPck5ZNTVjMUhnaDAtRThBV3NuSFJTaGdLdE9DM0NxWHNVTVFtT3padlZXYUsybC1TS1hUTmZlNmI4ZVRKNGhGdFM1aHE5SmIxRzRyZlpBUi1uTHFGSjU1RkpPd2RBN0dsUXUtal9OR3ZUenU2YUQ5VW1feUcxZndxMGlPampORDJrSlMweWpkTElxWms4aHNobGpkaHJ5VndoSlNDSnJNV3d0dlBJRTJ5eXNjNUJ6VVpXNkFfdklhSGtQNmRQLXRlUGlnSU0yVHlJc19hUEJwZVlQZ2tiRkpmZmpFTQ?oc=5"},
  {title:"Hull 2-0 Spurs | Roberto’s verdict - Tottenham Hotspur", source:"Google News", date:"14 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMigwFBVV95cUxPdWVVcHR2NldZcjlOdU83b2N6azktUDQ5Ymc0MWVoVzZUdkFnQU5EOXhITXcyMUlVX1huSF85cERzQlNLWWJFSGlQMGJjSlE0NEVaTGxwZVkxSFJRS0tfa2VZcVFCbm1jX2pndXhHUVFiX1RxeGZRYmQ5MjZfYk9tdHhKUQ?oc=5"},
  {title:"Two big mistakes cost Spurs in defeat by Hull - De Zerbi", source:"BBC Sport Spurs", date:"14 Dec 2026", tag:"Club", url:"https://www.bbc.co.uk/sport/football/videos/cmkg5xp2r0wxo?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Hull City 2-0 Tottenham Hotspur: Hosts move into Premier League top six with with against wasteful visitors - BBC", source:"Google News", date:"14 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiZkFVX3lxTE5ZM3R6YnZuWXlnZHFQVjc5eWxkbWp3UUNSNk1OSHpsV1F2TGlYV2c1aDdEeGpPVjF0aHRhMU51UTdsTHBQcDlBSGM4a3c0d2R6NVVEWm5oUS05QTRXOTRfYUFia2ZhQQ?oc=5"},
  {title:"Five things we learned as Tottenham lose 2-0 to Hull City and drop down to 12th", source:"SpursWeb", date:"14 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/five-things-we-learned-as-tottenham-lose-2-0-to-hull-city-and-drop-down-to-12th/"},
  {title:"Hull punish Spurs' early errors to extend unbeaten run", source:"BBC Sport Spurs", date:"14 Dec 2026", tag:"Interview", url:"https://www.bbc.co.uk/sport/football/videos/c98r7440xzgyo?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Hull move sixth with big win over wasteful Spurs", source:"Sky Sports Spurs", date:"14 Dec 2026", tag:"Club", url:"https://www.skysports.com/watch/video/13623935/hull-city-2-0-spurs-premier-league-highlights"},
  {title:"Tottenham Hotspur player ratings vs Hull City as 3/10 duo let the team down", source:"SpursWeb", date:"14 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-player-ratings-vs-hull-city-premier-league/"},
  {title:"Frustration after early goals conceded at Hull - Tottenham Hotspur", source:"Google News", date:"14 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMilwFBVV95cUxOQ3kyUXRSWXcxVTFkZG8wQ1p2WEQzNy1xdXluS0VjZllrdE1vMjZPekYtZkpkWFZCVlR4bFpNdEI4UzFtUy1EamxnWC1pNzE1UU82eGFNeS0xNS1xUTNZSTVIbW9vVHp0UGZLSUszdHg4SkFRZXBFblQ4R3k1bUJCeTVYQnVpSzRlb1REQzE3MGtIT245N2Rn?oc=5"},
  {title:"Toothless Tottenham hand Hull win as Tigers move up to sixth", source:"Sky Sports Spurs", date:"14 Dec 2026", tag:"Club", url:"https://www.skysports.com/football/hull-city-vs-tottenham-hotspur/report/559589"},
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
