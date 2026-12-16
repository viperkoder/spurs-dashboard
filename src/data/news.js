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
  {title:"Tottenham 'offered' £84m striker as Jacobs reveals chances of January signing with top target chosen - Football365", source:"Google News", date:"15 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMisAFBVV95cUxOeDRXclFhTXg0ZXAyZHpySFlPcmNwMVdRVjBPLUZkTTcyakdHelhyZEFRMVUtc3l1UFRzMTlhbV9NNHlWNXJ2ODd2bmtSa3hMNTlhZld2dG5oQVF5WVpMMURkb2dnaUx4QVZJTnZRWWtremk5aUhpTUdjc0lGUHpjV2RGcUhUNUlOclNFSF9Eb0Z0WFJMQVlYa1M2MGUtenBIaWxTbW5UYTA1LWgwY0NSTA?oc=5"},
  {title:"Aston Villa eye deal for Tottenham star, could save Spurs £8.3m-a-year in wages", source:"SpursWeb", date:"15 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/aston-villa-eye-deal-for-tottenham-star-could-save-spurs-8-3m-a-year-in-wages/"},
  {title:"Man Utd begged to replace Bruno Fernandes with £125m-rated Tottenham target &#8211; &#8216;Get him out the door&#8217;", source:"TEAMtalk", date:"15 Dec 2026", tag:"Transfer", url:"https://www.teamtalk.com/manchester-united/man-utd-begged-replace-bruno-fernandes-with-125m-pound-tottenham-target"},
  {title:"Tottenham told &#8216;impact&#8217; Xavi Simons will have after De Zerbi update on injured star", source:"TEAMtalk", date:"15 Dec 2026", tag:"Injury", url:"https://www.teamtalk.com/tottenham-hotspur/xavi-simons-impact-spurs-roberto-de-zerbi"},
  {title:"Tottenham hold &#8216;concrete talks&#8217; with Senegal starlet who could be the next Sadio Mane", source:"SpursWeb", date:"15 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-hold-concrete-talks-with-senegal-starlet-who-could-be-the-next-sadio-mane/"},
  {title:"&#8216;I would like&#8217; &#8211; Pedro Porro hints at future transfer but wants &#8216;respect&#8217; for Tottenham", source:"SpursWeb", date:"15 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/i-would-like-pedro-porro-hints-at-future-transfer-but-wants-respect-for-tottenham/"},
  {title:"&#8216;He is going to be unbelievable&#8217; &#8211; Stephen Carr tips Tottenham leader for big success", source:"SpursWeb", date:"15 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/he-is-going-to-be-unbelievable-stephen-carr-tips-tottenham-leader-for-big-success/"},
  {title:"Bayern Munich eye &#8216;bargain&#8217; deal to poach Mikey Moore away from Tottenham", source:"SpursWeb", date:"15 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/bayern-munich-eye-bargain-deal-to-poach-mikey-moore-away-from-tottenham/"},
  {title:"Tottenham &#039;firmly in the picture&#039; for German striker who has scored five in his last five", source:"SpursWeb", date:"15 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-firmly-in-the-picture-for-younes-ebnoutalib-after-five-goals-five-games/"},
  {title:"Tottenham are just five games away from earning £21m windfall to aid January spending", source:"SpursWeb", date:"15 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-are-just-five-games-away-from-earning-21m-windfall-to-aid-january-spending/"},
  {title:"Tottenham: Savio delivers big hint on early return as De Zerbi reveals Adarabioyo prognosis", source:"TEAMtalk", date:"15 Dec 2026", tag:"Injury", url:"https://www.teamtalk.com/tottenham-hotspur/savio-delivers-big-hint-early-return-adarabioyo-injury-prognosis"},
  {title:"Harry Kane names Tottenham manager who helped him reach the next level, and it wasn&#8217;t Mauricio Pochettino", source:"SpursWeb", date:"15 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/harry-kane-names-tottenham-manager-who-helped-him-reach-the-next-level-and-it-wasnt-mauricio-pochettino/"},
  {title:"European giants want &apos;magic&apos; Tottenham youngster but Souza problems continue", source:"football.london", date:"15 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/european-giants-want-magic-tottenham-35058265"},
  {title:"How much Tottenham could charge for Destiny Udogie amid Man United interest", source:"SpursWeb", date:"15 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/how-much-tottenham-could-charge-for-destiny-udogie-amid-man-united-interest/"},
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
