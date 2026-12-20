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
  {title:"Two Tottenham stars did not deserve to be on the losing side at Anfield, and the stats prove it", source:"SpursWeb", date:"20 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/two-tottenham-stars-did-not-deserve-to-be-on-the-losing-side-at-anfield-and-the-stats-prove-it/"},
  {title:"Tottenham: Redknapp and Sturridge reveal verdict on penalty not given at Liverpool as De Zerbi rages", source:"TEAMtalk", date:"20 Dec 2026", tag:"Club", url:"https://www.teamtalk.com/tottenham-hotspur/redknapp-and-sturridge-reveal-verdict-spurs-penalty-not-given-liverpool-loss"},
  {title:"James Maddison reveals what he told Chris Kavanagh as Tottenham penalty agreement reached", source:"football.london", date:"20 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/news/tottenham-liverpool-penalty-udogie-maddison-35080990"},
  {title:"Tottenham set to receive £452,000 windfall from a competition they never even played in", source:"SpursWeb", date:"20 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/tottenham-set-to-receive-452000-windfall-from-a-competition-they-never-even-played-in/"},
  {title:"Man Utd reach decision on signing defender Tottenham are ready to sell for £30m in January", source:"TEAMtalk", date:"20 Dec 2026", tag:"Official", url:"https://www.teamtalk.com/news/man-utd-reach-decision-signing-tottenham-left-back-destiny-udogie-january"},
  {title:"Liverpool vs Tottenham highlights: James Maddison goal but Cody Gakpo scores twice", source:"football.london", date:"20 Dec 2026", tag:"Club", url:"https://www.football.london/tottenham-hotspur-fc/fixtures-results/liverpool-tottenham-live-mateus-fernandes-35073239"},
  {title:"Five things we learned from Tottenham&#8217;s costly 2-1 defeat at Liverpool", source:"SpursWeb", date:"20 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/five-things-we-learned-from-tottenhams-costly-2-1-defeat-at-liverpool/"},
  {title:"Tottenham accelerate move for 149-goal striker with shock exit clause after Solanke fluffs his lines AGAIN - TEAMtalk", source:"Google News", date:"20 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMi2gFBVV95cUxPRjJVQUI1LTg2alk2Rjhlcl9ya05qV0NLWEUtYmM4LW1nYnBDNEszVDFaNENWSW1KQ3Q3d0hUR0lPbU85akszajB0eDBJNk9pYkJNV0JNdlV0NzJTaXdZeXRadGNBNnFwVjlLd004UEJ1U3owWEtjUDVFTjctME5tUW4xLUphdEJ5UmNnYWNrcjM2bEdvLWFaVXg2OFpUb1N1djV0OE5HU3RuRjRwYm5WMUhTNVJkQUc4dFdadnNKdG9YSzNac3h3bWJtTFJQUG5hcFVGMVdVaENEZw?oc=5"},
  {title:"Liverpool / Tottenham Hotspur - Premier League - Anfield, Liverpool - Liverpool FC", source:"Google News", date:"20 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiqwFBVV95cUxQUmgwb2lZLTJ6UFBvMmlmc205SnZPOTdseGZZNUN5RGttN0pMM193ZkxnNzdfVUxhUkExNTlVMERGTEtxeEgwamhsS0hCalFHeTBBNk9yQ1FnMUVUaGhOcVJtamtBRUc2cXFwd1hqZ1FMTHFOdjlsS21WOFRKaDZyeXd1QU56bm1NZGo3aDZUQTV0ZkNwT1M1cHNxWEZ3andWd0JGamk2U283dkU?oc=5"},
  {title:"Watch Andoni Iraola's press conference after Liverpool 2-1 Tottenham Hotspur - Liverpool FC", source:"Google News", date:"20 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMilwFBVV95cUxOM1pXckZZLVBYbWZNRkR2Z3RkWTJCTmFvTnZ3OXgtTnZQZ3pVdDg4OEtYUkI4RXlCbUtiUVd2MDYyVGVzMV9ZaVJVRDdjcGlQVEN2aDhyRFJwMFhRM3ZLbWhlTjlESmZLRHpVN2QzWURfQ2g0QmdNbGxIV1BkZVRuZFpSenJoRExVWXhaQ0dKb3BvOTFKTlhj?oc=5"},
  {title:"Revealed: Liverpool's Carlsberg Player of the Match against Tottenham Hotspur - Liverpool FC", source:"Google News", date:"20 Dec 2026", tag:"Fixtures", url:"https://news.google.com/rss/articles/CBMirAFBVV95cUxPdWNvZlRpRWtza180TkdZNVU4WU5EcWRDVDEwUHl3aXVoaWo1V1NJdEJfcEdjdDJSUkRFZmRrbnlKb0hfZjFTUDNFbVBRUElhd0EzRjVrSW56RG5VZkRpd0N2dWpNeHB5WFZyNko5b1FCTFRUelRxZkVidjlMRl9fdXBka1pJVjBVQnR0eTBRMjlfRjJiQm03YlVhUnVvQ056cXVTMUNya0RBZUZY?oc=5"},
  {title:"Official Spurs Website - Tottenham Hotspur", source:"Google News", date:"20 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMipAFBVV95cUxOMUVnVG1wcEdJTDJRZ2l4X0cxa1VmOVMwSExVUGxIQldnU2hhcjhnWklIYXNpV0NzNGNnTWJXNFlzVWxzbFV6TW1YblZaellWZ05WQkNxNHVMT01QTFJUWll3S2haZVlXVlBzc0hRaWloRkQ5T0ZvOGp6NGxGT2dMNFJjM1NQZG5saWhpNFRPQmNWaUpBVWp1aWl2ZnNRSkUyQm9NMQ?oc=5"},
  {title:"Spurs should have been given a penalty in Liverpool defeat - Hart", source:"BBC Sport Spurs", date:"20 Dec 2026", tag:"Club", url:"https://www.bbc.co.uk/sport/football/videos/c68j4jn3m7jjo?at_medium=RSS&amp;at_campaign=rss"},
  {title:"'There's enough in it for me' - Hart on Spurs' penalty shout", source:"BBC Sport Spurs", date:"20 Dec 2026", tag:"Interview", url:"https://www.bbc.co.uk/sport/football/videos/cwj0506z0l0ro?at_medium=RSS&amp;at_campaign=rss"},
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
