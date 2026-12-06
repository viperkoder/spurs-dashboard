// 2026/27 Premier League. The complete table is refreshed from structured
// standings data as results arrive across each multi-day matchweek.
export const STANDINGS = [
  {pos:1,team:"Arsenal",w:9,d:3,l:1,gf:20,ga:10,gd:10,pts:30},
  {pos:2,team:"Manchester City",w:8,d:3,l:3,gf:27,ga:17,gd:10,pts:27},
  {pos:3,team:"Liverpool",w:7,d:4,l:3,gf:21,ga:15,gd:6,pts:25},
  {pos:4,team:"Brighton & Hove Albion",w:7,d:3,l:4,gf:26,ga:10,gd:16,pts:24},
  {pos:5,team:"Leeds United",w:6,d:5,l:3,gf:19,ga:12,gd:7,pts:23},
  {pos:6,team:"Brentford",w:5,d:7,l:2,gf:26,ga:13,gd:13,pts:22},
  {pos:7,team:"Chelsea",w:7,d:1,l:6,gf:27,ga:24,gd:3,pts:22},
  {pos:8,team:"AFC Bournemouth",w:6,d:4,l:4,gf:20,ga:17,gd:3,pts:22},
  {pos:9,team:"Hull City",w:5,d:6,l:3,gf:19,ga:14,gd:5,pts:21},
  {pos:10,team:"Tottenham Hotspur",w:5,d:4,l:4,gf:15,ga:12,gd:3,pts:19,isSpurs:true},
  {pos:11,team:"Newcastle United",w:5,d:4,l:4,gf:18,ga:19,gd:-1,pts:19},
  {pos:12,team:"Aston Villa",w:4,d:7,l:3,gf:21,ga:23,gd:-2,pts:19},
  {pos:13,team:"Everton",w:4,d:5,l:4,gf:14,ga:17,gd:-3,pts:17},
  {pos:14,team:"Coventry City",w:5,d:0,l:9,gf:16,ga:27,gd:-11,pts:15},
  {pos:15,team:"Nottingham Forest",w:3,d:5,l:6,gf:13,ga:18,gd:-5,pts:14},
  {pos:16,team:"Fulham",w:2,d:6,l:5,gf:13,ga:16,gd:-3,pts:12},
  {pos:17,team:"Ipswich Town",w:3,d:3,l:8,gf:18,ga:28,gd:-10,pts:12},
  {pos:18,team:"Manchester United",w:2,d:5,l:7,gf:18,ga:30,gd:-12,pts:11},
  {pos:19,team:"Sunderland",w:2,d:3,l:8,gf:9,ga:21,gd:-12,pts:9},
  {pos:20,team:"Crystal Palace",w:2,d:2,l:10,gf:18,ga:35,gd:-17,pts:8},
];

// Latest first. Premier League results only — this sits directly under the
// PL table, so it must stay league-only. Cup fixtures (e.g. the 15 Sep
// Carabao Cup match at Liverpool) belong on the Fixtures panel, not here; a
// cup result was shown here in error previously — fixed 2026-09-21, see
// project docs. Scorers are source-backed in seasonStats.js.
export const LAST5 = [
  {date:"3 Dec",home:"TOT",away:"FUL",score:"1-1",r:"D",scorer:"Bergvall 60"},
  {date:"29 Nov",home:"SUN",away:"TOT",score:"0-2",r:"W",scorer:"Maddison 35; Maddison 70"},
  {date:"21 Nov",home:"TOT",away:"IPS",score:"2-0",r:"W",scorer:"Williams-Barnett 15; Solanke 51"},
  {date:"7 Nov",home:"LEE",away:"TOT",score:"1-0",r:"L",scorer:""},
  {date:"31 Oct",home:"TOT",away:"CRY",score:"2-0",r:"W",scorer:"Gray 25; van Hecke 73"},
];

// Competitive 2026/27 totals. The Spurs match reconciliation updates these.
export const SCORERS = [
  {name:"Dominic Solanke",g:3,a:1,apps:11},
  {name:"James Maddison",g:3,a:0,apps:6},
  {name:"Ben Davies",g:2,a:0,apps:2},
  {name:"Jan Paul van Hecke",g:2,a:0,apps:11},
  {name:"Archie Gray",g:1,a:1,apps:11},
  {name:"Mikey Moore",g:1,a:1,apps:3},
  {name:"Omar Marmoush",g:1,a:1,apps:10},
  {name:"Sávio",g:1,a:1,apps:5},
  {name:"Conor Gallagher",g:1,a:0,apps:9},
  {name:"Kevin Danso",g:1,a:0,apps:1},
  {name:"Luca Williams-Barnett",g:1,a:0,apps:0},
  {name:"Lucas Bergvall",g:1,a:0,apps:6},
  {name:"Andy Robertson",g:0,a:3,apps:11},
  {name:"Mohammed Kudus",g:0,a:3,apps:10},
  {name:"Mateus Fernandes",g:0,a:2,apps:12},
  {name:"Pedro Porro",g:0,a:1,apps:7},
  {name:"Rodrigo Bentancur",g:0,a:1,apps:8},
  {name:"Sandro Tonali",g:0,a:1,apps:9},
];

// Goals, then assists, then source order. The final index comparison makes
// ties deterministic without changing the editorial order of equal records.
export function rankScorers(players=SCORERS){
  return players.map((player,index)=>({player,index}))
    .sort((a,b)=>(b.player.g-a.player.g)||(b.player.a-a.player.a)||(a.index-b.index))
    .map(({player})=>player);
}
