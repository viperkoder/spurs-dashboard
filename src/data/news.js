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
  {title:"Ex-Spurs hooligan was knocked out cold in toilets during clash with &apos;top firm in London&apos;", source:"football.london", date:"19 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/ex-spurs-hooligan-knocked-out-35078246"},
  {title:"Roberto De Zerbi reveals if Tottenham will consider recalling in-form Mikey Moore", source:"SpursWeb", date:"19 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/roberto-de-zerbi-reveals-if-tottenham-will-consider-recalling-in-form-mikey-moore/"},
  {title:"Meet the people offering mental health support at Spurs", source:"BBC Sport Spurs", date:"19 Dec 2026", tag:"Club", url:"https://www.bbc.co.uk/sport/football/videos/cq4gnngd14npo?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Tottenham: De Zerbi decides on CANCELLING loan for £75m man", source:"TEAMtalk", date:"19 Dec 2026", tag:"Club", url:"https://www.teamtalk.com/tottenham-hotspur/roberto-de-zerbi-decision-mykhailo-mudryk-spurs"},
  {title:"&#8216;We&#8217;re here to win&#8217; &#8211; Vinai Venkatesham reveals Tottenham&#8217;s three-point 10 year plan", source:"SpursWeb", date:"19 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/were-here-to-win-vinai-venkatesham-reveals-tottenhams-three-point-10-year-plan/"},
  {title:"Spurs latest: Williams-Barnett to miss Liverpool game with 'fatigue'", source:"Sky Sports Spurs", date:"19 Dec 2026", tag:"Interview", url:"https://www.skysports.com/football/live-blog/12040/13025489/tottenham-transfer-news-rumours-and-gossip-live-updates-and-latest-on-deals-signings-loans-and-contracts"},
  {title:"Liverpool vs Tottenham Premier League preview, team news, and predictions", source:"SpursWeb", date:"19 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-match-previews/liverpool-vs-tottenham-premier-league-preview-team-news-and-predictions/"},
  {title:"Tottenham guaranteed to be without eight players for Liverpool as squad confirmed", source:"football.london", date:"19 Dec 2026", tag:"Official", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-injury-news-liverpool-anfield-35074074"},
  {title:"Tottenham predicted team vs Liverpool - De Zerbi makes surprise Mateus Fernandes decision - Football London", source:"Google News", date:"19 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMisgFBVV95cUxON1I4c0VaWmd0Tmw3Nk5OaDl3M2k1UllWRHkzN05oUnA2QW1lTkpvMDI4MFB6N25vTmM5NmhuWUtkb1VmQTR5U1pJbm5SczctTDRDbmpjWDRyaW1STU16cFIyLUVocjNsSW9nY1F5T2RSZzM5UnNmeUJVS28wU2Yta1RpQThFanVjXzJleTJfRHJ5R201bGY1OXBJVHBKalNEM2FqeS1wY2Y4UTFRUENINy1R0gG3AUFVX3lxTE40aHdNQjhqUEI1QlpvVm5vd21JemEwT3BLbjA3ZEJUMlpnaktRTm14bHM5T0dyeDROTUdLQmFjZFJMb21FaFZubXNpUV9lR3FNaTA3SFV4UHVTYnpSVk9ERDBjRzVRb0xoZW1CdFk4RzBFZE16RXZ1VnR6NF9jR0htb2k2RXNlU0xVRUYxeHZvQzVHMkxFQTh6UUNPT1dpclRuWE9EU01YLURZMEdlLUhyaDdlQ3NwQQ?oc=5"},
  {title:"De Zerbi delivers verdict on Mikey Moore Tottenham return and Mykhailo Mudryk exit", source:"football.london", date:"18 Dec 2026", tag:"Injury", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/de-zerbi-delivers-verdict-mikey-35076505"},
  {title:"Tottenham fans will not appreciate what Sol Campbell just said about Ledley King", source:"SpursWeb", date:"18 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/video-tottenham-fans-will-not-appreciate-sol-campbells-ledley-king-take/"},
  {title:"RB Leipzig insists Antonio Nusa is not for sale, and it might be good news for Tottenham", source:"SpursWeb", date:"18 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/rb-leipzig-insists-antonio-nusa-is-not-for-sale-and-it-might-be-good-news-for-tottenham/"},
  {title:"Tottenham handed two-player swap solution to sign £50m-rated striker in January", source:"TEAMtalk", date:"18 Dec 2026", tag:"Official", url:"https://www.teamtalk.com/tottenham-hotspur/spurs-handed-two-player-swap-solution-sign-mateta-january"},
  {title:"Tottenham may be concerned as River Plate ready big push for £17m Marcos Senesi", source:"SpursWeb", date:"18 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-may-be-concerned-as-river-plate-ready-big-push-for-17m-marcos-senesi/"},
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
