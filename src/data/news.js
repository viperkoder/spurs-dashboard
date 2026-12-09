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
  {title:"Tottenham receive young striker boost in hopes of developing the next Will Lankshear", source:"SpursWeb", date:"09 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-receive-young-striker-boost-in-hopes-of-developing-the-next-will-lankshear/"},
  {title:"What Will Lankshear thinks about a Tottenham return in January amid two special clauses", source:"SpursWeb", date:"09 Dec 2026", tag:"Injury", url:"https://www.spurs-web.com/spurs-news/what-will-lankshear-thinks-about-a-tottenham-return-in-january-amid-two-special-clauses/"},
  {title:"Tottenham&#039;s move for one of their top striker targets is already dead in the water", source:"SpursWeb", date:"09 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/pio-esposito-clarifies-future-stance-amid-heavy-links-to-tottenham/"},
  {title:"Tottenham have a big decision to make as misery continues for two exciting loan starlets", source:"SpursWeb", date:"09 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-have-a-big-decision-to-make-as-misery-continues-for-souza-and-yang-min-hyeok/"},
  {title:"Tottenham target Nicolo Tresoldi fails to pass the Premier League test in front of scouts", source:"SpursWeb", date:"09 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-target-nicolo-tresoldi-fails-to-pass-the-premier-league-test-in-front-of-scouts/"},
  {title:"Handball? Tottenham told they were victims of two poor referee decisions vs Arsenal", source:"SpursWeb", date:"09 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/handball-tottenham-told-they-were-victims-of-two-poor-referee-decisions-vs-arsenal/"},
  {title:"Tottenham and Chelsea send scouts to Anfield to watch the same £70m striker", source:"SpursWeb", date:"09 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-and-chelsea-send-scouts-to-anfield-to-watch-the-same-70m-striker/"},
  {title:"Tottenham on high alert as striker with eight goals this season considers Premier League return", source:"SpursWeb", date:"09 Dec 2026", tag:"Injury", url:"https://www.spurs-web.com/spurs-news/tottenham-on-high-alert-as-unsettled-ollie-watkins-considers-al-hilal-exit/"},
  {title:"Open to Move: Liverpool Hold Talks to Sign Tottenham Star in January, He's an Upgrade - GiveMeSport", source:"Google News", date:"09 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMikwFBVV95cUxQYjdrTFN3NnY3R0JNT0pvY29uUHNOdWh0c3JodXBqdUZ6QkhWdm82RnRLZVpkYkRxSzFQOHJ6dVV6Rzl6UFphb1laWVBuTjFKTl9yb0V6VnVzb3JlcmEtMXVFYXMyU1hySTlLRS1xRUpQb2ZtZm5EU04ydUJ6N0RtQzhaOTdMb0lkZ2MtZ1U2Z1hLdTg?oc=5"},
  {title:"Have your say | Christian Eriksen’s best moment in a Spurs shirt - Tottenham Hotspur", source:"Google News", date:"09 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiqwFBVV95cUxPSDhhcTNTbkZ1ZmdFVDNxRldWRmo0TFBCNC1mQ3czTW1QQ1Z1Zkp3bGZlb2hlRnUyN2d5M1l2cHEwcjRGZ2V3eTlRRjFpWkhDa1A3aE1GSzVrXzlXbjdIZ1ZtcWtFUHBWUnVhOVRFWW5PYUUtNU12RlNldmJKR2paNDFYV1hhSG9fWGRRZGYyUlU3cjFCREN6RjgzUXpPNDF5R25ycWQ1d0lveDA?oc=5"},
  {title:"Tottenham&#8217;s FA Cup reunion comes with a 35-year-old grudge for Mansfield boss", source:"SpursWeb", date:"09 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenhams-fa-cup-reunion-comes-with-a-35-year-old-grudge-for-mansfield-boss/"},
  {title:"Watch out Roberto De Zerbi, Tottenham officially have the second &#8216;hardest&#8217; Xmas fixtures", source:"SpursWeb", date:"09 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/watch-out-roberto-de-zerbi-tottenham-officially-have-the-second-hardest-xmas-fixtures/"},
  {title:"Under-19s return to winning ways with late strike against Sunderland - Tottenham Hotspur", source:"Google News", date:"09 Dec 2026", tag:"Injury", url:"https://news.google.com/rss/articles/CBMixAFBVV95cUxNRmI0cDJxYXRmbnIzUk1ORE4zNGtkQkVkMUpjYzF3aFZDanVlMVpBRlFHLTBwb3pZd3EzalpqWmpCSXpRZHBUcnRLYWdFQ1pRdkhXZXdta0NxX3Q0bk5jNUZZNTJtb3Jaa2pVZXIwekVBY1g1cGxKdzJ3SjJydkJULWZkWko2ckdHYXdHc3FVRVpXSmRnS2ZkT0x6azlYR2lfUWpyeFg5eW5yVW5vRTZlTHRmQnMxVVVIMmU4UXlWU2JRSVpZ?oc=5"},
  {title:"Manchester United and Liverpool alerted to chance of signing Tottenham defender", source:"SpursWeb", date:"09 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/manchester-united-and-liverpool-alerted-as-destiny-udogies-tottenham-future-in-doubt/"},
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
