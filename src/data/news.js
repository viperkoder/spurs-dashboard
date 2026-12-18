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
  {title:"Chris Sutton reveals score prediction for Liverpool vs Tottenham in tight Anfield clash", source:"SpursWeb", date:"18 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/spurs-news/chris-sutton-reveals-score-prediction-for-liverpool-vs-tottenham-in-tight-anfield-clash/"},
  {title:"Liverpool vs. Tottenham Hotspur Premier League Preview - Cartilage Free Captain", source:"Google News", date:"18 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiwwFBVV95cUxQWk11MkFRUVdROTA1bTltNmUtcldvXzlzcGlLeTB6TEliUFdMbXdoUnpjQzFjamhVeHpEZl92aENlX0xsVlg2U3RQbk5mN3gyTzBCS0pBNkY3eVJnLUF6c1FUSXA0czI5VjItel9KWmQ2eFhITTNKTWZraWJud0owYTZYNVp2TDhhTjQ5Tzc1VWpHeWRvbFg4U0d0bml5cHgtVlBUWnpXZ2FsN1RMLThuajB6dVVnbk1TV1RmRlVtNHNsZVk?oc=5"},
  {title:"Liverpool vs Spurs: Two clubs in transition meet as Andoni Iraola and Roberto De Zerbi try to make their mark - Sky Sports", source:"Google News", date:"18 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMi7gFBVV95cUxOMDRQRDVUMExmNVg5TVRzTmlHcUFjTlBMV2Z3d25rNFZleGZESHZ4eFctbGplSk5QZkNUQWNJNFJJaHUxa0FVMjBMYkRWV3FqV1pCaVpsQWw3SVZJMG1xcl9UbXVTRTdRVEhudGlrN1pCaGdWdnRvT0lQbDJBRDJOMXhRTElPMVFWSjJzYWZtTzVCQzVwenotem40VnpWM3Z2T0hVZzZhTGRPTlFDQ3dHalZIRE81UnZkc1JsNDZzX2JvUkFUdVV4MnlXdlJVYmFBZDFfc1RON2hYd25lMEx6dDRtekdSOFBVSklnYzZR?oc=5"},
  {title:"Tottenham reach decision on axing starter and signing €55m PSG star as replacement", source:"TEAMtalk", date:"18 Dec 2026", tag:"Official", url:"https://www.teamtalk.com/tottenham-hotspur/spurs-reach-decision-axing-antonin-kinsky-signing-e55m-psg-lucas-chevalier-replacement"},
  {title:"How are Iraola and De Zerbi's Liverpool and Spurs projects progressing?", source:"Sky Sports Spurs", date:"18 Dec 2026", tag:"Interview", url:"https://www.skysports.com/football/news/12040/13625006/liverpool-vs-spurs-two-clubs-in-transition-meet-as-andoni-iraola-and-roberto-de-zerbi-try-to-make-their-mark"},
  {title:"Tottenham handed &#8216;solution&#8217; to sign £50m striker by offering two players in swap deal", source:"SpursWeb", date:"18 Dec 2026", tag:"Official", url:"https://www.spurs-web.com/spurs-news/tottenham-handed-solution-to-sign-50m-striker-by-offering-two-players-in-swap-deal/"},
  {title:"Keep, sell or loan? What Tottenham should do with their 34 first-team players", source:"SpursWeb", date:"18 Dec 2026", tag:"Club", url:"https://www.spurs-web.com/tottenham-hotspur-fan-articles/keep-sell-or-loan-what-tottenham-should-do-with-their-34-first-team-players/"},
  {title:"Johan Lange shares Tottenham stance on re-signing Will Lankshear as transfer clause confirmed - Football London", source:"Google News", date:"18 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMirAFBVV95cUxQNGhpcENPcGZRYTd6b2hNaHJ1NjFaeUlwTTJNLWlCT3JERGRQLUxjYmlHLXVKbld0S0ZDdHJ4dE5EMVNSelE2elozc3ZDWTVhWTNjcDVWTTVDRDcwc25zSXEyRTNHZ2RlOVo3ZkZrb2hRS0hJa0xFQUdZZElIcm1IOEZZZE1uZXJhWWprVUY0NXdIUnV2OFprRllRTUR2VU9sUHRtNFlvalM3cWVC0gGyAUFVX3lxTE5sbTl1LVRrbHR4anhkWFVGNlB3QmMyMjVNREU0LTZNLThnWHlWZFVFTmRSVVhXTk5qWkNZVE42SXBPdnhmLXVOcjRRTXFfNzNsQ0R2ZTQ4RG5ONDFlU0xyb2Y1MlRRLTNic21zNUsxRTdNRk93NUl3ZzFfcnlqNGhTZ0MtQXJNcTdEV3dsbjhRZE1PM3NiWlNNWXdCbWdTOXRUcUJjbUNUWlRoQWtKa0J0UUE?oc=5"},
  {title:"Video: Liverpool's 10 best Premier League wins over Tottenham Hotspur at Anfield - Liverpool FC", source:"Google News", date:"18 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMioAFBVV95cUxNdHZLaDdHNEdfcmx2bWJvRnRGa05UQUNOdlRUY2JVaGQ1YnJGX2s0N0JKOFVVOGszU1J4NFZDcTFvbElEaEVTYlUzaXpXbGtmSEk4azRtNFhPM1c3X3R3Y3BWMDBGRnNFZ2dydUZ3OXlIMXg0ZWdYVE9zeGUtdjh0d0w0OE9fejQzbFFWbHUxWmd1UDlWVWl0cE5wYms0NjNz?oc=5"},
  {title:"&#8216;Tottenham are going to push&#8217; as five striker targets are named for 2027 transfer", source:"SpursWeb", date:"18 Dec 2026", tag:"Transfer", url:"https://www.spurs-web.com/spurs-news/tottenham-are-going-to-push-as-five-striker-targets-are-named-for-2027-transfer/"},
  {title:"Tottenham alerted to stunning opportunity to land elite striker who boasts 149 career goals", source:"TEAMtalk", date:"18 Dec 2026", tag:"Club", url:"https://www.teamtalk.com/tottenham-hotspur/spurs-alerted-dusan-vlahovic-transfer-opportunity-bargain-exit-clause"},
  {title:"Omar Marmoush is ready to explode at Tottenham, unexpected evidence reveals why - Football Insider", source:"Google News", date:"18 Dec 2026", tag:"Club", url:"https://news.google.com/rss/articles/CBMiywFBVV95cUxNMkhYWjBZbVl1N3FGNURVc1U1cWdOVC1JU3libG9iWFR0QklaYzBGdmJIci1qUTdRd2ZzRC1lWTYwSjVXZW1yVjBHazVWS0drUEVfN1lzTlFfQ1FPeEtESVFtWm5yUVVsd1o1bm5QXzBOZ21NVVlqNmlfZWlxdFh6NTZCN3RUby1qU2hZdG1YZlhjWGtUZ2xELXZfS0Y3R2hzb0cteHFrbVAyQUlkcjFkMmVMVlcwcldoSE5VZGpTUFM2TFJTTUZ2Mi1sUQ?oc=5"},
  {title:"Robertson \"tremendous\" for Spurs\" but one ex-Red \"not good enough\" - This Is Anfield", source:"Google News", date:"18 Dec 2026", tag:"Interview", url:"https://news.google.com/rss/articles/CBMilwFBVV95cUxObVY3UWV1MVEzMGtyTHo4TVIzNjJQSTlJNTRpUUFmejBFakJxeWVWOVAwV0k1NVlSb0hRcUxhS0R3QjNmYXVlM056LVkwMzVKUkhMSnZtaS1LZDZZWXZmUmJKeHozdm9DMWR6VWdTM3FPMlllVEpKU3lDS0ljb1pxUUdyWG00dFVkVlQ5QTZQTVFROEEyTFMw?oc=5"},
  {title:"Tottenham to complete £60m signing and only a miracle can prevent it - TEAMtalk", source:"Google News", date:"18 Dec 2026", tag:"Official", url:"https://news.google.com/rss/articles/CBMiiwFBVV95cUxPYmIzdWNUVzVqRENQbHd0M0x6SnlVQ0Z0MWhMcG1hWjFYWG9NLXdLcXFSZnhKd1MzeXQzaGppbzdkMERFeU5KQlNyZHI0TVpCY3JpbnIzVUYwaWRWM0pJUU1sWFNiTG1NUjBLQVZiSzVxZ1g4WFNDaUxrUElNdHg0VEwzeVpSd2dxV29F?oc=5"},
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
