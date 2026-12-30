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
  {title:"Spurs on the up but De Zerbi must fix obvious striker flaw", source:"BBC Sport Spurs", date:"29 Dec 2026", tag:"Club", url:"https://www.bbc.co.uk/sport/football/articles/cm3vvw70lek6o?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Spurs 1-1 Brighton | Roberto’s verdict - Tottenham Hotspur", source:"Google News", date:"29 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiiAFBVV95cUxPTVI0eWVqVV91TDE5T1hYQ2Nydk9pWWNwZnViVkZWYlNlZ0lnaEJtRmdveWIzZjNielRxTDBxMDctVVFxc1NqLU82VmxlNkpTNW9GdE1hUmRoZjBhZi1VRjFOejhwdFJyb1dPY0oyTlRGVWx6ZUhGMVY2QWk1RF9TZm0xZFg3MnhI?oc=5"},
  {title:"Marmoush scores but Tottenham held at home by Brighton", source:"BBC Sport Spurs", date:"29 Dec 2026", tag:"Club", url:"https://www.bbc.co.uk/sport/football/videos/cr0jx666v1yjo?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Spurs 1-1 Brighton | Every word of Roberto's post-match press conference - Tottenham Hotspur", source:"Google News", date:"29 Dec 2026", tag:"Fixtures", url:"https://news.google.com/rss/articles/CBMitgFBVV95cUxQdnpsV0lsT1J5WXlqRlp1VWRIMXZyTHJsQU9hNlNZYmI4YS1Bc3JXN3AzNkg5elVJcHZneHVfWkdob19OSTlpUmI0eF9hbmFma09XTU1BYXRsTnp2aTJIRjVIRHNZYWtyTFBYN21pVm5EbHNocnMtQ2w5RmRxUURtUnY0TjZXWDVZanJfQXhKUFpSYkJ2Z3JjbTFySjhBYnhTLVpPSVlLZEVxeDRqU2ZGWUoxdHpwZw?oc=5"},
  {title:"De Zerbi claims two Tottenham stars had a great game but he didn&apos;t like one thing", source:"football.london", date:"29 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/de-zerbi-claims-two-tottenham-35116619"},
  {title:"Five things we learned from Tottenham&#8217;s 1-1 draw with Brighton", source:"SpursWeb", date:"29 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/five-things-we-learned-from-tottenhams-1-1-draw-with-brighton/"},
  {title:"Hurzeler post-match interview - Tottenham Hotspur 1-1 Brighton & Hove Albion", source:"BBC Sport Spurs", date:"29 Dec 2026", tag:"Fixtures", url:"https://www.bbc.co.uk/sport/football/videos/cqwyy9n94wgyo?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Andy Robertson sums up Tottenham frustration with referee jibe over controversial Brighton goal", source:"football.london", date:"29 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-brighton-goal-referee-freekick-35116623"},
  {title:"De Zerbi post-match interview - Tottenham Hotspur 1-1 Brighton & Hove Albion", source:"BBC Sport Spurs", date:"29 Dec 2026", tag:"Fixtures", url:"https://www.bbc.co.uk/sport/football/videos/c6pww5d8ednpo?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Premier League: Tottenham Hotspur 1-1 Brighton &amp; Hove Albion - Roberto De Zerbi post match interview - BBC", source:"Google News", date:"29 Dec 2026", tag:"Fixtures", url:"https://news.google.com/rss/articles/CBMiaEFVX3lxTE5LbW5ZYWNyWGZ2MFdMWHVhNTdTRVhfZUZ6VHQwUWZqVW9IajVlZ1lORTdHb0JfNl9VOEpVNS16N1ZBNWhpZ3BEbFFPbTl3SVJsRVNfdjVxbjNSc3RIcURKOVRweFFmMURD?oc=5"},
  {title:"Official Spurs Website - Tottenham Hotspur", source:"Google News", date:"29 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMiggFBVV95cUxNUVVwX1FJQkVDU2wyaVJWMllzS1RPaHZ6dlU2bFVrbktDZVBLdG1qMkZ2LUxaN2JWeFRmM2JxaFhOTVg5bkFEUkhLazNueHRod3REajB0NDJDcE1xcDB6bDF5OUdzSFJhWE9VVUhjV3dsVlQtSzJILWNkWFNhVWRNc2tn?oc=5"},
  {title:"Tottenham press conference LIVE - De Zerbi on Marmoush, Tonali, Kudus and Brighton", source:"football.london", date:"29 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-press-conference-live-de-35116610"},
  {title:"Tottenham player ratings vs Brighton – One 8/10 as Porro and Marmoush miss big chances", source:"SpursWeb", date:"29 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-player-ratings-vs-brighton-one-8-10-as-porro-and-marmoush-miss-big-chances/"},
  {title:"Spoils shared with Seagulls - Tottenham Hotspur", source:"Google News", date:"29 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiggFBVV95cUxQU28wMzFzWXZYanVyaG0xdk5oalFTVllNNEdiX0pxeFZaMkVCVVRiRWMySk1wekc5ZjRBVmJIcVhjNkZaS085VHZ3YU1tV25HZmR4QnlxV0VaLVYyTmV6NTJKdEpTVXBMZ21ZbS0tcWZOM252RWRjYURpOENoVFpYVm5B?oc=5"},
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
