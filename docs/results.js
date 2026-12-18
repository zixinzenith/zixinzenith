// Values transcribed from the linked tables and benchmark CSVs.
// Each option has a common scale, units, a reading note and the plotted series.
const plots = {
  kv: Object.entries({
    TraceA:[14.11,14.11,18.13,12.48], Thinking:[31.72,31.72,45.99,22.85],
    FreeInference:[43.27,26.51,61.18,24.16], Coder:[27.20,27.20,15.40,2.97], TraceB:[34.99,34.99,32.42,32.20]
  }).map(([trace,[a,b,c,d]])=>[trace,70,'%',c>a?
    'With 128 workers, the served hit rate rose while the offered hit rate fell. Rejected requests change the denominator.':
    'With 128 workers, both rates fell. Counting rejected requests widens the gap.',
    [['1 worker · served',a],['1 worker · offered',b],['128 workers · served',c],['128 workers · offered',d]]]),
  nccl:[
    ['Aligned median',45,' ms','Splitting saved 1.50 ms at the median.',[['Split',35.5],['Fused',37]]],
    ['Aligned mean',45,' ms','On the same steps, fusion saved 0.86 ms on average.',[['Split',37.86],['Fused',37]]],
    ['Shifted median',45,' ms','Fusion won in all 200 shifted trials. The shift changes when ranks are ready together.',[['Split',40.9],['Fused',37]]]
  ],
  vision:[
    ['ResNet-50',35,'%','Excess wrong agreement rose by 8.32 percentage points.',[['Low · shared',24.44],['Low · excess',5.25],['High · shared',31.05],['High · excess',13.57]]],
    ['DINOv2-S/14',35,'%','The 0.90-point increase had a 95% interval spanning zero.',[['Low · shared',6.04],['Low · excess',1.20],['High · shared',7.17],['High · excess',2.10]]]
  ],
  ipg:[
    ['Qwen2.5-1.5B',49.84,59.28],['Qwen2.5-3B',45.18,54.95],['Llama-3.2-3B',55.99,61.23],['Qwen2.5-1.5B · reversed',62.73,58.24]
  ].map(([model,a,b])=>[model,70,'%',(a>b?'ARC → GSM8K → Countdown-3. ':'Countdown-3 → GSM8K → ARC. ')+
    'L-IPG scored '+Math.abs(b-a).toFixed(2)+' percentage points '+(a>b?'lower.':'higher.'),[['GRPO',a],['L-IPG',b]]]),
  gpu:[
    [1,43.856,10.88,49.952,11.36],[4,42.928,12.976,49.152,13.28],
    [8,43.904,18.24,51.136,19.04],[16,48.624,27.232,55.808,28.064]
  ].map(([n,a,b,c,d])=>['Batch '+n,60,' µs',(a/b).toFixed(2)+'× median speedup. Graph replay saved '+(a-b).toFixed(2)+' µs per invocation at the median.',
    [['Eager · median',a],['Graph · median',b],['Eager · p95',c],['Graph · p95',d]]]),
  agent:[
    ['Uniform vs combined',1,'','Combining budget allocation, a portfolio of architectures and a curriculum earned the highest score in this simulation.',[['Uniform',0.8815],['Combined',0.9250]]],
    ['Individual strategies',1,'','In isolation, the portfolio search gained more than the allocator.',[['Uniform',0.8815],['Proportional',0.8959],['Allocation only',0.8939],['Portfolio only',0.9186]]]
  ],
  parallel:[
    ['Runtime',200,' ms','Four domains saved 130 ms relative to the sequential loop.',[['1 domain',181],['2 domains',97],['4 domains',50],['8 domains',41]]],
    ['Speedup',5,'×','Eight domains completed the simulation 4.35 times as fast as the sequential loop.',[['1 domain',0.99],['2 domains',1.85],['4 domains',3.59],['8 domains',4.35]]],
    ['Efficiency',100,'%','Efficiency fell by 36 percentage points from four to eight domains.',[['1 domain',99],['2 domains',92],['4 domains',90],['8 domains',54]]]
  ]
};
for(const chart of document.querySelectorAll('.chart')){
  const options=plots[chart.dataset.key], select=chart.querySelector('select'), plot=chart.querySelector('.plot');
  for(const [name] of options) select.add(new Option(name));
  function draw(){
    const [,maximum,unit,reading,rows]=options[select.selectedIndex];
    plot.replaceChildren();
    for(const [name,value] of rows){
      const row=document.createElement('div'), label=document.createElement('span'), number=document.createElement('b'), meter=document.createElement('i');
      label.textContent=name;
      number.textContent=value.toFixed(maximum===1?4:maximum>=100?0:2)+unit;
      meter.style.setProperty('--extent',(100*value/maximum)+'%');
      row.append(label,number,meter);
      plot.append(row);
    }
    const note=document.createElement('p');
    note.textContent=reading;
    plot.append(note);
  }
  select.addEventListener('change',draw);
  draw();
  chart.hidden=false;
}

// Keep the section indicator in sync with direct links and long articles.
const sections = [...document.querySelectorAll('main section')];
const sectionLinks = [...document.querySelectorAll('nav a[href^="#"]:not(.brand)')];
function markSection(){
  let id = sections.filter(s=>s.getBoundingClientRect().top <= 160).pop()?.id;
  if (id === 'ventures') id = 'work';
  if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) id = 'about';
  for (const link of sectionLinks){
    if (link.hash === '#'+id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll',markSection,{passive:true});
markSection();
