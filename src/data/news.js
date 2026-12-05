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
  {title:"Only one unlikely Tottenham star makes Jay Bothroyd&#8217;s combined Spurs and Arsenal XI", source:"SpursWeb", date:"05 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/only-one-unlikely-tottenham-star-makes-jay-bothroyds-combined-spurs-and-arsenal-xi/"},
  {title:"Roberto De Zerbi says Tottenham duo are &#8216;top&#8217; despite wretched form in the final third", source:"SpursWeb", date:"05 Dec 2026", tag:"Interview", url:"https://www.spurs-web.com/spurs-news/roberto-de-zerbi-says-tottenham-duo-are-top-despite-wretched-form-in-the-final-third/"},
  {title:"&#8216;A lot of spice&#8217; &#8211; Alan Shearer predicts result of Tottenham vs Arsenal in North London derby", source:"SpursWeb", date:"05 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/a-lot-of-spice-alan-shearer-predicts-result-of-tottenham-vs-arsenal-in-north-london-derby/"},
  {title:"‘A lot of spice’ – Alan Shearer predicts result of Tottenham vs Arsenal in North London derby - Spurs Web", source:"Google News", date:"05 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMixgFBVV95cUxOS0ZlTlFZc092aV9CRFVjRmpiYmstblIwYmlaN2EyWDR4cndiNkNSazZfZkFrY0N1SmtqVnkyLVd0WWpjM3NORC1pMWhoSUVDSVZPWWVsNjg4REZQbldMSlNabjlIa1ZrdXZYUEQ2djZhYnUxRG5NbGRJS2lMZm5pcWpTd1A5bGVxZlVaNDBIblpjTEVSN2hwQnhLMEpQOVJRSGUzRjExX29vdE1ta2s3a1N3TXdGMUVMenRIejhaU3FBVk5XYWc?oc=5"},
  {title:"&#8216;Very hot stadium&#8217; &#8211; Roberto De Zerbi wants to follow in Antonio Conte&#8217;s footsteps at Tottenham", source:"SpursWeb", date:"05 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/very-hot-stadium-roberto-de-zerbi-wants-to-follow-in-antonio-contes-footsteps-at-tottenham/"},
  {title:"&#8217;80 to 85 per cent&#8217; &#8211; Roberto De Zerbi reveals his &#8216;long plan&#8217; to get Tottenham up to Arsenal&#8217;s level", source:"SpursWeb", date:"05 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/80-to-85-per-cent-roberto-de-zerbi-reveals-his-long-plan-to-get-tottenham-up-to-arsenals-level/"},
  {title:"Tottenham vs Arsenal, North London derby preview, team news, score prediction", source:"SpursWeb", date:"05 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-match-previews/tottenham-vs-arsenal-north-london-derby-preview-team-news-score-prediction/"},
  {title:"Go inside training ahead of Tottenham trip - Arsenal.com", source:"Google News", date:"05 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMijAFBVV95cUxNelFUYzdaUUhLZzg5R0dGUzY1U25mSVh3MDJoaTV4T05jUFNBTzYtUElaV3VtUExCdWtSVVRBcXl2M1pWVGNERU43LXJEaURPQW9oMFpjWUNEc2RnZzhVWTdMaDZXVk05QjFWTFBvOHVVaGNfb01HdGljaEVzQlY0ZkRIWnNkYjFlYnJLdg?oc=5"},
  {title:"The Antonio Conte moment that has inspired Roberto De Zerbi for Tottenham vs Arsenal", source:"football.london", date:"05 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/roberto-de-zerbi-arsenal-spurs-35014404"},
  {title:"Supercomputer predicts Tottenham&#8217;s chances of beating Arsenal in North London derby", source:"SpursWeb", date:"05 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/supercomputer-predicts-tottenhams-chances-of-beating-arsenal-in-north-london-derby/"},
  {title:"Spurs predicted line-up vs Arsenal: five changes as £55m gem starts - 3 Added Minutes", source:"Google News", date:"05 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiygFBVV95cUxPUXA5N3FDSEdwd3ZDVEJFNGxSMzNqWnFqTkFWTDdtNExGMEV6dkNfT1JpcncyVUJzTFdBcWRsNlJqanNHZWJYTGtWZ2Q3dllMQ2RaZnFsYmw0aFlWV2VfZXZINUFBOGdEYmhzUUFvWlc3RzlDNlY0aTBQQ2M0VGFleXJjeFY0SGxRbUZSTUVrNVZnX09VMzlJaXBXY25TR0ZBRFZNYWVHT243UF9kR3FkczdGcFlUVjlyM01WLVhSVXRnSzNoV0hGcUx3?oc=5"},
  {title:"Arsenal officially gloat about breaking potential record against Tottenham on Sunday", source:"SpursWeb", date:"05 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/arsenal-officially-gloat-about-breaking-potential-record-against-tottenham-on-sunday/"},
  {title:"The Tottenham XI Roberto De Zerbi must pick vs Arsenal as James Maddison agreement reached", source:"football.london", date:"05 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/tottenham-lineup-arsenal-de-zerbi-35012751"},
  {title:"Every word from Mikel Arteta's pre-Tottenham presser - Arsenal.com", source:"Google News", date:"05 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMimAFBVV95cUxPUW8xWURXV3owMDNERV9IX0pLZ1RjczNGamRuQW9mT1AyZjNaVVItcndCN3ZKM3R3N29RNEFwZDVJQURlYXZlcmZQaFRUV1Jnb05Zakh0Ui16YTRkT1JmcHlTemp6U0prYk5nVmtGWTlId29kYWIyTXkxSWl4ajJLNjdxbEdrcDkwMk9pS25Ud2YyRFM1SWZ6Mw?oc=5"},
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
