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
  {title:"Tottenham confirmed XI vs Arsenal – James Maddison starts", source:"SpursWeb", date:"06 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/tottenham-confirmed-starting-xi-vs-arsenal-december-2026/"},
  {title:"Tottenham vs Arsenal LIVE: Team news, build-up and score updates from North London Derby", source:"football.london", date:"06 Dec 2026", tag:"Club", url:"https://www.football.london/arsenal-fc/news/tottenham-vs-arsenal-live-updates-34990769"},
  {title:"Tottenham v Arsenal: Premier League – live - The Guardian", source:"Google News", date:"06 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMimAFBVV95cUxNWXRoWlFxcXlPTV9kQzBCVC16ejhXYUxnTUtjMFRWX2pmLS1jbzEyTGZoaTBaWVJOZTBYLUJQRmMxWUhVV3VsN3Z3S0Y1eHJhQXJMUlUySVFwNmRpTDhSSUJwWHBqbXBmeUg1NWRYMVBERkhZWWNveWRvOGRNSWQzblpqb3hlci0yelpVTnhOaFh3ZjktWW9rMA?oc=5"},
  {title:"Tottenham vs Arsenal LIVE! Premier League score updates, news, prediction, lineups and how to watch or stream - Sky Sports", source:"Google News", date:"06 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMi8AFBVV95cUxPSFhmbUJ3dklxZThtUnpkNm92dG16Qk16d2JaalhYQjJ3b3BWY3dSMW9GZkExa1did2JkU2FkYkpHRWpoeWhkSFlHTnp1dmhIdHRPOU9QOW5UcWlPNkpnSGFpNnVXNnJHQVlZV19KWXlvVmx2TUg0c21CT2IyRnljdEt6Y21xZ1A4b1hBQVdwWGw4Mkh5cjVDTEQ5WGVZdzdURnZsZXBaRlJMRkI0Szc1WHc2a1k5RUREWTJuV3M5bFg5NFB4OVY4bnlBeWxpTlVIYUs1bnFybTVNaWZOVFRzYzZkcUFFVFlTWTlEMFBiOVY?oc=5"},
  {title:"Arsenal XI vs Tottenham: Predicted lineup and confirmed team news today - London Evening Standard", source:"Google News", date:"06 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMi8AFBVV95cUxPY1lzWjdUa0w1bjFzeUU0QVZIamh1Q1hwTlBWRzlxTEFLU29aemZ3MGpEeDdvaWIyTEJuREdqdnRqSEptbFg1M1VUTDV2Vm5FM1dmcjYydVhTLVNkMlRXTXlscXNHcS1DT2tsS0paRDlrOUpiNWVVQkdiaWNTeE9TbmxacFBtdGlmbVp2QTE1MnJxX2drVGxNZENtNzBiMzROdFA4amJwM0pyVjV4S0kwV19ua3AyenJTV3hvMGNzWWxzN2x6clFPYWk0TGFaUHFNYkJ2eEVBaEdfMk5Bd1B5SHFGRnc4M0lESV91Sk1CNW8?oc=5"},
  {title:"£5m player opens up on dream of returning to Tottenham and playing for the first-team", source:"SpursWeb", date:"06 Dec 2026", tag:"Injury", url:"https://www.spurs-web.com/spurs-news/kota-takai-opens-up-on-his-dream-of-returning-to-tottenham-and-playing-under-de-zerbi/"},
  {title:"Premier League release 958-page Man City document as Arsenal, Chelsea and Spurs await next steps", source:"football.london", date:"06 Dec 2026", tag:"Club", url:"https://www.football.london/premier-league/premier-league-manchester-city-document-35005796"},
  {title:"Toby Alderweireld reveals why Pochettino made him want to quit football at Tottenham", source:"SpursWeb", date:"06 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/toby-alderweireld-reveals-why-pochettino-made-him-want-to-quit-football-at-tottenham/"},
  {title:"Tottenham star urged to leave to get career back on track after just four starts this season", source:"SpursWeb", date:"06 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-star-urged-to-leave-to-get-career-back-on-track-after-just-four-starts-this-season/"},
  {title:"Why Tottenham Will Wear Different Shirts for North London Derby vs Arsenal - GiveMeSport", source:"Google News", date:"06 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMimgFBVV95cUxQc3hoU3drUlNxeHhTandRcklfMURCTTdCQWR4bEMxWUVmYV9ldGR0RWM1c1hPWU1NYTZyQzZLMERuT2xJSkRFVkllSk54Vmd5bkVFeGR2ekpJem1TUzA3VXlRMnNSYUFIWU41b2NVYmJ1ZnZ0cFdYMndrS1c1ZjdGQ29XS2hDX0dMR0lvUUp5TEJSRTFlbm8wNFdR?oc=5"},
  {title:"Chelsea and Liverpool join race to sign Pedro Porro as Tottenham set price tag", source:"SpursWeb", date:"06 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/chelsea-and-liverpool-join-race-to-sign-pedro-porro-as-tottenham-set-price-tag/"},
  {title:"Marcos Senesi vs Micky van de Ven, Who should Tottenham start vs Arsenal?", source:"SpursWeb", date:"06 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/marcos-senesi-vs-micky-van-de-ven-who-should-roberto-de-zerbi-start-against-arsenal-tottenham/"},
  {title:"&#8216;I don&#8217;t care&#8217; &#8211; Antonin Kinsky just showed his elite mentality ahead of Tottenham vs Arsenal", source:"SpursWeb", date:"06 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/i-dont-care-antonin-kinsky-just-showed-his-elite-mentality-ahead-of-tottenham-vs-arsenal/"},
  {title:"How Kinsky became Tottenham's 'warrior' goalkeeper", source:"BBC Sport Spurs", date:"06 Dec 2026", tag:"Interview", url:"https://www.bbc.co.uk/sport/football/articles/cv36g4g9r1pxo?at_medium=RSS&amp;at_campaign=rss"},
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
