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
  {title:"How to watch Liverpool vs Tottenham: Kick-off time, TV channel, team news, predictions", source:"SpursWeb", date:"17 Dec 2026", tag:"Fixtures", url:"https://www.spurs-web.com/spurs-news/how-to-watch-liverpool-vs-tottenham-kick-off-time-tv-channel-team-news-predictions/"},
  {title:"Rio Ngumoha and Luca Williams-Barnett to showcase talent of England's next generation when Liverpool host Spurs - Sky Sports", source:"Google News", date:"17 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMi8AFBVV95cUxPSEF0TnZpQ2JSUGcyUzlFOHBJNENxd3AyVFZPSGl4bHBueWlGX18zNnJDeUZWWmNWMWRqNm0tM041dmlRZV8yVDB1OTEwRGo0ZWloa21tTE05U2Z6Q3ktVlpmX084OEY3eEk3eHcyUzJVeHJZblRVVFdMM0NmbmVrSnpzR3NMaS1VMFh3aV9qZ3FkVjNjY0hUckUyT3djMUJ3Mk13SjVmYlo0N2dRc0RfbmJiNGtOUFh2WUJqcEdqbnhuNkpENTlRQmJpd1I0SVdmUEJaRFlhXzkxTk1YNEt2NFNSbGF6OS1OYi1SemQxNkI?oc=5"},
  {title:"Richarlison: &#8216;Dream&#8217; club discard Tottenham man as expected escape route CRUMBLES", source:"TEAMtalk", date:"17 Dec 2026", tag:"Club", url:"https://www.teamtalk.com/tottenham-hotspur/richarlison-dream-club-vasco-da-gama-discard-spurs-man"},
  {title:"The Tottenham XI we want to see against Liverpool at Anfield, including Mateus Fernandes", source:"SpursWeb", date:"17 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/the-tottenham-xi-we-want-to-see-against-liverpool-at-anfield-including-mateus-fernandes/"},
  {title:"Tottenham can save £25m on 14-goal striker if they wait six months for transfer", source:"football.london", date:"17 Dec 2026", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/tottenham-transfer-news-gustavo-varela-35068401"},
  {title:"Tottenham linked with Chelsea wonderkid as £53m transfer claim emerges", source:"SpursWeb", date:"17 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-linked-with-chelsea-wonderkid-as-53m-transfer-claim-emerges/"},
  {title:"Tottenham handed big payday as FIFA strike £195m deal for Premier League clubs - Football London", source:"Google News", date:"17 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMikgFBVV95cUxPdlZrQ0JJQm5QQzJtUFBqVUtpNEg2SUwtNGVhTU1VMVZZcmFRcGtwVGNWd0NtX0RCeEROTWtxQjdZYm00Q3pzQkhDZHFzWUVmQVJubmVxUUdRWWZ0SmhqS0FxS2t6SHRtdk00ektYeWpvdDEtcXBmZ21ZX1JZZm5Sb3pidXI4WVNhTFd4V3RnUUtGUQ?oc=5"},
  {title:"Tottenham accelerate plans to sign explosive Champions League striker scouted at Anfield last week - TEAMtalk", source:"Google News", date:"17 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMivAFBVV95cUxOX3ZYOTRleVg5NTZ4bHRCbFBFOTVrLTlIT0lkY3dzblFsSjZlZG1sWWp3ZjJXV1Faa2l2Y3RKaVFsZkc2MWFZbmltaTQ0Z2ZfdlBNRG5EcTJLUTdsTk05OG5SQzFKbFYyaFlhMjVzdkZMZG92LWMyTUZMYXMydnVDdzhLSnpmc0N0bXZKVGhLVkN3UVoxSDJFTnhXeWdfSkJYcnFLaVdHdmhDMFIzQld1aEdFU0dJdWdfU3VXdQ?oc=5"},
  {title:"Tottenham XI vs Liverpool: Confirmed team news and predicted lineup - London Evening Standard", source:"Google News", date:"17 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMi6wFBVV95cUxQeTc4TTdvUlE4U2p6aUs4UlJXbmFPb2tWUkZSd0lGWHlHMklNR3VicWt0dEdlNFRKaUtFR1RNXzhnRmVXdE15REdPdGlUZGZ4VngyeUwyeEpMYnRubU1oODhEWl9TanVBaHVrRnpnaWR1Q21hbkJkMnF5WHYtV25qcFN1Tld5NmlnNkN6S1BGUmF1Ync2dDU5S2U1VFRCc2RodVdaaEUwQnVBbUNxQW5hUTJqblYxNUt6TXlNYU5nSUFZY21lUGQ5cGVPM0ZFdjE3eXlHX0lJLTNsSTVUbm1tRXF3SzF4bTUzSzhr?oc=5"},
  {title:"Tottenham told why swapping Pedro Porro for Trent Alexander-Arnold makes sense", source:"SpursWeb", date:"17 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-told-why-swapping-pedro-porro-for-trent-alexander-arnold-makes-sense/"},
  {title:"Tottenham transfer rumours: Yassir Zabiri - BBC", source:"Google News", date:"17 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMi8gFBVV95cUxNR0JVTVhwckI1RktpTmNoRXFMNVZIc28tS1ZIb0UyVGx1NnJUY3lpS3dNenhvaC1rWFEyVWZGdEZYdS1BUmpQT08xalo1dWZfSl9aV2NsVW1QWC1Kel90VXg4Vko0RW9zT2xVV3JZd3l0bGFoRGtLeWZEUEdQcDJqLWEyR0ZlT0Rkb1RJT185aEJhODV0c0lQak1aTW5qSUtUM050ekRYc2xUMHF2RGtlLW00LXdLdzQ0c3R6d3oyQ2ROUFdubFRUbzVCUUtadVBObnlwZkNwNjVSZm1KdVhxSTEzVnV3STNyZVhuWEZnckNWUQ?oc=5"},
  {title:"PSG star reaches decision on joining Tottenham in January – journalist - TEAMtalk", source:"Google News", date:"17 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiigFBVV95cUxOUVRuWW1hb3hSOGlnQUh4NlQwbm9SX1IxMGhVcGtHRTB3Tlpid2lWV2Q3dkN5a1hINUNUTFBUNDBycGF1LWNDT1hnd0ZBVmFWWHA5OXYxSG1sVGRZNTFRVTZzT2JMMTRkc0NvOWNoRktMcERvY24wM1RSVGtWZTQ4SzVXR0hJSC1oYXc?oc=5"},
  {title:"The Tottenham player back on the pitch after brain surgery - The Telegraph", source:"Google News", date:"17 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMitAFBVV95cUxQeUdTeDhRQnpqYjRkVFA5SVhzZFBWWFJqd3hXQUxSUXpFRU15N004UXhaVzFTY0R0LVlRUkhtYnhSTExKYmxWMnNQV2dtTU5OMjI4MWtqX0FnMDZFa0NBZ012dk5tdmJtTjQ1RVYxYThIeEQ3R0xYNUJNUV9IOTBLN0dlQnpoSUNERUU1Vkx2YWNTYWFGOHdzcmkzYkRGRnQtUVlqY29SMm8zQ3BlS2VOUFpNWEs?oc=5"},
  {title:"The true extent of Tottenham injury crisis as Premier League&apos;s serious £323m problem exposed", source:"football.london", date:"17 Dec 2026", tag:"Injury", url:"https://www.football.london/tottenham-hotspur-fc/news/true-extent-tottenham-injury-crisis-35065112"},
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
