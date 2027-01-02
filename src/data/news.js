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
  {title:"Chris Sutton predicts Man City vs Tottenham score, says Spurs are as boring as Arsenal", source:"SpursWeb", date:"02 Jan 2027", tag:"Interview", url:"https://www.spurs-web.com/spurs-news/chris-sutton-predicts-man-city-vs-tottenham-score-says-spurs-are-as-boring-as-arsenal/"},
  {title:"Tottenham press conference LIVE - De Zerbi on transfers, Ausilio, Tonali, Kudus and injury news", source:"football.london", date:"02 Jan 2027", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/tottenham-press-conference-live-de-35128304"},
  {title:"Latest Savio injury update will excite Tottenham fans, De Zerbi says &#8216;he will be crucial&#8217;", source:"SpursWeb", date:"02 Jan 2027", tag:"Injury", url:"https://www.spurs-web.com/spurs-news/latest-savio-injury-update-will-excite-tottenham-fans-de-zerbi-says-he-will-be-crucial/"},
  {title:"&#8216;Too much&#8217; &#8211; Alan Shearer makes confident prediction for Man City vs Tottenham", source:"SpursWeb", date:"02 Jan 2027", tag:"Club", url:"https://www.spurs-web.com/spurs-news/too-much-alan-shearer-makes-confident-prediction-for-man-city-vs-tottenham/"},
  {title:"Who is Piero Ausilio and how he will improve Tottenham and their transfer window for De Zerbi", source:"football.london", date:"02 Jan 2027", tag:"Transfer", url:"https://www.football.london/tottenham-hotspur-fc/transfer-news/who-piero-ausilio-how-improve-35128142"},
  {title:"Fabrizio Romano reveals Tottenham seal first &#039;agreement&#039; of January, but it isn&#039;t for a new player", source:"SpursWeb", date:"02 Jan 2027", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-seal-agreement-to-welcome-piero-ausilio-as-new-sporting-director/"},
  {title:"Tottenham rekindle interest in blockbuster Liverpool signing; he&#8217;s one of four huge January targets &#8211; report", source:"TEAMtalk", date:"02 Jan 2027", tag:"Official", url:"https://www.teamtalk.com/tottenham-hotspur/tottenham-rekindle-interest-blockbuster-cody-gakpo-transfer-four-huge-january-targets"},
  {title:"Tottenham guaranteed to be without nine players for Manchester City as squad decided", source:"football.london", date:"02 Jan 2027", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/nine-players-guaranteed-manchester-city-35126507"},
  {title:"Tottenham must react fast as Premier League rival triggers Roberto Fernadnez release clause", source:"SpursWeb", date:"01 Jan 2027", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-must-react-fast-as-everton-trigger-roberto-fernadnez-release-clause/"},
  {title:"&#8216;Comfortable afternoon&#8217; &#8211; Andy Robertson makes confident claim about Tottenham&#8217;s lack of goals", source:"SpursWeb", date:"01 Jan 2027", tag:"Club", url:"https://www.spurs-web.com/spurs-news/comfortable-afternoon-andy-robertson-makes-confident-claim-about-tottenhams-lack-of-goals/"},
  {title:"Worry for Tottenham as two key stars not spotted in training ahead of Man City clash", source:"SpursWeb", date:"01 Jan 2027", tag:"Club", url:"https://www.spurs-web.com/spurs-news/worry-for-tottenham-as-two-key-stars-not-spotted-in-training-ahead-of-man-city-clash/"},
  {title:"&#8216;Warning signs&#8217; &#8211;  Finance expert says Tottenham should be very concerned about sponsor issues", source:"SpursWeb", date:"01 Jan 2027", tag:"Official", url:"https://www.spurs-web.com/spurs-news/warning-signs-finance-expert-says-tottenham-should-be-very-concerned-about-sponsor-issues/"},
  {title:"Tottenham duo named in WhoScored&#8217;s Premier League Team of the Year 2026", source:"SpursWeb", date:"01 Jan 2027", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-duo-named-in-whoscoreds-premier-league-team-of-the-year-2026/"},
  {title:"Five current right wing options better than makeshift Pedro Porro at Tottenham", source:"SpursWeb", date:"01 Jan 2027", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/five-current-right-wing-options-better-than-makeshift-pedro-porro-at-tottenham/"},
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
