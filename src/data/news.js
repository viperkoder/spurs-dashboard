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
  {title:"Xavi Simons could be back in Tottenham training next week ahead of Christmas fixtures", source:"SpursWeb", date:"07 Dec 2026", tag:"Fixtures", url:"https://www.spurs-web.com/spurs-news/paul-okeefe-gives-xavi-simons-update-as-spurs-await-his-tottenham-return/"},
  {title:"&#8216;Tottenham wanted to sign me but my agent kept it from me to try and earn more money&#8217;", source:"SpursWeb", date:"07 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/tottenham-wanted-to-sign-me-but-my-agent-kept-it-from-me-to-try-and-earn-more-money/"},
  {title:"&#8216;Fans are getting behind us&#8217; &#8211; Andy Robertson believes Tottenham are on the up", source:"SpursWeb", date:"07 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/fans-are-getting-behind-us-andy-robertson-believes-tottenham-are-on-the-up/"},
  {title:"Every angle of Mo Kudus' sensational scorpion kick - Tottenham Hotspur", source:"Google News", date:"07 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMiggFBVV95cUxQR3pydEU3WHJjWHBvNmY5NWY1bXUzbHpVQlZpWWpyRGlEUm5pWHdDcDdyTFNXOEpxYUdiZ3o1bEVLWlNOVEJyLWV1bjNJZW96QzNyVkhrN2tQWDN6VmJBNFdZczNlZ19uMjNJOVBqYTF3c24xdzN3dy1tT0JwNGxZb3NB?oc=5"},
  {title:"Supercomputer predicts Tottenham&#8217;s Premier League finish after Arsenal draw", source:"SpursWeb", date:"07 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/supercomputer-predicts-tottenhams-premier-league-finish-after-arsenal-draw/"},
  {title:"FA Cup third-round draw LIVE: Arsenal, Chelsea and Tottenham discover opponents", source:"football.london", date:"07 Dec 2026", tag:"Club", url:"https://www.football.london/premier-league/fa-cup-draw-live-third-35020281"},
  {title:"&#8216;Mentality beats talent&#8217; &#8211; De Zerbi insists Tottenham are still &#8216;building the soul&#8217;", source:"SpursWeb", date:"07 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/mentality-beats-talent-de-zerbi-insists-tottenham-are-still-building-the-soul/"},
  {title:"Roberto on Solanke: \"With him at this level, I think we can put the target higher\" - Tottenham Hotspur", source:"Google News", date:"07 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMiwgFBVV95cUxQMFB3enIwbmVRMmpFVUxTYjNBWmtsbHF1NHoyZkVoQlFOTUZyMGxnVkl3N0phYkJFTExDaW5QN200aGp4QTFaeUR4dmpOZmh4TDRvbnprb3B5bGhIaHNrUGs5SGRFOVF2X052UE1NWG5jcklxVkFJalFOa1I5cHVnSmU1REJsTy10TGMyYkotY3FKNVVvRkhzeVN4eXpITTRPZDU3VHlWSmlHUlJwSEtkOFVWY0VRa1NWODBwRS1Kc1VBUQ?oc=5"},
  {title:"Why Tottenham&#8217;s shirts looked different during the North London derby", source:"SpursWeb", date:"07 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/why-tottenhams-shirts-looked-different-during-the-north-london-derby/"},
  {title:"Declan Rice makes revealing admission about Tottenham after north London derby", source:"SpursWeb", date:"07 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/declan-rice-tottenham-praise-arsenal-north-london-derby/"},
  {title:"In that number | Derby day in N17 - Tottenham Hotspur", source:"Google News", date:"07 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMigwFBVV95cUxQbHZYb3RBM1dhNHhZVG5YSE9YeGlYektfX0lGMDNqWTJWbFpzaFNMR2ZxeEc2RWlQZlZIR1lib3Z4VFJYcTN6THRIMGF2cjRZRkU5QVBRaHRlei00ZnNlMVVmSUQ2VDhvZEdjQ3NKaVVOaXFmb05xdjFTX1F2V1kzZ0ZKdw?oc=5"},
  {title:"Jamie Redknapp sets Tottenham a new target after watching them against Arsenal", source:"SpursWeb", date:"07 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/jamie-redknapp-tottenham-top-six-premier-league-target/"},
  {title:"Kudus your Player of the Match from north London derby draw - Tottenham Hotspur", source:"Google News", date:"07 Dec 2026", tag:"Fixtures", url:"https://news.google.com/rss/articles/CBMiqAFBVV95cUxOa1Myb0lpakRhZF9nbVNRekRTc2ctWHRBS2dpWVl0dm1fN2N5REpxQXJBSzNUQWNmaVh0QlN4OWhjai1RQWExeDRLTDFzUG45VkdXbWZJSXh0ME8yT0dyZFVRTnRNejFwTlowWG5jZ1hfX1hNZU1PUjFuNTBqbmRkOEtQMEN6WmZKNzdGNlhVV2c5MTVIYVpyWUZwZGJCelJBWEt3bEtla3A?oc=5"},
  {title:"Andy Robertson explains what Tottenham stars must do for Luca Williams-Barnett", source:"football.london", date:"07 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/andy-robertson-explains-what-tottenham-35020771"},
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
