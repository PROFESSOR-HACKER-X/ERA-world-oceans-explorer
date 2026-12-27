const $=id=>document.getElementById(id);
const OCEANS=[
{name:'Pacific Ocean',area:165.25,depth:10935,deep:'Mariana Trench',fact:'The largest and deepest ocean — it covers about one third of Earth\'s surface and holds more than half of all ocean water.',life:'Blue whales, giant squid, coral reefs of the Great Barrier Reef.'},
{name:'Atlantic Ocean',area:106.46,depth:8376,deep:'Puerto Rico Trench',fact:'The second largest ocean, slowly widening as the Americas drift away from Europe and Africa.',life:'Right whales, sea turtles, the Sargasso Sea floating forests.'},
{name:'Indian Ocean',area:70.56,depth:7290,deep:'Java Trench',fact:'The warmest ocean, bordered by Asia, Africa and Australia, with monsoon-driven currents that reverse each year.',life:'Dugongs, whale sharks, Maldives coral atolls.'},
{name:'Southern Ocean',area:21.96,depth:7434,deep:'South Sandwich Trench',fact:'Circles Antarctica with the strongest ocean current on Earth, the Antarctic Circumpolar Current.',life:'Emperor penguins, leopard seals, Antarctic krill.'},
{name:'Arctic Ocean',area:14.06,depth:5550,deep:'Fram Basin',fact:'The smallest and shallowest ocean, mostly covered by sea ice and surrounded by the lands of the far north.',life:'Polar bears, narwhals, beluga whales.'},
{name:'Arabian Sea',area:3.86,depth:4652,deep:'Owen Fracture Zone',fact:'Part of the Indian Ocean between Arabia, Pakistan and India — Karachi and Gwadar sit on its coast.',life:'Indus dolphins nearby, tuna, green turtles.'},
{name:'Mediterranean Sea',area:2.5,depth:5267,deep:'Calypso Deep',fact:'Almost fully enclosed by Europe, Africa and Asia, connected to the Atlantic only at the Strait of Gibraltar.',life:'Monk seals, loggerhead turtles, Posidonia seagrass.'},
{name:'South China Sea',area:3.5,depth:5560,deep:'Manila Trench',fact:'One of the busiest shipping seas in the world and rich in coral reefs and islands.',life:'Reef sharks, giant clams, sea snakes.'}];
function render(){const q=$('search').value.toLowerCase(),sort=$('sort').value;
 let list=OCEANS.filter(o=>(o.name+' '+o.fact+' '+o.life+' '+o.deep).toLowerCase().includes(q));
 list.sort((a,b)=>sort==='name'?a.name.localeCompare(b.name):b[sort]-a[sort]);
 const max=Math.max(...OCEANS.map(o=>o.area));
 $('cards').innerHTML=list.length?list.map(o=>'<article class="item"><h3>'+o.name+'</h3>'+
  '<div class="barTrack"><div class="barFill" style="width:'+Math.max(3,o.area/max*100)+'%"></div></div>'+
  '<p class="muted"><b>Area:</b> '+o.area+' million km²<br><b>Deepest:</b> '+o.deep+' — '+o.depth.toLocaleString()+' m</p>'+
  '<p class="muted">'+o.fact+'</p><p class="muted"><b>Wildlife:</b> '+o.life+'</p></article>').join('')
  :'<p class="muted">No ocean matches that search.</p>';}
$('search').addEventListener('input',render);$('sort').onchange=render;render();
const QUIZ=[
{q:'Which is the largest ocean on Earth?',opts:['Atlantic Ocean','Pacific Ocean','Indian Ocean','Arctic Ocean'],a:1},
{q:'Where is the deepest point in all the oceans?',opts:['Java Trench','Puerto Rico Trench','Mariana Trench','Fram Basin'],a:2},
{q:'Which ocean is the smallest?',opts:['Arctic Ocean','Southern Ocean','Indian Ocean','Atlantic Ocean'],a:0},
{q:'Karachi and Gwadar sit on the coast of which sea?',opts:['Red Sea','Arabian Sea','Caspian Sea','Mediterranean Sea'],a:1},
{q:'Which ocean circles Antarctica?',opts:['Pacific Ocean','Atlantic Ocean','Southern Ocean','Indian Ocean'],a:2},
{q:'Which is the warmest ocean?',opts:['Indian Ocean','Arctic Ocean','Atlantic Ocean','Southern Ocean'],a:0}];
let qi=0,score=0,answered=0;
function showQ(){const item=QUIZ[qi%QUIZ.length];$('quizQ').textContent=item.q;$('quizMsg').textContent='';
 $('quizOpts').innerHTML='';item.opts.forEach((opt,i)=>{const b=document.createElement('button');b.className='btn ghost';b.textContent=opt;
  b.onclick=()=>{answered++;if(i===item.a){score++;$('quizMsg').textContent='✓ Correct!';}else $('quizMsg').textContent='Not quite — the answer is '+item.opts[item.a]+'.';
   $('quizScore').textContent='Score: '+score+' / '+answered;
   [...$('quizOpts').children].forEach(x=>x.disabled=true);};
  $('quizOpts').appendChild(b);});}
$('nextQ').onclick=()=>{qi++;showQ();};showQ();
