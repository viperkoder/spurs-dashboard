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
  {title:"Piero Ausilio&#8217;s 10 biggest successes and flops at Inter as Tottenham move grows close", source:"SpursWeb", date:"23 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/piero-ausilios-10-biggest-successes-and-flops-at-inter-as-tottenham-move-grows-close/"},
  {title:"Morgan Gibbs-White: Man Utd identify Bruno&#8217;s heir, Tottenham push again, Man City see the perfect fit &#8211; Exclusive", source:"TEAMtalk", date:"23 Dec 2026", tag:"Club", url:"https://www.teamtalk.com/news/morgan-gibbs-white-man-utd-identify-brunos-heir-tottenham-push-again-man-city-see-the-perfect-fit-exclusive"},
  {title:"&#8216;I have no interest&#8217; &#8211; Ollie Watkins rules out a move to Tottenham despite Jermain Defoe plea", source:"SpursWeb", date:"23 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/i-have-no-interest-ollie-watkins-rules-out-a-move-to-tottenham-despite-jermain-defoe-plea/"},
  {title:"Tottenham reach decision on Conor Gallagher exit as seven rivals circle and shock French interest emerges - Exclusive - TEAMtalk", source:"Google News", date:"23 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMi0gFBVV95cUxPalFFNEU0THdESlI1MlRWckI3cHpobF80dzNLVjVweG1kMV8xRWRWNE9RdFQ2ZlRyQmhpTTNuV2VIdGdXWXR6a1dUUzRGa1l5U0tyUmQ3dlhNVWY4TGVPSjlIcm5RVkNCdTVJekQtRld4LXYwMG13ZWR2djd5RXlldTI1YTAwOUJjSlI4WGotV21tQVRRVmpBd1l1Q2luWF9ZWU9zMGFGTzYwQUZFNmZBRGNBX1hSSkE3ak5ZbWJzRmFjNVZTOW5TelU0WTRyZkJJTnc?oc=5"},
  {title:"Tottenham: Spurs agree terms with Italian guru as new sporting director, with first transfer target identified - TEAMtalk", source:"Google News", date:"23 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMivAFBVV95cUxOMUduUUtleExRZkZhdkpQZ29lZUVtU0RfM2hGRkcwOGhQZ0hXeHZLQ3FpN01LMDBtd2oxRGFKT2VCOEpmX0VkeGlzeV91SGhJeDcza0lSaVlmVGhWVDVPQ00zUHJKN1FHQ2gtZWQtdWdWQTYzV0hFU19HM2EzUG90ZWFjZDhvbUhJSVFuZ19yclVnNzZLOWE2dGUyY3A2NXNiOHR3aGYwbDVlRlkxbjVDOHM0RzcxTTFWOFdVRg?oc=5"},
  {title:"Premier League club almost hijacked Richarlison&#8217;s move from Tottenham to Trabzonspor", source:"SpursWeb", date:"23 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/premier-league-club-turned-richarlisons-head-with-attempted-hijack-on-monday-tottenham/"},
  {title:"Andy Robertson uses James Maddison as his phone-a-friend in Spurs quiz against Jamie Carragher - Sky Sports", source:"Google News", date:"23 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMi8wFBVV95cUxOTVN4OWdMdks3MlZsdzBVRm5kWV9MbHdyNHBOU3Y4NmVUWkdiN2FOLTh2eGNYVzNJM0wzY3FJa1RLWmNiMVZhdnJFaks1cEw3ZjhrRDFQXzR6cko1M1ZLOG9GekZxVl9yaFFNM01UQVpmdHUwamRFMHJ5SkRuNWF5azZINHV5WnNRcF9jTHB4WXpYRTU0VldXVTBhTTlRTWpXYTZBcXlQczI4WmhQVVJ3OU5idjFtZGtjZkpTRVhKMzNSWENtMHRra0xDYm9NUG1FMTg0WU9WdE9sOTB2TW0yZXF2alpCbVRYQXlJbWQyVVBkclE?oc=5"},
  {title:"Liverpool decision could cause big Mikey Moore concerns at Tottenham", source:"SpursWeb", date:"23 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/liverpool-decision-could-cause-big-mikey-moore-concerns-at-tottenham/"},
  {title:"De Zerbi tells Solanke what he ‘has to do’ amid claim Tottenham isn’t for him - TEAMtalk", source:"Google News", date:"23 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMikgFBVV95cUxOQlVjX3pNYnJjdzV2V3JhaTdSNUFXYmpzMWt4MnVPdVRPLVZXay03c2ZMWVZNSUkwQnhoVWFQSDltdmt5eUhWSEZEdng4ZVYxeDhBdDJDdzA0eEJ5cEM0M2lwZnpyN2d6NlpzMXdMYWZtQnRNMDBNWG9rZmZ6V0RmLXNtMHBGU3dUakJEUHlrdF9JUQ?oc=5"},
  {title:"De Zerbi tells Solanke what he &#8216;has to do&#8217; amid claim Tottenham isn&#8217;t for him", source:"TEAMtalk", date:"23 Dec 2026", tag:"Club", url:"https://www.teamtalk.com/tottenham-hotspur/roberto-de-zerbi-dominic-solanke-has-do-spurs"},
  {title:"Tottenham backed to agree Premier League's 'biggest commercial deal', it could bring in '£800m' - Football Insider", source:"Google News", date:"23 Dec 2026", tag:"Transfer", url:"https://news.google.com/rss/articles/CBMi4wFBVV95cUxPSDJYUWdhQ2o4bEpYRmlPeEFoalJkWGtCYWFOUmRxSXlUUlpaWmo5cDF2TTdlQ2RsdjhKR3pqT3JxeHhLLUVYSnRpTkhyUVcwZmtpa1o5YmphTmhDbmgzYVhnNVh2a0NUZVFncTE4X3dMcEViOWozSXRCYWlraEFwZTVUQkN2VjhZa3BjSXU1OFFCYWRWX3VFUHZMdTBmSkQ4UTU4YWZGdi1JQXN5Sm1hcmVzY2hqSl9xRHpuMEFZVUd3blVZVVhUSDhibk5iRmEyWjlhN0JFVFllOUhtWk41UXVudw?oc=5"},
  {title:"Tottenham star makes Premier League team of the week with 7.99/10 despite Liverpool defeat", source:"SpursWeb", date:"23 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenhams-jan-paul-van-hecke-makes-whoscored-team-of-the-week-despite-spurs-loss/"},
  {title:"Tottenham 'set to beat Man Utd in race for transfer guru' who signed Andre Onana and Romelu Lukaku - The Sun", source:"Google News", date:"23 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMipAFBVV95cUxON1RPSzVzTGZrWFg3UFZJUHpIdndySFZMY3Bnb0cyeEJPdGdMRldxSWNtZHlscFI3bngzQmQ3TEgwdUc0LVd3SmxBZmNVVWl4eWV4Z29Selhqbm9QbDB3M19rd0N2UEFpeUtfU1doSjZ0R0FyU0lhSnp2b3FtWDg4NnJCVzhvQWpVbXUzUzh6V0Z4Q3dqc2ZQNVA1MkpSTkg0eGJJVA?oc=5"},
  {title:"‘I prefer to lose than be dishonest’: De Zerbi claims Spurs will not play-act for penalties - The Guardian", source:"Google News", date:"22 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMimgFBVV95cUxPSHBYNzJuT3gtX3llWFBBNlRYOE1QUGRkX2M4YmwzS2pPQVZOdU9HRnh6M2dIUHQzN0lmYnp5bjlxMnRZcmc4Rnk5N2hyZUZXdG5KeVZucmZGOVFZUzdzNHhpcUh4ZkRHcmpwM2dNdnpJWnZOenp1MzhIOHZTUmlkRkpHQVhGdW11LUVnazBEbHdVNjVVbW84cGhn?oc=5"},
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
