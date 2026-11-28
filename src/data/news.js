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
  {title:"Tottenham consider loan recall for £13m star in January after lack of minutes", source:"SpursWeb", date:"28 Nov 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-weigh-up-loan-recall-as-porto-fail-to-deliver-minutes-for-13m-starlet/"},
  {title:"De Zerbi reveals interesting video he plans to show Tottenham squad before Sunderland", source:"SpursWeb", date:"28 Nov 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/de-zerbi-reveals-interesting-video-he-plans-to-show-tottenham-squad-before-sunderland/"},
  {title:"Roberto De Zerbi not happy with Arsenal&#8217;s early derby advantage over Tottenham", source:"SpursWeb", date:"28 Nov 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/roberto-de-zerbi-not-happy-with-arsenals-early-derby-advantage-over-tottenham/"},
  {title:"Tottenham are already setting themselves up for a disappointing transfer window - LiveScore", source:"Google News", date:"28 Nov 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMi4wFBVV95cUxORUtCMXlBeTNaYkxDOEcyNl9QRXB6eG5IS1haN3RCSVJ4c08zdjlTNzUxR2VzSTVsNTJuNnpFc1VIbmpQN1B4QWhfYUE2MXNLNzNocHc4M2ZvQUhMLVE5aXNMNWQwalVEU3ZadXI0WGdBUmtMcEJITGRPR1FNSEhPcG1aVFlQYTlzX1BLbEo5SzNwRkZPbnUzWTVaTTVDYk1nWHhZWDBjVC1pTFNSTjliVUU4QWdfLV9lVlRTeFZmeVM4NVVQRC1naTQ2a2tQUGhaVlVTckhqS1ZLdGtTaV8xUTFFQQ?oc=5"},
  {title:"Sunderland v Tottenham: Key stats and talking points - BBC", source:"Google News", date:"28 Nov 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMia0FVX3lxTFA4aER1d0RqOVlZVTVGcU1rcFRKNDZOMFVCUGhRQU1ET2dJb29zYUlTNktXSFBXQ1Y1VmZCSEctbkZXZnV1eHJXd21pU19FbkZIYkZRVW84TXZIQndDZjFTVkpRRHQtblFZRXVr?oc=5"},
  {title:"Tottenham: Mateus Fernandes says he wants to leave Spurs 'right now' as his 'heart' is elsewhere - Football365", source:"Google News", date:"28 Nov 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMiugFBVV95cUxPSUxyZDdCODBLVW1pd2QyN28wcUZ3MWE0Q2l4RGR2a1Vtc3pZbmRmcElOcm52UF9FdDdPQWJzcXpEUnhYUllIcU5nd0Vhc1RoZkVKVVk3TXhXTmE0UmNxUVlobUdnTjg5eWJobEdTYUdVT0JXLVhaS2pqWjZYZFNlMzZxT2NCSmpGNmgwWFRiN3hEUXExTHllajd1RFYwZDhzaWZNSUlWMzZsMXpvRC1NNmUwS2pDb1A5N1E?oc=5"},
  {title:"Roberto De Zerbi reveals how many more signings Tottenham need to &#039;do something special&#039;", source:"SpursWeb", date:"28 Nov 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/roberto-de-zerbi-says-he-can-finish-his-tottenham-squad-with-four-more-signings/"},
  {title:"How Tottenham achieved what rivals couldn&apos;t with Luca Williams-Barnett decision", source:"football.london", date:"28 Nov 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/luca-williams-barnett-spurs-contract-34980260"},
  {title:"Alan Shearer predicts Sunderland vs Tottenham result as De Zerbi chases top six", source:"SpursWeb", date:"28 Nov 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/alan-shearer-predicts-sunderland-vs-tottenham-result-as-de-zerbi-chases-top-six/"},
  {title:"'My heart wants to go RIGHT NOW!' - Tottenham star Mateus Fernandes makes shock admission about return to former club just months after £85m move - Goal.com", source:"Google News", date:"28 Nov 2026", tag:"Injury", url:"https://news.google.com/rss/articles/CBMipgFBVV95cUxPZ3R5SGRVdG9NeGNiWEJxZEZSZ0JBY056RFhPY0hJU1Z4Sm5FR1hqWUI3MEZqYlEyLWZYeExWUnNFUlQyNnFLUXVDaFNXTlY5dzQ1WDVoX2JZVUFnYTltOGNLWGxmazA4eklzdi0wRjRRUUNlXzlORWRjOFppUzBUSUE3eGFJNlNDOWk0MFhSRlNWWDM2UTE2cjlmM21JSTVpRXk3X1ZB?oc=5"},
  {title:"Roberto De Zerbi names the moment &apos;my Tottenham was born&apos; after huge lesson", source:"football.london", date:"28 Nov 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/roberto-de-zerbi-sunderland-spurs-34980220"},
  {title:"Tottenham star Mateus Fernandes admits 'in his heart' he would love to represent boyhood club again - talkSPORT", source:"Google News", date:"28 Nov 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMilgFBVV95cUxNdXNVX1p5aC1kV2tYLVBuS0g1ZVd5NFBjaU1DTTZja3BCSkozWEFOeGkwX0RWWWIwTWxXaFhJaG9na1NBZkZIRU1MOGxPaE9IOXlJQlFnX2MzVk5QWEZkMm1qSUNnQ0JKdnZVYjFMTEtYSG5Jd0JxZU16S3RXMU5jdEdpR2IxYnQwcXhVbk5PTS1aQ1JFMmc?oc=5"},
  {title:"Roberto De Zerbi&apos;s dream starting XI with 4 transfers as Tottenham boss makes statement", source:"football.london", date:"28 Nov 2026", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/roberto-de-zerbis-dream-starting-34980070"},
  {title:"Tottenham fans should expect more touchline suspensions after Roberto De Zerbi&#8217;s latest comments", source:"SpursWeb", date:"28 Nov 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-fans-should-expect-more-touchline-suspensions-after-roberto-de-zerbis-latest-comments/"},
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
