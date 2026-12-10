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
  {title:"11 players could miss Hull City vs Tottenham but Udogie and Mathys Tel are back", source:"SpursWeb", date:"10 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/11-players-could-miss-hull-city-vs-tottenham-but-udogie-and-mathys-tel-are-back/"},
  {title:"Roberto De Zerbi confirms Tottenham Hotspur injury return ahead of Hull City clash - Yahoo News Singapore", source:"Google News", date:"10 Dec 2026", tag:"Injury", url:"https://news.google.com/rss/articles/CBMiiAFBVV95cUxOUGd3b2o5eDdEN2NkeFFJaGpocTZUbkJkZ2pVU096WU12YUptZ2xaZzB1UEduc25JVG96UXd0eUpVRWw5R2hsSXk3UXprOXFuaFZVV1NRVExuczB0RDRqcEgyUDVfQWRZV2lPYW5WcC1aZDVTVW5VelZHRVpPMFRya29FeDFfMUwt?oc=5"},
  {title:"30 stats all prove one thing at Tottenham: Roberto De Zerbi is taking Spurs places", source:"SpursWeb", date:"10 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/30-stats-all-prove-one-thing-at-tottenham-roberto-de-zerbi-is-taking-spurs-places/"},
  {title:"Two Tottenham stats suggest De Zerbi may be taking a leaf out of Pep Guardiola’s playbook", source:"SpursWeb", date:"10 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/tottenham-fouls-roberto-de-zerbi-pep-guardiola-tactics/"},
  {title:"Tottenham set clear transfer stance on Destiny Udogie as Man United express interest", source:"SpursWeb", date:"10 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-set-clear-transfer-stance-on-destiny-udogie-as-man-united-express-interest/"},
  {title:"‘They’d be silly not to’: Tottenham tipped to hand two key stars new contracts early next year - CaughtOffside", source:"Google News", date:"10 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMirAFBVV95cUxQcmZhRWhhR3ZXTUNnUFR3bC1saHd2TUhSem55b2g3QmdLYU1SeXFOQjlHT1RnckxTRWNoYnZXRXhkRG1NRERNUDVKV05NNFU5Tnk2OFFTTXJCOGliNWM4VmdhY3FwaTJZbEJzOTJvckVYdFVfWTBHZ3p6WENVM050aVhTUU9KcnB2a0lPbmVMYXF0cllOaDJNNjdhSm5pQ0VNeE9aWi1BTl9fbEp40gGyAUFVX3lxTE5yUkUtRGtQQmNNT1Q2R1FUZ1lmMlk1UWtQYjA1SmNtZEVnVmdLZmJKQWVXV0dFQXBvamt5NWVudEkzaUJHNzN1SlRpcTNGMGtFNmhuRmo1Nzh2LWV5Q19kZlItNUJwd1VRSVU5d0xaRTByMnhWQTFxNnZybGlqaXlsUFhRNV9RanVFS3BKYXJoZUtEdHBvNC01TjJtZnBSRWpIdVRkQnJNeGRzbkZjN3BBaUE?oc=5"},
  {title:"Tottenham star 'wants Man Utd transfer' as Mauricio Pochettino considers January move - Metro.co.uk", source:"Google News", date:"10 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMivgFBVV95cUxPSFRqQmgyR2NnUVltLWRjVGNNR18wRGxqeGZObWQtX3hCUnpSNUNzQktFcWNXU0xiSGFfRjRsaExvcC1XYkNHSm9nODNHejA0Zll2Zk1CZUN4NkJhY1hGYzBZTHp4aFVmRjVsRU45c0UwTDJzRTRza2YtaU5ielJiTWpER0R4aDk5aGxLdW9rM2hCRXM2VEo2QWZFdS1fWG5hcFJUa29PeUNUb1NVbVhRaVpDZkhhQzR5aWloYzJn0gHDAUFVX3lxTE9URjVNbUwzemlOM0l1V0xySHpVOXAwdmRld3ZvdXBpbVJwR3dlSjRjVzVKUlhHZFJuVldua3piaEM1S3hnNHlnWFhwUlR4X21ra21tOWtTQndLd1FaMUVKM25GVVNLdlZKcm5BNmZCUGNXQWxxX0tJeDF3aFJpWkFUbkRVTTZHazR2X3Q2VWpDME1zaEMwUGJBamlxOG54R2ppQnkyRjM3T0ZFSHdNVC1fT0xOeldJUVdpYWlXakVNWC1ycw?oc=5"},
  {title:"Luca Williams-Barnett could save Tottenham £84m as Arsenal advance scouting mission", source:"SpursWeb", date:"10 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/luca-williams-barnett-could-save-tottenham-84m-as-arsenal-advance-scouting-mission/"},
  {title:"Tottenham &#039;could&#039; demand nine-figure compensation from Man City if guilty verdict is upheld", source:"SpursWeb", date:"10 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-could-demand-150m-compensation-from-man-city-if-guilty-verdict-is-upheld/"},
  {title:"Man Utd reach decision on signing Richarlison in January as Spurs outcast 'dreams' of joining - Romano - Football365", source:"Google News", date:"10 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMirgFBVV95cUxOTFFHNUcwXzN4YmdvNGNkdXN6aDlYaHd6aHZjUXpMSHZFdENrdXpfNVJ0NVBZX1MzMV9NSXNud2J0RWd3aEI4TG5LWHlOTmpLaHZRbEluZFpaZXJ4STJYVlhUVWJzQW5ORTd4SGlUVTQyeUdrdGNWcjNJTkZLVWswMEh1ekQteTlwMnFtc05XUUVlangwV3lEOVZQVm8tUWlWS0xMX1RYMzV3NUNhUXc?oc=5"},
  {title:"Is Ollie Watkins an upgrade for Tottenham? Solanke and Marmoush stats reveal all", source:"SpursWeb", date:"10 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/is-ollie-watkins-an-upgrade-for-tottenham-solanke-and-marmoush-stats-reveal-all/"},
  {title:"Tottenham summer signing doesn&#8217;t &#8216;have it&#8217; as De Zerbi sends &#8216;big sign&#8217;", source:"TEAMtalk", date:"10 Dec 2026", tag:"Official", url:"https://www.teamtalk.com/tottenham-hotspur/ian-wright-omar-marmoush-doesnt-have-roberto-de-zerbi-spurs"},
  {title:"&#8216;A chance to beat Arsenal&#8217; &#8211; Michael Dawson spots four things that excite him at Tottenham", source:"SpursWeb", date:"10 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/a-chance-to-beat-arsenal-michael-dawson-spots-four-things-that-excite-him-at-tottenham/"},
  {title:"Richarlison wants Man Utd transfer to rescue Mauricio Pochettino's season after Tottenham exile - The Sun", source:"Google News", date:"10 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMioAFBVV95cUxNdWZObm9KdXhFMEQxTkR6ZTlaWGdWZjl3Szl6RFRnQ01McUR4bkxhdnZnZHVUQko4Z29OTy1YSG1lM2p6dmpaa3pURFJWUlpxaG4yQTFBeDZ1cm0zQlZIT3BSWGVWaTNmUXpUajRlZTRPMHVGekR3UUFJdkwxb0poaHJYYW9ocXk0VFE0WWZQSmMzMXVWNDgtS3lnVHNjc2Rq?oc=5"},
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
