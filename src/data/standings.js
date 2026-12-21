// 2026/27 Premier League. The complete table is refreshed from structured
// standings data as results arrive across each multi-day matchweek.
export const STANDINGS = [
  {pos:1,team:"Arsenal",w:11,d:4,l:1,gf:28,ga:14,gd:14,pts:37},
  {pos:2,team:"Manchester City",w:9,d:4,l:3,gf:32,ga:21,gd:11,pts:31},
  {pos:3,team:"Brighton & Hove Albion",w:9,d:3,l:4,gf:32,ga:11,gd:21,pts:30},
  {pos:4,team:"Liverpool",w:8,d:5,l:3,gf:23,ga:16,gd:7,pts:29},
  {pos:5,team:"Leeds United",w:7,d:6,l:3,gf:22,ga:12,gd:10,pts:27},
  {pos:6,team:"Brentford",w:6,d:7,l:3,gf:29,ga:17,gd:12,pts:25},
  {pos:7,team:"Aston Villa",w:6,d:7,l:3,gf:29,ga:23,gd:6,pts:25},
  {pos:8,team:"Newcastle United",w:7,d:4,l:5,gf:25,ga:21,gd:4,pts:25},
  {pos:9,team:"Hull City",w:6,d:6,l:4,gf:22,ga:16,gd:6,pts:24},
  {pos:10,team:"Chelsea",w:7,d:2,l:7,gf:30,ga:29,gd:1,pts:23},
  {pos:11,team:"AFC Bournemouth",w:6,d:5,l:5,gf:22,ga:22,gd:0,pts:23},
  {pos:12,team:"Tottenham Hotspur",w:5,d:5,l:6,gf:17,ga:17,gd:0,pts:20,isSpurs:true},
  {pos:13,team:"Nottingham Forest",w:4,d:6,l:6,gf:17,ga:21,gd:-4,pts:18},
  {pos:14,team:"Everton",w:4,d:6,l:6,gf:18,ga:23,gd:-5,pts:18},
  {pos:15,team:"Coventry City",w:5,d:1,l:10,gf:17,ga:34,gd:-17,pts:16},
  {pos:16,team:"Sunderland",w:3,d:5,l:8,gf:14,ga:25,gd:-11,pts:14},
  {pos:17,team:"Fulham",w:2,d:7,l:7,gf:15,ga:23,gd:-8,pts:13},
  {pos:18,team:"Crystal Palace",w:3,d:3,l:10,gf:22,ga:38,gd:-16,pts:12},
  {pos:19,team:"Ipswich Town",w:3,d:3,l:10,gf:18,ga:35,gd:-17,pts:12},
  {pos:20,team:"Manchester United",w:2,d:5,l:9,gf:21,ga:35,gd:-14,pts:11},
];

// Latest first. Premier League results only — this sits directly under the
// PL table, so it must stay league-only. Cup fixtures (e.g. the 15 Sep
// Carabao Cup match at Liverpool) belong on the Fixtures panel, not here; a
// cup result was shown here in error previously — fixed 2026-09-21, see
// project docs. Scorers are source-backed in seasonStats.js.
export const LAST5 = [
  {date:"19 Dec",home:"LIV",away:"TOT",score:"2-1",r:"L",scorer:"Maddison 55"},
  {date:"14 Dec",home:"HUL",away:"TOT",score:"2-0",r:"L",scorer:""},
  {date:"6 Dec",home:"TOT",away:"ARS",score:"1-1",r:"D",scorer:"Kudus 37"},
  {date:"3 Dec",home:"TOT",away:"FUL",score:"1-1",r:"D",scorer:"Bergvall 60"},
  {date:"29 Nov",home:"SUN",away:"TOT",score:"0-2",r:"W",scorer:"Maddison 35; Maddison 70"},
];

// Competitive 2026/27 totals. The Spurs match reconciliation updates these.
export const SCORERS = [
  {name:"James Maddison",g:4,a:0,apps:8},
  {name:"Dominic Solanke",g:3,a:1,apps:13},
  {name:"Ben Davies",g:2,a:0,apps:2},
  {name:"Jan Paul van Hecke",g:2,a:0,apps:13},
  {name:"Mohammed Kudus",g:1,a:4,apps:12},
  {name:"Archie Gray",g:1,a:1,apps:12},
  {name:"Mikey Moore",g:1,a:1,apps:3},
  {name:"Omar Marmoush",g:1,a:1,apps:12},
  {name:"Sávio",g:1,a:1,apps:5},
  {name:"Conor Gallagher",g:1,a:0,apps:9},
  {name:"Kevin Danso",g:1,a:0,apps:1},
  {name:"Luca Williams-Barnett",g:1,a:0,apps:0},
  {name:"Lucas Bergvall",g:1,a:0,apps:8},
  {name:"Andy Robertson",g:0,a:4,apps:13},
  {name:"Mateus Fernandes",g:0,a:2,apps:13},
  {name:"Pedro Porro",g:0,a:1,apps:9},
  {name:"Rodrigo Bentancur",g:0,a:1,apps:9},
  {name:"Sandro Tonali",g:0,a:1,apps:11},
];

// Goals, then assists, then source order. The final index comparison makes
// ties deterministic without changing the editorial order of equal records.
export function rankScorers(players=SCORERS){
  return players.map((player,index)=>({player,index}))
    .sort((a,b)=>(b.player.g-a.player.g)||(b.player.a-a.player.a)||(a.index-b.index))
    .map(({player})=>player);
}
