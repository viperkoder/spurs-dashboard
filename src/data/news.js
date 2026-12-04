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
  {title:"Spurs 1-1 Fulham | Roberto De Zerbi's verdict - Tottenham Hotspur", source:"Google News", date:"04 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMikgFBVV95cUxOQ3NEWndHdVpZRmVmSFFSMU5NUzd0STFZbVU5ek9ONDVPZExZMFcwX0tOUjNXX1lUNng3SmtpTEstTVctdml0V2tPcmFsekZ6cnlEQy1MVHNVendJMnJfa3l0ME04YXR0a0t4bUdfa1hhZExwM05LZmpLc3dsd3MxTWROWDN3eEh6RzNxMWlzb2pMdw?oc=5"},
  {title:"Spurs vs Fulham | Full Match | 2026/27 - Tottenham Hotspur", source:"Google News", date:"04 Dec 2026", tag:"Fixtures", url:"https://news.google.com/rss/articles/CBMiggFBVV95cUxNZ25kbFdQX2tXeGpHQk1vOHo3R0NCU2FWUUZzSzhrcEVDalJPQ0szWk0takYyd2hEMTljX25zUlpZaGFfT1ZpampyeFVyVkxTZ2FDT1FpUW9lTndtMVBIaWYzMnBNTnZab1BnS0NiRXJ1VDZNdXdDQU5YNWVjaFB6b2dR?oc=5"},
  {title:"Official Spurs Website - Tottenham Hotspur", source:"Google News", date:"03 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMiggFBVV95cUxNcmF2WmxibFNHcm9zSDd6ZENfSTRSUG5DVHBMOGpWbml3bC1tQk1oS3JkZUxtRU1LZTZuaXcwWUhZQjliX2Y5eUJiQ0tlWlJEeFl6b1IzazJZZHN6ZGY0ZFJKNEZuMkdXZkVfdGxRR3Nhenc3Mkc5QzFMLVE1NDQ2dk1n?oc=5"},
  {title:"Every word Roberto De Zerbi said on which Tottenham player needs to improve", source:"football.london", date:"03 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/every-word-roberto-de-zerbi-35007796"},
  {title:"Spurs 1-1 Fulham | Every word of Roberto De Zerbi's post-match press conference - Tottenham Hotspur", source:"Google News", date:"03 Dec 2026", tag:"Fixtures", url:"https://news.google.com/rss/articles/CBMivwFBVV95cUxNLUlVMk1OeUF0bFlpMnVkV3JHOEJoZjVQRzdwd2F3bTV5c2dBa3ZjT19HSFM3dmM1czMySXFCZEZnOC11dGgzNm01b2JZR2xDOGs2eWNOMDljbG9fZXhfWlUxOGE1b3g5QzNXS0d4bGt0bFdYTDJ2cG0wdUNmZ1JUTFdzbUdQTWtCUVp1ZllCc3RRXzJQcDFfeXBnVWdOYVo4WGZ0NDdoaUoyR3YzWW5fdU0zYlg1cWNJQkNfNEwyNA?oc=5"},
  {title:"Why Pedro Porro goal was disallowed and VAR didn&apos;t intervene as Tottenham drop points", source:"football.london", date:"03 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-pedro-porro-goal-disallowed-35007803"},
  {title:"Tottenham press conference LIVE - De Zerbi on Maddison, Bergvall and triple change", source:"football.london", date:"03 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-press-conference-live-de-35007764"},
  {title:"Missing the Maddison X-factor - tinkerman De Zerbi struggles for Spurs fix", source:"BBC Sport Spurs", date:"03 Dec 2026", tag:"Club", url:"https://www.bbc.co.uk/sport/football/articles/c623jrn9k9gjo?at_medium=RSS&amp;at_campaign=rss"},
  {title:"Premier League highlights: Tottenham Hotspur vs Fulham - BBC", source:"Google News", date:"03 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiaEFVX3lxTFBtZU40THRXQTFHYXU2Y29wYXU2ZUFpSjRJOW1wWERGZkhKeDZ1OHYyUjNXWjBQYkQ1VF9YNl9DaVBxSHIwVHo1MUEyOEFQb09lZzNqZ2JxcUU5dVU2OGpITjdxLVJTQkJ3?oc=5"},
  {title:"Tottenham player ratings vs Fulham – Two substitutes earn 7/10 as one starter gets 4/10", source:"SpursWeb", date:"03 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/tottenham-player-ratings-vs-fulham-two-substitutes-earn-7-10-as-one-starter-gets-4-10/"},
  {title:"Tottenham player ratings vs Fulham - Three 4/10s but Bergvall saves point", source:"football.london", date:"03 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/tottenham-player-ratings-vs-fulham-35007559"},
  {title:"Spurs miss Maddison in draw with Fulham", source:"Sky Sports Spurs", date:"03 Dec 2026", tag:"Club", url:"https://www.skysports.com/football/tottenham-hotspur-vs-fulham/report/559573"},
  {title:"Tottenham Hotspur 1-1 Fulham: honors even against the Cottagers - Cartilage Free Captain", source:"Google News", date:"03 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMi2gFBVV95cUxNV2NkblU3dXE1WE9tNDhJdDRCZzg4UUlHZzc0RUJ4c2ZzUnFfc2VMdThnSTZFSEgtU0Etb1BZVWVfcFEzXzQ4SmhsU2dJSGFzeWZqWjNCbjJTbXB5ZHNMNjhKRDA2QU1mZ2NKYldEckRYUXlSOVNrb2hrV1l0YXFlYTRwRi02eXROOGNxOXhoTnQzUGVCRVM0bEhMaGRUTDZQNGZoOWZEX2xVUlhmaWxLZ3UxYXpJeTdtSzl3M1BJUi16YkFESnB1V3hsZUlWM00yc0c2TV9ZSDU4QQ?oc=5"},
  {title:"Bergvall rescues a point against Cottagers - Tottenham Hotspur", source:"Google News", date:"03 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMif0FVX3lxTE9NLUV2di1mcmd3RGZqRVlMMVc4RUM0SmFLQ3cyeWl0WDVIWDJJZ0p0TTJSRjdDdGp3VVkyOHRnbGk4VlFHQmdseXRkRHN3eUJTWDFGaVc0Q3gzLW1jRUJfWENKME53MHVZMWZQaXVtUERjOFNkQ0daeEgzYlM0WVk?oc=5"},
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
