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
  {title:"Four Tottenham stars will be relieved as referee is announced for Man City clash", source:"SpursWeb", date:"01 Jan 2027", tag:"Club", url:"https://www.spurs-web.com/spurs-news/four-tottenham-stars-will-be-relieved-as-referee-is-announced-for-man-city-clash/"},
  {title:"Predicted Tottenham XI to face Manchester City as Rodrigo Bentancur starts", source:"SpursWeb", date:"01 Jan 2027", tag:"Club", url:"https://www.spurs-web.com/spurs-news/predicted-tottenham-xi-to-face-manchester-city-as-rodrigo-bentancur-starts/"},
  {title:"Tottenham braced for Man City surprise as Enzo Maresca offers update on eight players", source:"football.london", date:"01 Jan 2027", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/manchester-city-enzo-maresca-update-35126170"},
  {title:"How Samu Aghehowa feels about joining Tottenham Hotspur amid £83.6m rumours", source:"SpursWeb", date:"01 Jan 2027", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/how-samu-aghehowa-feels-about-joining-tottenham-hotspur-amid-83-6m-rumours/"},
  {title:"Tottenham: Barcelona launch enquiry for spectacular Van de Ven transfer and learn chances - TEAMtalk", source:"Google News", date:"01 Jan 2027", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMimgFBVV95cUxORU94OWlLQmJMSXZZX3ZoemVvNUNpdUdaTm5LZzhlUkNjX01XNTRxU29FOGtjY0lsbzdJNGJqSnkyZDBuZDMydEVYa1N1aER2eGdiSW5oZ3NvcllySEI1eGlibkV5bVZIdk83VFlJeTV2M24tYnZJUG13VVdOb25sZXdMRTkxUXhNTWItNkxoTXhhWjl4RThHSjBR?oc=5"},
  {title:"Tottenham: Barcelona enquire about spectacular Van de Ven transfer as Deco gets instant response", source:"TEAMtalk", date:"01 Jan 2027", tag:"Transfer", url:"https://www.teamtalk.com/tottenham-hotspur/micky-van-de-ven-transfer-news-barcelona-spurs-star"},
  {title:"Tottenham&#8217;s head-to-head record vs Man City proves Spurs really are their bogey team", source:"SpursWeb", date:"01 Jan 2027", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenhams-head-to-head-record-vs-man-city-proves-spurs-really-are-their-bogey-team/"},
  {title:"Preview: Manchester City vs Tottenham Hotspur - prediction, team news, lineups - Sports Mole", source:"Google News", date:"01 Jan 2027", tag:"Club", url:"https://news.google.com/rss/articles/CBMiswFBVV95cUxNQTJvNDlvaV9pTVhvMl9PdHBRMGwydlkwVE5WM0dma2tDRUdrcnQ5S3dVWE1XaXRWMEhWZnVMcXZYYmFBX0VsTDlQZVhaUUEyZmJtSndiVlp3TV9kN0JhUzdoeTd1Zk9hc2J4bExEWjFYeV9NcXFYMkdrdHpJby1LT24tNjBkbWN1M3lfLTE4ZHdFNmpTMDZlQS13WkNLZ1VfUlFvbFJXX0hOeHdnU1pCd3RqNA?oc=5"},
  {title:"Man City vs Tottenham combined XI: Just one Spurs attacker makes the cut", source:"SpursWeb", date:"01 Jan 2027", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/man-city-vs-tottenham-combined-xi-just-one-spurs-attacker-makes-the-cut/"},
  {title:"Are Tottenham fans the new Arsenal fans after the brain-melting weirdness of Spurs’ 2026? - Football365", source:"Google News", date:"01 Jan 2027", tag:"Club", url:"https://news.google.com/rss/articles/CBMihAFBVV95cUxOTkV6anprTUFoY3RDdEZkYXZQaDZOZjVqd0JBd0MxYWcwWFJ0dlJsc2tzOTlRZDloWHl1Z1FIdEJ6Z2VLV285X2xSNmJJSDcxNjFxTUZ0bV9sS3NlMWt0OVBZd0hfOGxPME9vUFhNTVdkU3dfWExWUHRTRGMyV21wWlVlQjY?oc=5"},
  {title:"What sources close to Conor Gallagher are saying about Tottenham exit in January", source:"SpursWeb", date:"01 Jan 2027", tag:"Club", url:"https://www.spurs-web.com/spurs-news/sources-close-to-conor-gallagher-reveal-big-demand-for-tottenham-star-in-january/"},
  {title:"One huge question facing Tottenham in 2027 - London Evening Standard", source:"Google News", date:"01 Jan 2027", tag:"Club", url:"https://news.google.com/rss/articles/CBMikgFBVV95cUxNRXhweVZXUU9neDJDLUxKV1NtcEVTbjhmY29tc2FCN2lCN3JkY0IyTlQ5RVNXcDdYVjQ0NmRUU01TUGxDT2JOMG1TdWszS2tjNmxyQmtBaHJaUHBfWGxkbDNXZTNEVktBNU5acWtrcUVGRGtXOXRTQmhQR05YVk02SkZLRHJTcm5weXdURWlja2RzUQ?oc=5"},
  {title:"The Hoddle of Coffee: Tottenham Hotspur News and Links for Friday, January 1 - Cartilage Free Captain", source:"Google News", date:"01 Jan 2027", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMi1gFBVV95cUxNMHV0RnF5VzEzVWNrQkpmcUNlTmxpVnhRTV9ENl93elhmcWdYZmR3RTNSNW81MndwaHpMZHJUa0VidDA0T0hFVXZZSVE2SGg4WG83QU9laVBSTno2TGtqd1c2Q29DanhNemNuYkxLRW9QeC1HenhZUjRUNHBhd0VUNTMwN1JJeWtDNkVpdXVEdWVvNnYyMW1xSV9Bejh1ZHlNZk5fMU9mWmNZNElXM2Z2YjdGOC1HMElXeXRYSHdWVHVVV2xrU2tRaGh0VEM1b2hzNzA1ZG9n?oc=5"},
  {title:"Poll - What is Tottenham&apos;s biggest priority in January transfer window?", source:"football.london", date:"01 Jan 2027", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/poll-what-tottenhams-biggest-priority-35119670"},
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
