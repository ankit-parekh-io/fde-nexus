// Deterministic original vector art. Run from any directory with Node.
import { writeFileSync } from 'node:fs';
import { comicArt, funCast } from '../src/data/fun-facts-cast.js';
const panelColors = {
  "FDE Buddy": "#ded3f9",
  "Steve": "#f4d7b2",
  "Client": "#c8e1f4",
  "Security Officer": "#c4e5d4"
};
const artProps = {
  "laptop": "<rect x=\"12\" y=\"8\" width=\"74\" height=\"50\" rx=\"5\" fill=\"#f9fbff\"/><path d=\"M3 61h92l-9 10H12Z\" fill=\"#7196b6\"/><path d=\"m35 25-8 8 8 8m27-16 8 8-8 8M45 44l8-22\" fill=\"none\"/>",
  "wall": "<rect x=\"6\" y=\"14\" width=\"88\" height=\"56\" rx=\"3\" fill=\"#e99f85\"/><path d=\"M6 33H94M6 51H94M27 14V33M68 14V33M48 33V51M25 51V70M70 51V70\" fill=\"none\"/><path d=\"M42 7 58 77\" stroke=\"#fff5e8\" stroke-width=\"6\"/>",
  "clock": "<circle cx=\"50\" cy=\"39\" r=\"30\" fill=\"#fff9e9\"/><path d=\"M50 19V39L67 48M41 3H59M50 3V9\" fill=\"none\"/>",
  "links": "<path d=\"M20 18 50 40 81 18M50 40V66M20 18V66H50L81 66V18\" fill=\"none\"/><g fill=\"#fff5d7\"><rect x=\"5\" y=\"5\" width=\"30\" height=\"25\" rx=\"5\"/><rect x=\"65\" y=\"5\" width=\"30\" height=\"25\" rx=\"5\"/><rect x=\"35\" y=\"28\" width=\"30\" height=\"25\" rx=\"5\"/><rect x=\"5\" y=\"54\" width=\"30\" height=\"24\" rx=\"5\"/><rect x=\"65\" y=\"54\" width=\"30\" height=\"24\" rx=\"5\"/></g>",
  "detective": "<circle cx=\"36\" cy=\"29\" r=\"23\" fill=\"#bfcdf7\"/><path d=\"m54 47 27 27-8 8-27-27\" fill=\"#e1b667\"/><path d=\"M22 30q14-20 28 0-14 20-28 0Z\" fill=\"#fff\"/><circle cx=\"36\" cy=\"30\" r=\"5\" fill=\"#292638\"/>",
  "coffee": "<path d=\"M16 23H69V56Q69 72 43 72Q16 72 16 56Z\" fill=\"#fff6dd\"/><path d=\"M69 30H79Q97 30 84 48H69M29 15Q19 7 31 1M47 15Q37 7 49 1\" fill=\"none\"/><path d=\"M9 75H83\"/>",
  "robot": "<rect x=\"19\" y=\"21\" width=\"62\" height=\"48\" rx=\"12\" fill=\"#f4fff6\"/><path d=\"M50 21V7M40 7H60M19 36H8V53H19M81 36H92V53H81\"/><circle cx=\"36\" cy=\"39\" r=\"5\" fill=\"#292638\"/><circle cx=\"64\" cy=\"39\" r=\"5\" fill=\"#292638\"/><path d=\"M39 56H61\" fill=\"none\"/>",
  "files": "<rect x=\"13\" y=\"17\" width=\"70\" height=\"58\" rx=\"5\" fill=\"#e7bb77\"/><path d=\"M20 17V8H58L68 17M10 29H86M27 40H70M27 52H62M27 63H55\" fill=\"none\"/>",
  "ticket": "<path d=\"M10 17H90V31Q75 40 90 49V64H10V49Q25 40 10 31Z\" fill=\"#fff4d6\"/><path d=\"M65 20V61M25 31H52M25 43H52M25 54H42\" fill=\"none\"/>",
  "books": "<rect x=\"10\" y=\"11\" width=\"23\" height=\"62\" rx=\"3\" fill=\"#9fc9e8\"/><rect x=\"36\" y=\"17\" width=\"23\" height=\"56\" rx=\"3\" fill=\"#f5cc78\"/><path d=\"m64 17 17-4 14 57-18 4Z\" fill=\"#bfa9ed\"/><path d=\"M16 24H27M42 30H53M11 61H32M37 62H58\" fill=\"none\"/>",
  "clipboard": "<rect x=\"18\" y=\"10\" width=\"64\" height=\"65\" rx=\"5\" fill=\"#fff9e9\"/><rect x=\"35\" y=\"4\" width=\"30\" height=\"15\" rx=\"5\" fill=\"#9eb9dc\"/><path d=\"m27 33 5 5 8-10M45 33H71M27 48l5 5 8-10M45 48H71M27 64H71\" fill=\"none\"/>",
  "field": "<rect x=\"7\" y=\"16\" width=\"86\" height=\"49\" rx=\"6\" fill=\"#fff9eb\"/><path d=\"M19 30H65M19 49H53M73 36V57M63 46H83\" fill=\"none\"/><circle cx=\"73\" cy=\"46\" r=\"14\" fill=\"none\" stroke=\"#ca615b\"/>",
  "soup": "<path d=\"M8 39H92Q86 69 50 69Q14 69 8 39Z\" fill=\"#f8ba82\"/><ellipse cx=\"50\" cy=\"39\" rx=\"42\" ry=\"10\" fill=\"#f4d064\"/><path d=\"M31 28Q21 18 35 8M50 28Q40 18 54 8M68 28Q58 18 72 8M25 76H75\" fill=\"none\"/>",
  "key": "<circle cx=\"27\" cy=\"25\" r=\"18\" fill=\"#f8d475\"/><circle cx=\"27\" cy=\"25\" r=\"7\" fill=\"#fdf8ee\"/><path d=\"m40 39 42 34 9-11-10-8-6 7-7-6 5-7-24-20\" fill=\"#f8d475\"/>",
  "lock": "<rect x=\"21\" y=\"32\" width=\"58\" height=\"43\" rx=\"8\" fill=\"#edce81\"/><path d=\"M31 32V23Q31 4 50 4Q69 4 69 23V32\" fill=\"none\"/><circle cx=\"50\" cy=\"50\" r=\"6\" fill=\"#292638\"/><path d=\"M50 55V65\"/>",
  "rocket": "<path d=\"M50 5Q72 26 66 53L50 66 34 53Q28 26 50 5Z\" fill=\"#fff4e4\"/><circle cx=\"50\" cy=\"33\" r=\"9\" fill=\"#9fcbe7\"/><path d=\"M35 46 20 63 35 63M65 46 80 63H65M43 67 50 79 57 67\" fill=\"#e88967\"/>",
  "alert": "<path d=\"M50 6 96 74H4Z\" fill=\"#f6c36f\"/><path d=\"M50 28V48M50 60V61\" stroke-width=\"6\"/>",
  "car": "<path d=\"M8 51 16 36H28L42 18H64L76 36H89L95 51V63H8Z\" fill=\"#e58b7f\"/><path d=\"M42 24 35 37H70L61 24Z\" fill=\"#b6dbed\"/><circle cx=\"28\" cy=\"63\" r=\"12\" fill=\"#292638\"/><circle cx=\"75\" cy=\"63\" r=\"12\" fill=\"#292638\"/>",
  "signal": "<rect x=\"33\" y=\"4\" width=\"34\" height=\"66\" rx=\"8\" fill=\"#39454c\"/><circle cx=\"50\" cy=\"17\" r=\"8\" fill=\"#ef8a81\"/><circle cx=\"50\" cy=\"37\" r=\"8\" fill=\"#f1ce71\"/><circle cx=\"50\" cy=\"57\" r=\"8\" fill=\"#97d0aa\"/><path d=\"M50 70V80\"/>",
  "compass": "<circle cx=\"50\" cy=\"40\" r=\"34\" fill=\"#fff7dd\"/><path d=\"m62 20-5 28-19 12 5-28Z\" fill=\"#df826f\"/><circle cx=\"50\" cy=\"40\" r=\"4\" fill=\"#292638\"/>",
  "stop": "<path d=\"M29 5H71L94 27V53L71 76H29L6 53V27Z\" fill=\"#e8827f\"/><path d=\"M50 20V43M50 57V58\" stroke=\"#fff8ec\" stroke-width=\"7\"/>",
  "calendar": "<rect x=\"12\" y=\"12\" width=\"76\" height=\"62\" rx=\"5\" fill=\"#fff8e8\"/><path d=\"M12 30H88M32 5V20M68 5V20M25 42H75M25 54H75M25 65H75M42 35V70M60 35V70\" fill=\"none\"/>",
  "robots": "<g fill=\"#f4fff6\"><rect x=\"5\" y=\"8\" width=\"40\" height=\"31\" rx=\"6\"/><rect x=\"55\" y=\"8\" width=\"40\" height=\"31\" rx=\"6\"/><rect x=\"30\" y=\"48\" width=\"40\" height=\"31\" rx=\"6\"/></g><path d=\"M15 22H21M29 22H35M65 22H71M79 22H85M40 62H46M54 62H60M25 39V48H75V39M50 48V39\" fill=\"none\"/>",
  "hotel": "<rect x=\"17\" y=\"7\" width=\"66\" height=\"69\" rx=\"4\" fill=\"#f3cf9f\"/><path d=\"M29 19H42V32H29ZM58 19H71V32H58ZM29 42H42V55H29ZM58 42H71V55H58ZM43 61H57V76\" fill=\"#d1e3ee\"/>",
  "sheet": "<rect x=\"7\" y=\"6\" width=\"86\" height=\"70\" rx=\"5\" fill=\"#f5fff7\"/><rect x=\"7\" y=\"6\" width=\"86\" height=\"16\" rx=\"3\" fill=\"#79b794\"/><path d=\"M7 36H93M7 50H93M7 64H93M29 22V76M51 22V76M73 22V76\" fill=\"none\"/>",
  "bulb": "<path d=\"M28 37Q12 8 50 7Q88 8 72 37L60 54H40Z\" fill=\"#ffda78\"/><path d=\"M40 54H60V65H40ZM45 70H55M50 0V-6M15 10 6 2M85 10 94 2\" fill=\"none\"/>",
  "menu": "<rect x=\"18\" y=\"5\" width=\"64\" height=\"73\" rx=\"5\" fill=\"#fff6d8\"/><path d=\"M29 20H71M29 31H61M29 47H71M29 58H62M29 69H53\" fill=\"none\"/><circle cx=\"69\" cy=\"31\" r=\"4\" fill=\"#e19a71\"/>",
  "pizza": "<path d=\"M50 7 94 70Q50 90 6 70Z\" fill=\"#f7c65f\"/><path d=\"M6 70Q50 90 94 70\" stroke=\"#bc7a44\" stroke-width=\"10\" fill=\"none\"/><g fill=\"#ce655a\"><circle cx=\"50\" cy=\"33\" r=\"6\"/><circle cx=\"34\" cy=\"58\" r=\"6\"/><circle cx=\"66\" cy=\"57\" r=\"6\"/></g>",
  "elevator": "<rect x=\"10\" y=\"5\" width=\"64\" height=\"74\" rx=\"4\" fill=\"#b9d6e4\"/><path d=\"M42 5V79\" fill=\"none\"/><rect x=\"80\" y=\"24\" width=\"15\" height=\"37\" rx=\"3\" fill=\"#fff7dc\"/><path d=\"m83 37 4-5 5 5m-9 12 4 5 5-5\" fill=\"none\"/>",
  "repeat": "<path d=\"M16 35Q21 11 50 11Q72 11 83 30L94 19V46H67L77 36M84 51Q77 74 50 74Q26 74 17 55L6 66V39H33L23 49\" fill=\"none\" stroke-width=\"5\"/><circle cx=\"50\" cy=\"43\" r=\"10\" fill=\"#c4e5d4\"/><path d=\"m44 43 4 4 8-9\" fill=\"none\"/>",
  "fridge": "<rect x=\"23\" y=\"4\" width=\"54\" height=\"75\" rx=\"7\" fill=\"#d2e7f2\"/><path d=\"M23 30H77M35 14V23M35 41V57\" fill=\"none\"/><rect x=\"56\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#fff4d6\"/>",
  "milk": "<path d=\"M29 24 39 6H65L74 24V77H29Z\" fill=\"#fffaf0\"/><path d=\"M29 24H74M39 6V24M65 6V24\" fill=\"none\"/><rect x=\"35\" y=\"39\" width=\"33\" height=\"23\" rx=\"4\" fill=\"#acd5e7\"/><path d=\"M41 50H62M45 55H58\" fill=\"none\"/>",
  "chart": "<rect x=\"5\" y=\"9\" width=\"90\" height=\"65\" rx=\"5\" fill=\"#fff8e9\"/><path d=\"M16 20V63H83M19 51 35 44 47 48 60 23 81 35\" fill=\"none\"/><circle cx=\"60\" cy=\"23\" r=\"5\" fill=\"#e78c80\"/>",
  "catalog": "<rect x=\"10\" y=\"10\" width=\"79\" height=\"59\" rx=\"5\" fill=\"#fff8df\"/><path d=\"M20 21V48M26 21V48M34 21V48M39 21V48M47 21V48M57 21V48M64 21V48M72 21V48M80 21V48M25 59H73\" fill=\"none\"/><circle cx=\"77\" cy=\"60\" r=\"14\" fill=\"#b9d9ef\"/><path d=\"m87 70 11 10\" fill=\"none\"/>"
};
function xml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));}

function person(c,x,y,scale=1){
 const hair=c.style==="steve"?`<path d="M-28-14Q-31-44 0-43Q30-42 28-14L18-24 8-15-4-26-18-14Z" fill="${c.hair}"/>`:c.style==="security"?`<path d="M-29-13Q-32-44-5-45Q29-45 30-15L19-17 13-29-13-24-23-12Z" fill="${c.hair}"/>`:`<path d="M-29-13Q-32-43-1-43Q27-42 29-12L18-24-2-18-15-26-23-12Z" fill="${c.hair}"/>`;
 const glasses=c.style==="buddy"||c.style==="security"?'<g fill="#fff8ee" fill-opacity=".45"><rect x="-23" y="-10" width="20" height="13" rx="5"/><rect x="3" y="-10" width="20" height="13" rx="5"/></g><path d="M-3-4H3" fill="none"/>':"";
 const detail=c.style==="steve"?'<path d="M-12 12Q0 25 12 12" fill="#85523e"/>':c.style==="security"?'<rect x="13" y="35" width="14" height="18" rx="2" fill="#f6e4a5"/><path d="M20 38V48M16 43H24"/>':c.style==="client"?'<path d="M-12 26 0 40 12 26M0 40V62" fill="none" stroke="#fff8ee"/>':'<path d="M-8 28 0 40 8 28" fill="#f5e8fa"/>';
 return `<g transform="translate(${x} ${y}) scale(${scale})" stroke="#292638" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M-47 72V46Q-43 25-16 23H16Q43 25 47 46V72Z" fill="${c.shirt}"/><path d="M-13 18V28Q0 39 13 28V18" fill="${c.skin}"/><circle cx="-28" cy="-1" r="6" fill="${c.skin}"/><circle cx="28" cy="-1" r="6" fill="${c.skin}"/><ellipse cy="-5" rx="28" ry="33" fill="${c.skin}"/>${hair}<circle cx="-12" cy="-5" r="2.5" fill="#292638" stroke="none"/><circle cx="12" cy="-5" r="2.5" fill="#292638" stroke="none"/>${glasses}<path d="M-7 10Q0 16 7 10" fill="none"/>${detail}</g>`;
}

function wrapCaption(s,max=25){const lines=[];let line="";for(const w of s.split(" ")){if(line&&(line+" "+w).length>max){lines.push(line);line=w;}else{line+=(line?" ":"")+w;}}if(line)lines.push(line);return lines;}

function panel(actor,object,caption,index){
 const c=funCast[actor],x=index*300,lines=wrapCaption(caption);
 return `<g transform="translate(${x} 0)"><rect x="5" y="5" width="290" height="290" rx="16" fill="${panelColors[actor]}" stroke="#292638" stroke-width="3"/><path d="M14 184H286M14 195H286" stroke="#292638" stroke-opacity=".14" stroke-width="2"/><g fill="#292638" opacity=".16"><circle cx="26" cy="27" r="3"/><circle cx="36" cy="27" r="3"/><circle cx="46" cy="27" r="3"/></g><path d="M170 74l9-13m-2 31 15-4M267 85l9-10" stroke="#292638" stroke-width="3" stroke-linecap="round" opacity=".6"/>${person(c,86,114,1.05)}<g transform="translate(163 88) scale(1.05)" stroke="#292638" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${artProps[object]}</g><path d="M15 192H285" stroke="#292638" stroke-width="3"/><rect x="18" y="201" width="264" height="82" rx="10" fill="#fffaf0" stroke="#292638" stroke-width="2"/><path d="M64 202 78 189 91 202" fill="#fffaf0" stroke="#292638" stroke-width="2" stroke-linejoin="round"/><text x="30" y="220" font-size="11" font-weight="700" fill="#574b59" font-family="system-ui,sans-serif">${xml(c.name.toUpperCase())}</text><text x="30" y="241" font-size="16" font-weight="700" fill="#292638" font-family="system-ui,sans-serif">${lines.map((line,i)=>`<tspan x="30" dy="${i===0?0:19}">${xml(line)}</tspan>`).join("")}</text></g>`;
}

function comicSvg(spec){const [a,b,p1,p2,c1,c2]=spec;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="600" height="300" role="img"><title>${xml(c1+" / "+c2)}</title>${panel(a,p1,c1,0)}${panel(b,p2,c2,1)}</svg>\n`;}

function avatarSvg(c){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><rect width="100" height="100" rx="22" fill="#f0e8d9"/>${person(c,50,47,.84)}</svg>\n`;}
const avatarNames = {
  "FDE Buddy": "buddy",
  "Steve": "steve",
  "Client": "client",
  "Security Officer": "security"
};
for (const [id, spec] of Object.entries(comicArt)) {
  writeFileSync(new URL('../assets/fun-facts/' + id.toLowerCase() + '.svg', import.meta.url), comicSvg(spec));
}
for (const [name, slug] of Object.entries(avatarNames)) {
  writeFileSync(new URL('../assets/fun-facts/cast-' + slug + '.svg', import.meta.url), avatarSvg(funCast[name]));
}
