// Premier League completed-match authority for 2026/27.
//
// Each match owns its result and player participation. Fixtures consumes the
// same result records, while Season Stats derives every cumulative total below.
// Never hand-maintain Apps/Starts/Sub Apps/Minutes/W/D/L separately.
//
// Minute convention: regulation minutes only. A starter begins at 0; a player
// entering in the displayed 68th minute begins at 68; players still on the
// pitch at full time end at 90. Therefore every no-red-card match reconciles to
// 11 * 90 = 990 team-player minutes, without counting stoppage time twice. A
// dismissed player's interval ends at the dismissal minute and carries
// `dismissed: true`, so the team-player total is reduced for the ten-man spell.
//
// Optional `goals` field (Season Stats V2.2 foundation, added 18 September
// 2026): a source-backed list of goal events for the match — see
// src/data/matchEvents.js for the schema, validator and safe accessor, and
// docs/dashboard-maintenance-checklist.md for the evidence behind each
// match's entries. An empty array means genuinely zero goals for that match
// (both 0-0 results below are fully reconciled, not merely unbackfilled);
// a match predating this packet without the field at all would mean
// "not yet reviewed" — every match currently in this file has been reviewed.
// Never hand-edit a `goals` entry beyond what its `source` actually shows.

export const LEAGUE_MATCHES = [
  {
    "mw": 1,
    "opponent": "Brentford",
    "venue": "A",
    "date": "2026-08-22T17:30:00+01:00",
    "score": {
      "spurs": 0,
      "opponent": 3
    },
    "sourceEventId": "401879321",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401879321/tottenham-hotspur-brentford"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Marcos Senesi",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Archie Gray",
        "started": true,
        "on": 0,
        "off": 86
      },
      {
        "player": "Conor Gallagher",
        "started": true,
        "on": 0,
        "off": 45
      },
      {
        "player": "Lucas Bergvall",
        "started": true,
        "on": 0,
        "off": 45
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Richarlison",
        "started": true,
        "on": 0,
        "off": 68
      },
      {
        "player": "Mathys Tel",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Mikey Moore",
        "started": true,
        "on": 0,
        "off": 68
      },
      {
        "player": "Mateus Fernandes",
        "started": false,
        "on": 45,
        "off": 90
      },
      {
        "player": "Rodrigo Bentancur",
        "started": false,
        "on": 45,
        "off": 90
      },
      {
        "player": "James Maddison",
        "started": false,
        "on": 68,
        "off": 90
      },
      {
        "player": "Dominic Solanke",
        "started": false,
        "on": 68,
        "off": 90
      },
      {
        "player": "Destiny Udogie",
        "started": false,
        "on": 86,
        "off": 90
      }
    ],
    "unused": [
      "Martin Dúbravka",
      "Luca Williams-Barnett",
      "Kevin Danso",
      "Ben Davies"
    ],
    "goals": [
      {
        "team": "opponent",
        "scorer": "Keane Lewis-Potter",
        "assist": "Dango Ouattara",
        "minute": 12,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.brentfordfc.com/en/news/article/match-reports-brentford-3-tottenham-hotspur-0-premier-league-22-08-2026"
      },
      {
        "team": "opponent",
        "scorer": "Vitaly Janelt",
        "assist": "Mathias Jensen",
        "minute": 33,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.brentfordfc.com/en/news/article/match-reports-brentford-3-tottenham-hotspur-0-premier-league-22-08-2026",
        "sourceNote": "Club report also credits a deflection off Nathan Collins in the buildup; Jensen is recorded as the assist."
      },
      {
        "team": "opponent",
        "scorer": "Michael Kayode",
        "assist": null,
        "minute": 45,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.brentfordfc.com/en/news/article/match-reports-brentford-3-tottenham-hotspur-0-premier-league-22-08-2026",
        "sourceNote": "Club report gives the minute as '45+' with no exact added-time digit; a header (Collins) and a blocked shot (Sangaré) both preceded the goal, so no single assist is recorded rather than guessing between them."
      }
    ]
  },
  {
    "mw": 2,
    "opponent": "Newcastle United",
    "venue": "H",
    "date": "2026-08-29T17:30:00+01:00",
    "score": {
      "spurs": 0,
      "opponent": 2
    },
    "sourceEventId": "401879312",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401879312/newcastle-united-tottenham-hotspur",
      "https://www.skysports.com/football/tottenham-hotspur-vs-newcastle-united/teams/559463"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 68
      },
      {
        "player": "Archie Gray",
        "started": true,
        "on": 0,
        "off": 68
      },
      {
        "player": "Mateus Fernandes",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 75
      },
      {
        "player": "Rodrigo Bentancur",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Omar Marmoush",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Mathys Tel",
        "started": true,
        "on": 0,
        "off": 68
      },
      {
        "player": "Pedro Porro",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Mikey Moore",
        "started": false,
        "on": 68,
        "off": 90
      },
      {
        "player": "Destiny Udogie",
        "started": false,
        "on": 68,
        "off": 90
      },
      {
        "player": "Mohammed Kudus",
        "started": false,
        "on": 68,
        "off": 90
      },
      {
        "player": "Dominic Solanke",
        "started": false,
        "on": 75,
        "off": 90
      }
    ],
    "unused": [
      "Martin Dúbravka",
      "Ben Davies",
      "Lucas Bergvall",
      "Conor Gallagher",
      "Marcos Senesi"
    ],
    "goals": [
      {
        "team": "opponent",
        "scorer": "Anthony Elanga",
        "assist": "Amar Dedic",
        "minute": 62,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.nbcsports.com/soccer/live/tottenham-hotspur-vs-newcastle-live-updates-score-goals-highlights-stats-2026-august-29"
      },
      {
        "team": "opponent",
        "scorer": "Yoane Wissa",
        "assist": "Nick Woltemade",
        "minute": 72,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.nbcsports.com/soccer/live/tottenham-hotspur-vs-newcastle-live-updates-score-goals-highlights-stats-2026-august-29"
      }
    ]
  },
  {
    "mw": 3,
    "opponent": "Nottingham Forest",
    "venue": "A",
    "date": "2026-09-05T15:00:00+01:00",
    "score": {
      "spurs": 0,
      "opponent": 0
    },
    "sourceEventId": "401878780",
    "sources": [
      "https://www.tottenhamhotspur.com/news/1088547/confirmed-line-ups-forest-vs-spurs",
      "https://www.espn.com/soccer/match/_/gameId/401878780/tottenham-hotspur-nottingham-forest",
      "https://www.skysports.com/football/n-forest-vs-spurs/teams/6701572898492963232"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Destiny Udogie",
        "started": true,
        "on": 0,
        "off": 61
      },
      {
        "player": "Pedro Porro",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Conor Gallagher",
        "started": true,
        "on": 0,
        "off": 83
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Rodrigo Bentancur",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Omar Marmoush",
        "started": true,
        "on": 0,
        "off": 84
      },
      {
        "player": "Mathys Tel",
        "started": true,
        "on": 0,
        "off": 74
      },
      {
        "player": "Sávio",
        "started": true,
        "on": 0,
        "off": 61
      },
      {
        "player": "Andy Robertson",
        "started": false,
        "on": 61,
        "off": 90
      },
      {
        "player": "Mohammed Kudus",
        "started": false,
        "on": 61,
        "off": 90
      },
      {
        "player": "Mykhailo Mudryk",
        "started": false,
        "on": 74,
        "off": 90
      },
      {
        "player": "Mateus Fernandes",
        "started": false,
        "on": 83,
        "off": 90
      },
      {
        "player": "Dominic Solanke",
        "started": false,
        "on": 84,
        "off": 90
      }
    ],
    "unused": [
      "Martin Dúbravka",
      "Archie Gray",
      "Marcos Senesi",
      "Lucas Bergvall"
    ],
    "goals": []
  },
  {
    "mw": 4,
    "opponent": "Everton",
    "venue": "H",
    "date": "2026-09-12T17:30:00+01:00",
    "score": {
      "spurs": 0,
      "opponent": 0
    },
    "sourceEventId": "401879277",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401879277",
      "https://www.tottenhamhotspur.com/match/2645234/tottenham-hotspur-everton",
      "https://www.skysports.com/football/video/29977/13585150/tottenham-0-0-everton-premier-league-highlights"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Archie Gray",
        "started": true,
        "on": 0,
        "off": 85
      },
      {
        "player": "Mateus Fernandes",
        "started": true,
        "on": 0,
        "off": 63
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Rodrigo Bentancur",
        "started": true,
        "on": 0,
        "off": 63
      },
      {
        "player": "Dominic Solanke",
        "started": true,
        "on": 0,
        "off": 63
      },
      {
        "player": "Omar Marmoush",
        "started": true,
        "on": 0,
        "off": 77
      },
      {
        "player": "Sávio",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Tosin Adarabioyo",
        "started": false,
        "on": 85,
        "off": 90
      },
      {
        "player": "Mathys Tel",
        "started": false,
        "on": 63,
        "off": 90
      },
      {
        "player": "Lucas Bergvall",
        "started": false,
        "on": 63,
        "off": 90
      },
      {
        "player": "Mohammed Kudus",
        "started": false,
        "on": 63,
        "off": 90
      },
      {
        "player": "James Maddison",
        "started": false,
        "on": 77,
        "off": 90
      }
    ],
    "unused": [
      "Marcos Senesi",
      "Ben Davies",
      "Conor Gallagher",
      "Martin Dúbravka"
    ],
    "goals": []
  },
  {
    "mw": 5,
    "opponent": "Aston Villa",
    "venue": "H",
    "date": "2026-09-19T12:30:00+01:00",
    "score": {
      "spurs": 2,
      "opponent": 3
    },
    "sourceEventId": "401879269",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401879269",
      "https://www.tottenhamhotspur.com/news/1091022/late-goals-not-enough-against-villa"
    ],
    "goals": [
      {
        "team": "opponent",
        "scorer": "Gianluca Manzambi",
        "assist": null,
        "minute": 45,
        "stoppage": 4,
        "period": "H1",
        "order": null,
        "source": "https://www.tottenhamhotspur.com/news/1091022/late-goals-not-enough-against-villa"
      },
      {
        "team": "opponent",
        "scorer": "Nicolas Jackson",
        "assist": null,
        "minute": 67,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.tottenhamhotspur.com/news/1091022/late-goals-not-enough-against-villa"
      },
      {
        "team": "opponent",
        "scorer": "Emiliano Buendía",
        "assist": null,
        "minute": 79,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.tottenhamhotspur.com/news/1091022/late-goals-not-enough-against-villa"
      },
      {
        "team": "spurs",
        "scorer": "Conor Gallagher",
        "assist": "Mohammed Kudus",
        "minute": 86,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.tottenhamhotspur.com/news/1091022/late-goals-not-enough-against-villa"
      },
      {
        "team": "spurs",
        "scorer": "Jan Paul van Hecke",
        "assist": "Andy Robertson",
        "minute": 90,
        "stoppage": 8,
        "period": "H2",
        "order": null,
        "source": "https://www.tottenhamhotspur.com/news/1091022/late-goals-not-enough-against-villa"
      }
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Pedro Porro",
        "started": true,
        "on": 0,
        "off": 19
      },
      {
        "player": "Mateus Fernandes",
        "started": true,
        "on": 0,
        "off": 45
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 84
      },
      {
        "player": "Rodrigo Bentancur",
        "started": true,
        "on": 0,
        "off": 84
      },
      {
        "player": "Dominic Solanke",
        "started": true,
        "on": 0,
        "off": 66
      },
      {
        "player": "Omar Marmoush",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Sávio",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "James Maddison",
        "started": false,
        "on": 66,
        "off": 90
      },
      {
        "player": "Lucas Bergvall",
        "started": false,
        "on": 84,
        "off": 90
      },
      {
        "player": "Mohammed Kudus",
        "started": false,
        "on": 45,
        "off": 90
      },
      {
        "player": "Archie Gray",
        "started": false,
        "on": 19,
        "off": 90
      },
      {
        "player": "Conor Gallagher",
        "started": false,
        "on": 84,
        "off": 90
      }
    ],
    "unused": [
      "Destiny Udogie",
      "Marcos Senesi",
      "Martin Dúbravka",
      "Tosin Adarabioyo"
    ]
  },
  {
    "mw": 6,
    "opponent": "Manchester United",
    "venue": "A",
    "date": "2026-10-10T17:30:00+01:00",
    "score": {
      "spurs": 1,
      "opponent": 1
    },
    "sourceEventId": "401878773",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401878773"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Marcos Senesi",
        "started": true,
        "on": 0,
        "off": 89
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Destiny Udogie",
        "started": true,
        "on": 0,
        "off": 74
      },
      {
        "player": "Archie Gray",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Conor Gallagher",
        "started": true,
        "on": 0,
        "off": 74
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Lucas Bergvall",
        "started": true,
        "on": 0,
        "off": 66
      },
      {
        "player": "Dominic Solanke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Sávio",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Mohammed Kudus",
        "started": true,
        "on": 0,
        "off": 66
      },
      {
        "player": "James Maddison",
        "started": false,
        "on": 74,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": false,
        "on": 74,
        "off": 90
      },
      {
        "player": "Omar Marmoush",
        "started": false,
        "on": 66,
        "off": 90
      },
      {
        "player": "Rodrigo Bentancur",
        "started": false,
        "on": 66,
        "off": 78,
        "dismissed": true
      },
      {
        "player": "Mateus Fernandes",
        "started": false,
        "on": 89,
        "off": 90
      }
    ],
    "unused": [
      "Ben Davies",
      "Tosin Adarabioyo",
      "Martin Dúbravka",
      "Mathys Tel"
    ],
    "goals": [
      {
        "team": "opponent",
        "scorer": "Bryan Mbeumo",
        "assist": "Matheus Cunha",
        "minute": 73,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.tottenhamhotspur.com/news/1092132/manchester-united-1-1-spurs-match-report"
      },
      {
        "team": "spurs",
        "scorer": "Dominic Solanke",
        "assist": "Sandro Tonali",
        "minute": 90,
        "stoppage": 2,
        "period": "H2",
        "order": null,
        "source": "https://www.tottenhamhotspur.com/news/1092132/manchester-united-1-1-spurs-match-report"
      }
    ]
  },
  {
    "mw": 7,
    "opponent": "Coventry City",
    "venue": "H",
    "date": "2026-10-19T20:00:00+01:00",
    "score": {
      "spurs": 3,
      "opponent": 1
    },
    "sourceEventId": "401879257",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401879257"
    ],
    "appearances": [
      {
        "player": "Conor Gallagher",
        "started": false,
        "on": 69,
        "off": 90
      },
      {
        "player": "Mathys Tel",
        "started": false,
        "on": 87,
        "off": 90
      },
      {
        "player": "Dejan Kulusevski",
        "started": false,
        "on": 87,
        "off": 90
      },
      {
        "player": "Ben Davies",
        "started": false,
        "on": 69,
        "off": 90
      },
      {
        "player": "Mateus Fernandes",
        "started": false,
        "on": 71,
        "off": 90
      },
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Tosin Adarabioyo",
        "started": true,
        "on": 0,
        "off": 71
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "James Maddison",
        "started": true,
        "on": 0,
        "off": 69
      },
      {
        "player": "Archie Gray",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 69
      },
      {
        "player": "Mohammed Kudus",
        "started": true,
        "on": 0,
        "off": 87
      },
      {
        "player": "Omar Marmoush",
        "started": true,
        "on": 0,
        "off": 87
      },
      {
        "player": "Dominic Solanke",
        "started": true,
        "on": 0,
        "off": 90
      }
    ],
    "unused": [
      "Martin Dúbravka",
      "Callum Olusesi",
      "Marcos Senesi",
      "Luca Williams-Barnett"
    ],
    "goals": [
      {
        "team": "spurs",
        "scorer": "James Maddison",
        "assist": "Mohammed Kudus",
        "minute": 14,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879257"
      },
      {
        "team": "opponent",
        "scorer": "Jack Rudoni",
        "assist": "Brandon Thomas-Asante",
        "minute": 49,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879257"
      },
      {
        "team": "spurs",
        "scorer": "Omar Marmoush",
        "assist": "Andy Robertson",
        "minute": 58,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879257"
      },
      {
        "team": "spurs",
        "scorer": "Ben Davies",
        "assist": "Dominic Solanke",
        "minute": 90,
        "stoppage": 6,
        "period": "H2",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879257"
      }
    ]
  },
  {
    "mw": 8,
    "opponent": "Chelsea",
    "venue": "A",
    "date": "2026-10-24T15:00:00",
    "score": {
      "spurs": 2,
      "opponent": 0
    },
    "sourceEventId": "401878767",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401878767"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 65
      },
      {
        "player": "Archie Gray",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "James Maddison",
        "started": true,
        "on": 0,
        "off": 51
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Mateus Fernandes",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Omar Marmoush",
        "started": true,
        "on": 0,
        "off": 65
      },
      {
        "player": "Mathys Tel",
        "started": true,
        "on": 0,
        "off": 89
      },
      {
        "player": "Mohammed Kudus",
        "started": true,
        "on": 0,
        "off": 89
      },
      {
        "player": "Dejan Kulusevski",
        "started": false,
        "on": 89,
        "off": 90
      },
      {
        "player": "Conor Gallagher",
        "started": false,
        "on": 51,
        "off": 90
      },
      {
        "player": "Ben Davies",
        "started": false,
        "on": 89,
        "off": 90
      },
      {
        "player": "Pedro Porro",
        "started": false,
        "on": 65,
        "off": 90
      },
      {
        "player": "Dominic Solanke",
        "started": false,
        "on": 65,
        "off": 90
      }
    ],
    "unused": [
      "Callum Olusesi",
      "Martin Dúbravka",
      "Marcos Senesi",
      "Luca Williams-Barnett"
    ]
  },
  {
    "mw": 9,
    "opponent": "Crystal Palace",
    "venue": "H",
    "date": "2026-10-31T15:00:00",
    "score": {
      "spurs": 2,
      "opponent": 0
    },
    "sourceEventId": "401878761",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401878761"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 77
      },
      {
        "player": "Archie Gray",
        "started": true,
        "on": 0,
        "off": 45
      },
      {
        "player": "Omar Marmoush",
        "started": true,
        "on": 0,
        "off": 77
      },
      {
        "player": "Mateus Fernandes",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Dominic Solanke",
        "started": true,
        "on": 0,
        "off": 66
      },
      {
        "player": "Mathys Tel",
        "started": true,
        "on": 0,
        "off": 88
      },
      {
        "player": "Mohammed Kudus",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Pedro Porro",
        "started": false,
        "on": 45,
        "off": 90
      },
      {
        "player": "Dejan Kulusevski",
        "started": false,
        "on": 77,
        "off": 90
      },
      {
        "player": "Luca Williams-Barnett",
        "started": false,
        "on": 88,
        "off": 90
      },
      {
        "player": "Destiny Udogie",
        "started": false,
        "on": 77,
        "off": 90
      },
      {
        "player": "Conor Gallagher",
        "started": false,
        "on": 66,
        "off": 90
      }
    ],
    "unused": [
      "Ben Davies",
      "Martin Dúbravka",
      "Marcos Senesi",
      "James Maddison"
    ],
    "goals": [
      {
        "team": "spurs",
        "scorer": "Archie Gray",
        "assist": "Mohammed Kudus",
        "minute": 25,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401878761"
      },
      {
        "team": "spurs",
        "scorer": "Jan Paul van Hecke",
        "assist": null,
        "minute": 73,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401878761"
      }
    ]
  },
  {
    "mw": 10,
    "opponent": "Leeds United",
    "venue": "A",
    "date": "2026-11-07T12:30:00Z",
    "score": {
      "spurs": 0,
      "opponent": 1
    },
    "sourceEventId": "401878758",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401878758"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Pedro Porro",
        "started": true,
        "on": 0,
        "off": 65
      },
      {
        "player": "Mateus Fernandes",
        "started": true,
        "on": 0,
        "off": 65
      },
      {
        "player": "Archie Gray",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Omar Marmoush",
        "started": true,
        "on": 0,
        "off": 65
      },
      {
        "player": "Mathys Tel",
        "started": true,
        "on": 0,
        "off": 43
      },
      {
        "player": "Mohammed Kudus",
        "started": true,
        "on": 0,
        "off": 83
      },
      {
        "player": "Rodrigo Bentancur",
        "started": false,
        "on": 65,
        "off": 90
      },
      {
        "player": "Luca Williams-Barnett",
        "started": false,
        "on": 83,
        "off": 90
      },
      {
        "player": "Dejan Kulusevski",
        "started": false,
        "on": 65,
        "off": 90
      },
      {
        "player": "Conor Gallagher",
        "started": false,
        "on": 65,
        "off": 90
      },
      {
        "player": "Dominic Solanke",
        "started": false,
        "on": 43,
        "off": 90
      }
    ],
    "unused": [
      "Ben Davies",
      "James Maddison",
      "Luca Gunter",
      "Marcos Senesi"
    ],
    "goals": [
      {
        "team": "opponent",
        "scorer": "Noah Okafor",
        "assist": null,
        "minute": 79,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401878758"
      }
    ]
  },
  {
    "mw": 11,
    "opponent": "Ipswich Town",
    "venue": "H",
    "date": "2026-11-21T15:00:00Z",
    "score": {
      "spurs": 2,
      "opponent": 0
    },
    "sourceEventId": "401878754",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401878754"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Marcos Senesi",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Destiny Udogie",
        "started": true,
        "on": 0,
        "off": 79
      },
      {
        "player": "Pedro Porro",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "James Maddison",
        "started": true,
        "on": 0,
        "off": 64
      },
      {
        "player": "Mateus Fernandes",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Conor Gallagher",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Dominic Solanke",
        "started": true,
        "on": 0,
        "off": 64
      },
      {
        "player": "Luca Williams-Barnett",
        "started": true,
        "on": 0,
        "off": 64
      },
      {
        "player": "Mohammed Kudus",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Lucas Bergvall",
        "started": false,
        "on": 64,
        "off": 90
      },
      {
        "player": "Archie Gray",
        "started": false,
        "on": 90,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": false,
        "on": 79,
        "off": 90
      },
      {
        "player": "Omar Marmoush",
        "started": false,
        "on": 64,
        "off": 90
      },
      {
        "player": "Sávio",
        "started": false,
        "on": 64,
        "off": 90
      }
    ],
    "unused": [
      "Dejan Kulusevski",
      "Micky van de Ven",
      "Rodrigo Bentancur",
      "Martin Dúbravka"
    ],
    "goals": [
      {
        "team": "spurs",
        "scorer": "Luca Williams-Barnett",
        "assist": "Pedro Porro",
        "minute": 15,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401878754"
      },
      {
        "team": "spurs",
        "scorer": "Dominic Solanke",
        "assist": null,
        "minute": 51,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401878754"
      }
    ]
  },
  {
    "mw": 12,
    "opponent": "Sunderland",
    "venue": "A",
    "date": "2026-11-29T14:05:00Z",
    "score": {
      "spurs": 2,
      "opponent": 0
    },
    "sourceEventId": "401879224",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401879224"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Archie Gray",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "James Maddison",
        "started": true,
        "on": 0,
        "off": 71
      },
      {
        "player": "Rodrigo Bentancur",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Dominic Solanke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Omar Marmoush",
        "started": true,
        "on": 0,
        "off": 71
      },
      {
        "player": "Mohammed Kudus",
        "started": true,
        "on": 0,
        "off": 76
      },
      {
        "player": "Dejan Kulusevski",
        "started": false,
        "on": 76,
        "off": 90
      },
      {
        "player": "Conor Gallagher",
        "started": false,
        "on": 71,
        "off": 90
      },
      {
        "player": "Luca Williams-Barnett",
        "started": false,
        "on": 71,
        "off": 90
      },
      {
        "player": "Mateus Fernandes",
        "started": false,
        "on": 90,
        "off": 90
      },
      {
        "player": "Destiny Udogie",
        "started": false,
        "on": 90,
        "off": 90
      }
    ],
    "unused": [
      "Martin Dúbravka",
      "Ben Davies",
      "Pedro Porro",
      "Marcos Senesi"
    ],
    "goals": [
      {
        "team": "spurs",
        "scorer": "James Maddison",
        "assist": "Andy Robertson",
        "minute": 35,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879224"
      },
      {
        "team": "spurs",
        "scorer": "James Maddison",
        "assist": null,
        "minute": 70,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879224"
      }
    ]
  },
  {
    "mw": 13,
    "opponent": "Fulham",
    "venue": "H",
    "date": "2026-12-03T20:00:00Z",
    "score": {
      "spurs": 1,
      "opponent": 1
    },
    "sourceEventId": "401878749",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401878749"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 45
      },
      {
        "player": "Destiny Udogie",
        "started": true,
        "on": 0,
        "off": 73
      },
      {
        "player": "Archie Gray",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Mateus Fernandes",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Conor Gallagher",
        "started": true,
        "on": 0,
        "off": 45
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Omar Marmoush",
        "started": true,
        "on": 0,
        "off": 84
      },
      {
        "player": "Luca Williams-Barnett",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Pedro Porro",
        "started": true,
        "on": 0,
        "off": 45
      },
      {
        "player": "Marcos Senesi",
        "started": false,
        "on": 45,
        "off": 90
      },
      {
        "player": "Dejan Kulusevski",
        "started": false,
        "on": 84,
        "off": 90
      },
      {
        "player": "Mohammed Kudus",
        "started": false,
        "on": 45,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": false,
        "on": 73,
        "off": 90
      },
      {
        "player": "Lucas Bergvall",
        "started": false,
        "on": 45,
        "off": 90
      }
    ],
    "unused": [
      "Martin Dúbravka",
      "Tosin Adarabioyo",
      "Dominic Solanke",
      "Rodrigo Bentancur"
    ],
    "goals": [
      {
        "team": "opponent",
        "scorer": "Rodrigo Muniz",
        "assist": "Antonee Robinson",
        "minute": 21,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401878749"
      },
      {
        "team": "spurs",
        "scorer": "Lucas Bergvall",
        "assist": "Omar Marmoush",
        "minute": 60,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401878749"
      }
    ]
  },
  {
    "mw": 14,
    "opponent": "Arsenal",
    "venue": "H",
    "date": "2026-12-06T16:30:00Z",
    "score": {
      "spurs": 1,
      "opponent": 1
    },
    "sourceEventId": "401879209",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401879209"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Pedro Porro",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "James Maddison",
        "started": true,
        "on": 0,
        "off": 71
      },
      {
        "player": "Rodrigo Bentancur",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Dominic Solanke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Luca Williams-Barnett",
        "started": true,
        "on": 0,
        "off": 89
      },
      {
        "player": "Mohammed Kudus",
        "started": true,
        "on": 0,
        "off": 89
      },
      {
        "player": "Archie Gray",
        "started": false,
        "on": 90,
        "off": 90
      },
      {
        "player": "Omar Marmoush",
        "started": false,
        "on": 89,
        "off": 90
      },
      {
        "player": "Dejan Kulusevski",
        "started": false,
        "on": 89,
        "off": 90
      },
      {
        "player": "Lucas Bergvall",
        "started": false,
        "on": 71,
        "off": 90
      }
    ],
    "unused": [
      "Martin Dúbravka",
      "Tosin Adarabioyo",
      "Conor Gallagher",
      "Mateus Fernandes",
      "Marcos Senesi"
    ],
    "goals": [
      {
        "team": "spurs",
        "scorer": "Mohammed Kudus",
        "assist": "Andy Robertson",
        "minute": 37,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879209"
      },
      {
        "team": "opponent",
        "scorer": "Gabriel Magalhães",
        "assist": "Declan Rice",
        "minute": 74,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879209"
      }
    ]
  },
  {
    "mw": 15,
    "opponent": "Hull City",
    "venue": "A",
    "date": "2026-12-14T20:00:00Z",
    "score": {
      "spurs": 0,
      "opponent": 2
    },
    "sourceEventId": "401879205",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401879205"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Tosin Adarabioyo",
        "started": true,
        "on": 0,
        "off": 45
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 71
      },
      {
        "player": "Pedro Porro",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "James Maddison",
        "started": true,
        "on": 0,
        "off": 80
      },
      {
        "player": "Rodrigo Bentancur",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Archie Gray",
        "started": true,
        "on": 0,
        "off": 80
      },
      {
        "player": "Dominic Solanke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Luca Williams-Barnett",
        "started": true,
        "on": 0,
        "off": 72
      },
      {
        "player": "Mohammed Kudus",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Destiny Udogie",
        "started": false,
        "on": 71,
        "off": 90
      },
      {
        "player": "Mathys Tel",
        "started": false,
        "on": 72,
        "off": 90
      },
      {
        "player": "Dejan Kulusevski",
        "started": false,
        "on": 80,
        "off": 90
      },
      {
        "player": "Omar Marmoush",
        "started": false,
        "on": 80,
        "off": 90
      },
      {
        "player": "Marcos Senesi",
        "started": false,
        "on": 45,
        "off": 90
      }
    ],
    "unused": [
      "Luca Gunter",
      "Lucas Bergvall",
      "Mateus Fernandes",
      "Conor Gallagher"
    ]
  },
  {
    "mw": 16,
    "opponent": "Liverpool",
    "venue": "A",
    "date": "2026-12-19T17:30:00Z",
    "score": {
      "spurs": 1,
      "opponent": 2
    },
    "sourceEventId": "401879200",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401879200"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 71
      },
      {
        "player": "Pedro Porro",
        "started": true,
        "on": 0,
        "off": 89
      },
      {
        "player": "James Maddison",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Mateus Fernandes",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Dominic Solanke",
        "started": true,
        "on": 0,
        "off": 89
      },
      {
        "player": "Mathys Tel",
        "started": true,
        "on": 0,
        "off": 71
      },
      {
        "player": "Mohammed Kudus",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Omar Marmoush",
        "started": false,
        "on": 71,
        "off": 90
      },
      {
        "player": "Dejan Kulusevski",
        "started": false,
        "on": 89,
        "off": 90
      },
      {
        "player": "Lucas Bergvall",
        "started": false,
        "on": 89,
        "off": 90
      },
      {
        "player": "Destiny Udogie",
        "started": false,
        "on": 71,
        "off": 90
      }
    ],
    "unused": [
      "Conor Gallagher",
      "Rodrigo Bentancur",
      "Marcos Senesi",
      "Luca Gunter",
      "Archie Gray"
    ],
    "goals": [
      {
        "team": "opponent",
        "scorer": "Cody Gakpo",
        "assist": "Florian Wirtz",
        "minute": 37,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879200"
      },
      {
        "team": "spurs",
        "scorer": "James Maddison",
        "assist": "Mohammed Kudus",
        "minute": 55,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879200"
      },
      {
        "team": "opponent",
        "scorer": "Cody Gakpo",
        "assist": "Bradley Barcola",
        "minute": 83,
        "stoppage": null,
        "period": "H2",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879200"
      }
    ]
  },
  {
    "mw": 17,
    "opponent": "AFC Bournemouth",
    "venue": "H",
    "date": "2026-12-26T15:00:00",
    "score": {
      "spurs": 1,
      "opponent": 0
    },
    "sourceEventId": "401878731",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401878731"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Destiny Udogie",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Pedro Porro",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "James Maddison",
        "started": true,
        "on": 0,
        "off": 74
      },
      {
        "player": "Mateus Fernandes",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Sandro Tonali",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Dominic Solanke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Luca Williams-Barnett",
        "started": true,
        "on": 0,
        "off": 74
      },
      {
        "player": "Mohammed Kudus",
        "started": true,
        "on": 0,
        "off": 81
      },
      {
        "player": "Conor Gallagher",
        "started": false,
        "on": 90,
        "off": 90
      },
      {
        "player": "Archie Gray",
        "started": false,
        "on": 90,
        "off": 90
      },
      {
        "player": "Lucas Bergvall",
        "started": false,
        "on": 74,
        "off": 90
      },
      {
        "player": "Mathys Tel",
        "started": false,
        "on": 74,
        "off": 90
      },
      {
        "player": "Dejan Kulusevski",
        "started": false,
        "on": 81,
        "off": 90
      }
    ],
    "unused": [
      "Andy Robertson",
      "Marcos Senesi",
      "Rodrigo Bentancur",
      "Jacob Knightbridge"
    ],
    "goals": [
      {
        "team": "spurs",
        "scorer": "James Maddison",
        "assist": null,
        "minute": 12,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401878731"
      }
    ]
  },
  {
    "mw": 18,
    "opponent": "Brighton & Hove Albion",
    "venue": "H",
    "date": "2026-12-29T19:30:00Z",
    "score": {
      "spurs": 1,
      "opponent": 1
    },
    "sourceEventId": "401879186",
    "sources": [
      "https://www.espn.com/soccer/match/_/gameId/401879186"
    ],
    "appearances": [
      {
        "player": "Antonín Kinsky",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Micky van de Ven",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Jan Paul van Hecke",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Andy Robertson",
        "started": true,
        "on": 0,
        "off": 79
      },
      {
        "player": "Archie Gray",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Lucas Bergvall",
        "started": true,
        "on": 0,
        "off": 73
      },
      {
        "player": "Mateus Fernandes",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Conor Gallagher",
        "started": true,
        "on": 0,
        "off": 45
      },
      {
        "player": "Omar Marmoush",
        "started": true,
        "on": 0,
        "off": 72
      },
      {
        "player": "Mathys Tel",
        "started": true,
        "on": 0,
        "off": 73
      },
      {
        "player": "Pedro Porro",
        "started": true,
        "on": 0,
        "off": 90
      },
      {
        "player": "Luca Williams-Barnett",
        "started": false,
        "on": 73,
        "off": 90
      },
      {
        "player": "Marcos Senesi",
        "started": false,
        "on": 79,
        "off": 90
      },
      {
        "player": "Dominic Solanke",
        "started": false,
        "on": 72,
        "off": 90
      },
      {
        "player": "Rodrigo Bentancur",
        "started": false,
        "on": 45,
        "off": 90
      },
      {
        "player": "James Maddison",
        "started": false,
        "on": 73,
        "off": 90
      }
    ],
    "unused": [
      "Destiny Udogie",
      "Luca Gunter",
      "Ben Davies",
      "Dejan Kulusevski"
    ],
    "goals": [
      {
        "team": "spurs",
        "scorer": "Omar Marmoush",
        "assist": "Mathys Tel",
        "minute": 4,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879186"
      },
      {
        "team": "opponent",
        "scorer": "Charalambos Kostoulas",
        "assist": "Pascal Gross",
        "minute": 33,
        "stoppage": null,
        "period": "H1",
        "order": null,
        "source": "https://www.espn.com/soccer/match/_/gameId/401879186"
      }
    ]
  }
];

export function outcomeFor(match){
  if(match.score.spurs>match.score.opponent) return "W";
  if(match.score.spurs<match.score.opponent) return "L";
  return "D";
}

export function getLeagueSummary(matches=LEAGUE_MATCHES){
  return matches.reduce((total,match)=>{
    total.played+=1;
    const outcome=outcomeFor(match);
    total[outcome.toLowerCase()]+=1;
    total.points+=outcome==="W"?3:outcome==="D"?1:0;
    return total;
  },{played:0,w:0,d:0,l:0,points:0});
}

export function getPlayerUsage(matches=LEAGUE_MATCHES){
  const players=new Map();
  matches.forEach(match=>{
    const outcome=outcomeFor(match).toLowerCase();
    match.appearances.forEach(appearance=>{
      const row=players.get(appearance.player)||{player:appearance.player,apps:0,starts:0,subApps:0,minutes:0,w:0,d:0,l:0};
      row.apps+=1;
      row.starts+=appearance.started?1:0;
      row.subApps+=appearance.started?0:1;
      row.minutes+=appearance.off-appearance.on;
      row[outcome]+=1;
      players.set(appearance.player,row);
    });
  });
  return [...players.values()];
}

export function withLeagueResults(fixtures,matches=LEAGUE_MATCHES){
  const byMatchweek=new Map(matches.map(match=>[match.mw,match]));
  return fixtures.map(fixture=>{
    const played=byMatchweek.get(fixture.mw);
    return {...fixture,score:played?`${played.score.spurs}-${played.score.opponent}`:null,status:played?"completed":(fixture.status||"scheduled")};
  });
}
