// 2026/27 Premier League. The complete table is refreshed from structured
// standings data as results arrive across each multi-day matchweek.
export const STANDINGS = [
  {pos:1,team:"Arsenal",w:11,d:5,l:1,gf:29,ga:15,gd:14,pts:38},
  {pos:2,team:"Manchester City",w:10,d:5,l:3,gf:34,ga:22,gd:12,pts:35},
  {pos:3,team:"Brighton & Hove Albion",w:10,d:4,l:4,gf:37,ga:12,gd:25,pts:34},
  {pos:4,team:"Leeds United",w:8,d:6,l:4,gf:27,ga:14,gd:13,pts:30},
  {pos:5,team:"Liverpool",w:8,d:6,l:3,gf:24,ga:17,gd:7,pts:30},
  {pos:6,team:"Aston Villa",w:7,d:7,l:3,gf:31,ga:23,gd:8,pts:28},
  {pos:7,team:"Brentford",w:6,d:8,l:3,gf:29,ga:17,gd:12,pts:26},
  {pos:8,team:"Chelsea",w:8,d:2,l:7,gf:33,ga:30,gd:3,pts:26},
  {pos:9,team:"Newcastle United",w:7,d:4,l:6,gf:26,ga:23,gd:3,pts:25},
  {pos:10,team:"Hull City",w:6,d:7,l:5,gf:23,ga:22,gd:1,pts:25},
  {pos:11,team:"Tottenham Hotspur",w:6,d:6,l:6,gf:19,ga:18,gd:1,pts:24,isSpurs:true},
  {pos:12,team:"AFC Bournemouth",w:6,d:5,l:6,gf:22,ga:23,gd:-1,pts:23},
  {pos:13,team:"Everton",w:4,d:7,l:7,gf:18,ga:25,gd:-7,pts:19},
  {pos:14,team:"Nottingham Forest",w:4,d:6,l:7,gf:17,ga:23,gd:-6,pts:18},
  {pos:15,team:"Sunderland",w:4,d:5,l:8,gf:16,ga:25,gd:-9,pts:17},
  {pos:16,team:"Coventry City",w:5,d:1,l:11,gf:18,ga:37,gd:-19,pts:16},
  {pos:17,team:"Manchester United",w:3,d:5,l:9,gf:23,ga:35,gd:-12,pts:14},
  {pos:18,team:"Fulham",w:2,d:7,l:8,gf:15,ga:27,gd:-12,pts:13},
  {pos:19,team:"Crystal Palace",w:3,d:4,l:10,gf:23,ga:39,gd:-16,pts:13},
  {pos:20,team:"Ipswich Town",w:3,d:4,l:10,gf:18,ga:35,gd:-17,pts:13},
];

// Latest first. Premier League results only — this sits directly under the
// PL table, so it must stay league-only. Cup fixtures (e.g. the 15 Sep
// Carabao Cup match at Liverpool) belong on the Fixtures panel, not here; a
// cup result was shown here in error previously — fixed 2026-09-21, see
// project docs. Scorers are source-backed in seasonStats.js.
export const LAST5 = [
  {date:"29 Dec",home:"TOT",away:"BHA",score:"1-1",r:"D",scorer:"Marmoush 4"},
  {date:"26 Dec",home:"TOT",away:"BOU",score:"1-0",r:"W",scorer:"Maddison 12"},
  {date:"19 Dec",home:"LIV",away:"TOT",score:"2-1",r:"L",scorer:"Maddison 55"},
  {date:"14 Dec",home:"HUL",away:"TOT",score:"2-0",r:"L",scorer:""},
  {date:"6 Dec",home:"TOT",away:"ARS",score:"1-1",r:"D",scorer:"Kudus 37"},
];

// Competitive 2026/27 totals. The Spurs match reconciliation updates these.
export const SCORERS = [
  {name:"James Maddison",g:5,a:0,apps:10},
  {name:"Dominic Solanke",g:3,a:1,apps:15},
  {name:"Omar Marmoush",g:2,a:1,apps:13},
  {name:"Ben Davies",g:2,a:0,apps:2},
  {name:"Jan Paul van Hecke",g:2,a:0,apps:15},
  {name:"Mohammed Kudus",g:1,a:4,apps:13},
  {name:"Archie Gray",g:1,a:1,apps:14},
  {name:"Mikey Moore",g:1,a:1,apps:3},
  {name:"Sávio",g:1,a:1,apps:5},
  {name:"Conor Gallagher",g:1,a:0,apps:11},
  {name:"Kevin Danso",g:1,a:0,apps:1},
  {name:"Luca Williams-Barnett",g:1,a:0,apps:0},
  {name:"Lucas Bergvall",g:1,a:0,apps:10},
  {name:"Andy Robertson",g:0,a:4,apps:14},
  {name:"Mateus Fernandes",g:0,a:2,apps:15},
  {name:"Mathys Tel",g:0,a:1,apps:12},
  {name:"Pedro Porro",g:0,a:1,apps:11},
  {name:"Rodrigo Bentancur",g:0,a:1,apps:10},
  {name:"Sandro Tonali",g:0,a:1,apps:12},
];

// Goals, then assists, then source order. The final index comparison makes
// ties deterministic without changing the editorial order of equal records.
export function rankScorers(players=SCORERS){
  return players.map((player,index)=>({player,index}))
    .sort((a,b)=>(b.player.g-a.player.g)||(b.player.a-a.player.a)||(a.index-b.index))
    .map(({player})=>player);
}
