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
  {title:"Premier League LIVE: Fulham vs Brighton, Tottenham vs Bournemouth, Everton vs Sunderland and Ipswich vs Brentford - BBC", source:"Google News", date:"26 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiY0FVX3lxTFBCVzNEYldUR1hid2xxMW1UZWhCLVNFTkJGYmhMV2wyMHAxRWliWmpvOXhhczg5Q3hQbktJZnVPTlZmaGpxRk5DZEptSmVpZ1BHM1JiUDVyUkk4SmZKUzdiaHoyRQ?oc=5"},
  {title:"Spurs fan picks out what's stopping them reaching next level", source:"BBC Sport Spurs", date:"26 Dec 2026", tag:"Interview", url:"https://www.bbc.co.uk/sport/football/videos/c64gglkz5g42o?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Spurs 1-0 Bournemouth: James Maddison hits winner as Tottenham see off Cherries in Premier League clash - Sky Sports", source:"Google News", date:"26 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMi5gFBVV95cUxOMnhMZ2xLVDZDOUpKQ0lodlZ5RS0weFRIbzVTYUc4cEhnUVZMSkhsM1Z3Y1otOHdMWkdPbXc4R1lyVTRMSjhjUE1hYlZBNkx3dVFPcFpHY19ST3ljZEhXdnlxWF9LSm5BVkxkZjhRYmdUUVd3NDIybUVVRW1GdTZSQldPX0h4SzFCeFVhSlZJOFh6ZnFUSEZSSFlXZzF2cUlwaUJPV21Gc0EwbEtlSHMzQklSOTR6VVEzUjNzVnlGeFR2SzJFcW1BNlIwZDNCUmZ5TTAxSUlVMU9EVmdyNEVFcmtUWnZHQQ?oc=5"},
  {title:"'Not enough for the level of Spurs' - De Zerbi on Marmoush and attacking issues", source:"Sky Sports Spurs", date:"26 Dec 2026", tag:"Interview", url:"https://www.skysports.com/football/news/12040/13627527/spurs-boss-roberto-de-zerbi-says-omar-marmoush-has-not-delivered-at-required-level-with-attacking-issues-in-focus"},
  {title:"De Zerbi names four &apos;unbelievable&apos; Tottenham stars vs Bournemouth but blasts Marmoush", source:"football.london", date:"26 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/de-zerbi-names-unbelievable-tottenham-35107480"},
  {title:"Tottenham Hotspur 1-0 Bournemouth - Premier League result as Spurs hold on for win thanks to James Maddison goal - TNT Sports", source:"Google News", date:"26 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiwwFBVV95cUxNVU43TnZCdFBCUF9TN2RlT01GSlhQbW5CUzJhRUdXQmdQaFUtZG5NTHNiWmxuNTdDcEtuM1VuZURSaFRDVWNjQXlqbmN6ZHNBY2ZmUk1kaHExamRxejl3c0Z5Rms1M2NoM2tCX0RydEkyTWFDWmJQcFc1WWtMT2J6X0Y1czhyaVVON0xmZXpKUzB5TjZjQlQ0WU9FaVl4RGJ6ZDRZVzNYZkR0Tk1VMXZlaENaMHBSM3h1aHVCQm4zdTFZQnc?oc=5"},
  {title:"Roberto De Zerbi reaction to huge Tottenham Hotspur win against Bournemouth: \"We are happy\" - NBC Sports", source:"Google News", date:"26 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMi1wFBVV95cUxQYnZoZUVhM0Z3cjBHZUJFQ0pKRE1WdGNkc3VqM1hOdkRtdl9jdUpldTBuZDVyQjI2Rmt3YjRRRFVFVmhEMVhNNUVxSnhKVVU5SlpkQzFKOXpfbU9EcDFxUzYzSGd5dElFQWd5ZzhMSUNYZnZfT181UVhUOUl5WkkxV0hlbG9DemJYeTRJaUlNenAxd0FTcktCSC1vWUlMS21BSDFfb3pKZFdYSGREWnh0Z3VSQzByN3VCUXpCRFVLN0VIa3NOWlE2LURHTkd0YnFwN1luNEkwdw?oc=5"},
  {title:"Tottenham transfer target signs new contract as release clause rises to £92m", source:"SpursWeb", date:"26 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/tottenham-transfer-target-signs-new-contract-as-release-clause-rises-to-92m/"},
  {title:"Premier League: Tottenham Hotspur 1-0 Bournemouth - Roberto De Zerbi post-match interview - BBC", source:"Google News", date:"26 Dec 2026", tag:"Fixtures", url:"https://news.google.com/rss/articles/CBMiaEFVX3lxTE1zSUpsRzRQSUY0YkNUNTI0YjNWNU9NSGQwb1NHbWZBWEVJalNjcVBLTEM0ZW1pVkhoQzdDNjdySXBqZldhbUNVVmJmR2dwTnNEQVAtWlI3dnZLekRwblVtREkxVGVidnVx?oc=5"},
  {title:"Tottenham press conference LIVE - De Zerbi on Fernandes, Solanke and Marmoush", source:"football.london", date:"26 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-press-conference-live-de-35107381"},
  {title:"Five things we learned as Tottenham beat Bournemouth 1-0 on Boxing Day", source:"SpursWeb", date:"26 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/five-things-we-learned-as-tottenham-beat-bournemouth-1-0-on-boxing-day/"},
  {title:"Tottenham vs Bournemouth highlights - James Maddison strike secures three points for Spurs", source:"football.london", date:"26 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-vs-bournemouth-live-goal-35084040"},
  {title:"Tottenham player ratings vs Bournemouth - Two 9/10s with festive three points", source:"football.london", date:"26 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-player-ratings-vs-bournemouth-35106928"},
  {title:"Tottenham player ratings from 1-0 win over Bournemouth – Two players earn 8/10", source:"SpursWeb", date:"26 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-player-ratings-from-1-0-win-over-bournemouth-two-players-earn-8-10/"},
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
