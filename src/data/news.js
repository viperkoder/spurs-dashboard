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
  {title:"Every word De Zerbi said on Tottenham player who is &apos;very important for the journey of this club&apos;", source:"football.london", date:"29 Nov 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/players/every-word-de-zerbi-said-34983490"},
  {title:"Five things we learned from Tottenham&#8217;s 2-0 win over Sunderland", source:"SpursWeb", date:"29 Nov 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/five-things-we-learned-from-tottenhams-2-0-win-over-sunderland/"},
  {title:"Premier League: Sunderland 0-2 Tottenham Hotspur - Roberto De Zerbi praises 'special' James Maddison - BBC", source:"Google News", date:"29 Nov 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMiaEFVX3lxTE0wOUVmQ2lLOEMxdFdVUmozZ2pyQS1ObmM3c190YzUxM0NfcnBNbm0wQWtuV2Vka1pKY0thVlM3bFYtcjRtMzBKYnN4U01BYXpUTlZyeUQ0LTIxa1I5czZzcFY1U2g0Rlox?oc=5"},
  {title:"Tottenham press conference LIVE - De Zerbi on Maddison, Robertson and red card", source:"football.london", date:"29 Nov 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-press-conference-live-de-34983073"},
  {title:"Sunderland 0-2 Tottenham: Maddison brace continues Spurs resurgence - as it happened - ESPN", source:"Google News", date:"29 Nov 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiogFBVV95cUxNR3lPU01TOE80dDhnRUxEcWc0WGFvcXgwZFFjelBOdEo1MFpQd0dMRjkteTRwMmRJYkdhRDNPTVFfQmFCM0U2c1JiQjdFa2NGemRKdGJocVhyMnVJTDBSZnB5c2VKZmR1UDdReGpNM2U2X2FPb1N5QUhjanpqdWxsU2k2ZktPX3M2UnFtX3hpS0hhX1p4TzFETF80ODduQy04V3c?oc=5"},
  {title:"Tottenham player ratings from 2-0 win over Sunderland as 9/10 star steals the show", source:"SpursWeb", date:"29 Nov 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-player-ratings-from-2-0-win-over-sunderland-as-9-10-star-steals-the-show/"},
  {title:"Tottenham player ratings vs Sunderland - Maddison and Robertson the difference makers after red", source:"football.london", date:"29 Nov 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-players-ratings-vs-sunderland-34982876"},
  {title:"Maddison scores direct from a corner as Spurs win at 10-man Sunderland", source:"Sky Sports Spurs", date:"29 Nov 2026", tag:"Club", url:"https://www.skysports.com/football/sunderland-vs-tottenham-hotspur/report/559563"},
  {title:"Sunderland vs Tottenham LIVE: Early red card for Thomas Meunier before James Maddison double", source:"football.london", date:"29 Nov 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/sunderland-vs-tottenham-live-goal-34975363"},
  {title:"Maddison scores directly from corner as Spurs win at Sunderland - The Telegraph", source:"Google News", date:"29 Nov 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMirAFBVV95cUxQcDNuUlo3YzRodXAydGNhMjQ2S2FYWXVyNGI1LWt5RDdyOTRPYmpjUzVUZ2NRMDZUaUFLYTJmZE41Zy01b0VzMXFJT2RUYkZDX3FBSFQ1ekV6anVvNHQ1SXpHWDRFUHZNWkVhQVBWb1BDbkhxTkEtRjFEWk10LTdWUTdmUkFOdmFWOGxUTWVRQ0FXQmI2ejNiemVGVkRWMl95eElJcnhPLUFMcE12?oc=5"},
  {title:"Tottenham first-half player ratings vs Sunderland as 8/10 duo unlock the door for Spurs", source:"SpursWeb", date:"29 Nov 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-first-half-player-ratings-vs-sunderland-as-8-10-duo-unlock-the-door-for-spurs/"},
  {title:"Sunderland 0-2 Tottenham LIVE - Premier League result as James Maddison scores directly from a corner to seal the visitors' fifth win in six games - TNT Sports", source:"Google News", date:"29 Nov 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMiwgFBVV95cUxNT1ZyMkxmYVVQcm9oYzdvd3VtT05oREVoS3VKcHdoWXlzQ3pOOTZ1WE9vNFEyZEtpS3dsdHcxRGJ0V2RaVGlPZUxxbUVmRW9TU0cwRlB4andOZXlWUllFSUJiSVRWOS00Yl9ZNDVicGE1RjktcVh6bU5YRnRjUElpSHdWeUtRUzlOd3JteUllbmdPMi1QdzVSTGZYZnJQUVpDejRTTXdETFNhai1tUXFzSGRLdU1PM3h2a1RDQktINjdkZw?oc=5"},
  {title:"Premier League: Newcastle, Tottenham, Bournemouth and Hull all win - BBC", source:"Google News", date:"29 Nov 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMib0FVX3lxTFBHVmtDYm9wOTR1VnQ1OG5tT194TlBabnZLOTFEdGJFQjNtN1hZdWgzUzdzNUl0S3JfRlNSbksyQ3E2bG1hWDVMbHdOeHZYMXhWX01DVDd4VnBWNDlkSG10Z3lXejhfZURFeHcxcjJTbw?oc=5"},
  {title:"Tottenham confirmed team vs Sunderland - Six changes with Luca Williams-Barnett on bench", source:"football.london", date:"29 Nov 2026", tag:"Official", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-confirmed-team-vs-sunderland-34982116"},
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
