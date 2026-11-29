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
  {title:"Tottenham first-half player ratings vs Sunderland as 8/10 duo unlock the door for Spurs", source:"SpursWeb", date:"29 Nov 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-first-half-player-ratings-vs-sunderland-as-8-10-duo-unlock-the-door-for-spurs/"},
  {title:"Sunderland vs Tottenham LIVE: Early red card for Thomas Meunier before James Maddison scores", source:"football.london", date:"29 Nov 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/sunderland-vs-tottenham-live-goal-34975363"},
  {title:"Sunderland vs Spurs plus Premier League updates including Brighton vs Newcastle - The Telegraph", source:"Google News", date:"29 Nov 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMirAFBVV95cUxQcDNuUlo3YzRodXAydGNhMjQ2S2FYWXVyNGI1LWt5RDdyOTRPYmpjUzVUZ2NRMDZUaUFLYTJmZE41Zy01b0VzMXFJT2RUYkZDX3FBSFQ1ekV6anVvNHQ1SXpHWDRFUHZNWkVhQVBWb1BDbkhxTkEtRjFEWk10LTdWUTdmUkFOdmFWOGxUTWVRQ0FXQmI2ejNiemVGVkRWMl95eElJcnhPLUFMcE12?oc=5"},
  {title:"Sunderland vs Spurs: Meunier sent off for serious foul after VAR review - Sky Sports", source:"Google News", date:"29 Nov 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMijAFBVV95cUxNMXFSbmJCUlZpcDZ4aGF2d0ZpY2NlbF9iMUlobnlkN1VpRnp1RXdObFNreDBWMGhMTkE0MnVhZzBpSTZpVGhnS3M4RmJqaWhzWDBRSmVDaXU2Y2xNQmFaWlVjT0QxRE5GVmhob3NMb0paT3BFRDl3YjhQQ002YjdMd25xQm9JdlN2bG9yYg?oc=5"},
  {title:"Tottenham confirmed team vs Sunderland - Six changes with Luca Williams-Barnett on bench", source:"football.london", date:"29 Nov 2026", tag:"Official", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-confirmed-team-vs-sunderland-34982116"},
  {title:"Confirmed Tottenham XI vs Sunderland – Luca Williams-Barnett drops to the bench", source:"SpursWeb", date:"29 Nov 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/confirmed-tottenham-xi-vs-sunderland-luca-williams-barnett-drops-to-the-bench/"},
  {title:"Ten-man Sunderland miss chance to equalise against Tottenham LIVE!", source:"Sky Sports Spurs", date:"29 Nov 2026", tag:"Club", url:"https://www.skysports.com/football/sunderland-vs-tottenham-hotspur/live/559563"},
  {title:"Premier League live updates: Four games including Spurs and high-flying Brighton - ESPN", source:"Google News", date:"29 Nov 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiqgFBVV95cUxPOHZvMVFDVmI0NHd2WWJMQWZjMG1HVXotNEUtWEtZRTJ0VWZtVTM3dHRlY2UzTHRfSVo2SEZ5R2Jlbl9LaTFwUm8tWmtValR5U1dDMmdjRnpDQmk0WmQxbHBkdDlVSjJCcWhhS0xKeUl1MlpZaEdSOGtXQUNYQVF2OHV4czNvbWxmbV9jaFV4My1OYjd3V0k1SlA3cGJETnBHQUZqR29BRmE1dw?oc=5"},
  {title:"Joe Hart notices something about Tottenham players when they talk about Luca Williams-Barnett", source:"SpursWeb", date:"29 Nov 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/joe-hart-notices-something-about-tottenham-players-when-they-talk-about-luca-williams-barnett/"},
  {title:"‘Absolutely brilliant’: Gary Neville’s Tottenham comments re-emerge after Man Utd thrashing - London Evening Standard", source:"Google News", date:"29 Nov 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMilgFBVV95cUxQOUNQa0RObkp5dTd0QXhZM3dqUHFyc01fYk9GMkZsaXd4eW9YQkhEc2R3ZGJTcjhnZndXc0lTZXRTOFRzQ0R3dWxNaWwwVlJabVlkcUZqTHV4aV91Ti1RLWhmWkxJa3VBR1ZSdzhOV25CLVhFQ0doVDBXaXJTYk1HbzNHalJhdDQ5ZmNweXR0cXB0Nk5pOXc?oc=5"},
  {title:"De Zerbi in dreamland as winger rejects PSG, Barcelona to sign with Tottenham – Exclusive - TEAMtalk", source:"Google News", date:"29 Nov 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMiyAFBVV95cUxPelJ1MHBTbGNPSzRJVUY4eDJiWWo4ZFBZV2M2c2hWRW9SWHE1Y1g2NXpHeEhyVTlVWEZGeEEtcFA4VFg4VGNhTmMtSHAtYjdmbF9JanE1bmcwLTBRdWpwSTJXNUZuU1AxdWJHdktwMUItQkwxMml6LUNzRm0weV9qYXhSTDYtdHZDLWk1NndfNFdONXpSdWx2MFV6TFBpME4wSkVvN2lNWnNTbWk4ZE1kTFJPVjk1VVlnOVRWb19RRHdxMEQ1c25Eeg?oc=5"},
  {title:"Sunderland hit by virus in their camp that could hand Tottenham major advantage", source:"SpursWeb", date:"29 Nov 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/sunderland-hit-by-virus-in-their-camp-that-could-hand-tottenham-major-advantage/"},
  {title:"Sunderland vs Tottenham Hotspur: Premier League preview, team news, stats &amp; head-to-head - BBC", source:"Google News", date:"29 Nov 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiY0FVX3lxTE9Fc1dUb0Q5VUFOWEM5UzcxeW9lTDk0UGMxTDhZMWR3LTM4UHU5N1RYdktxYTFtUU9KYXMwVi0xVi1uRS1SYkdmMGx6eWJ1MFMwSUZROC0zMGNVb21YSGFuR2hKdw?oc=5"},
  {title:"Tottenham predicted team vs Sunderland - Williams-Barnett, Bentancur and Maddison decisions made", source:"football.london", date:"29 Nov 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-predicted-team-vs-sunderland-34981716"},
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
