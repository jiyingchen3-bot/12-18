document.addEventListener("DOMContentLoaded", () => {
  const items = [
    {id:"pot-1",name:"公館紅泥茶杯",rarity:"N",icon:"🍵",desc:"以樸實的陶土色呈現日常器皿的溫度，適合從生活中認識陶藝。",note:"阿泥師傅：簡單耐看，也是很棒的開始！"},
    {id:"pot-2",name:"陶瓷飯勺架",rarity:"N",icon:"🥄",desc:"把陶瓷放進日常生活的小物件，兼顧實用與造型。",note:"阿泥師傅：原來陶器也能這麼貼近日常！"},
    {id:"pot-3",name:"青綠釉咖啡杯",rarity:"R",icon:"☕",desc:"釉色在燒製後呈現溫潤光澤，讓杯子多了一份安靜的質感。",note:"阿泥師傅：這個顏色很有清新的感覺喵！"},
    {id:"pot-4",name:"手繪裝飾瓷偶",rarity:"R",icon:"🦉",desc:"裝飾陶瓷能透過造型與彩繪展現創作者的巧思。",note:"阿泥師傅：仔細看，細節裡藏著很多心思！"},
    {id:"pot-5",name:"柴燒落灰茶碗",rarity:"SR",icon:"🔥",desc:"柴燒時的火焰與灰燼可能在表面留下自然變化，每件作品都有差異。",note:"阿泥師傅：自然形成的紋理，真的很特別！"},
    {id:"pot-6",name:"窯變花器",rarity:"SR",icon:"🏺",desc:"釉料、火候與窯內氣氛共同影響最後的色彩，展現燒製的變化。",note:"阿泥師傅：每次出窯都有值得觀察的小驚喜！"}
  ];
  const key = "wugu_pottery_collection_v2";
  const $ = id => document.getElementById(id);
  const button=$("open-kiln-btn"), scene=$("kiln-visual"), status=$("kiln-status");
  const rarity=$("result-rarity"), art=$("result-art"), name=$("result-name"), desc=$("result-desc"), note=$("result-cat-note");
  const grid=$("collection-grid"), count=$("collection-count"), progress=$("collection-progress");
  let unlocked = [];
  try { const saved=JSON.parse(localStorage.getItem(key)||"[]"); if(Array.isArray(saved)) unlocked=saved.filter(id=>items.some(x=>x.id===id)); } catch(e) { unlocked=[]; }
  const render=()=>{
    count.textContent=`${unlocked.length} / ${items.length} 已認識`;
    progress.style.width=`${unlocked.length/items.length*100}%`;
    grid.innerHTML=items.map(item=>{
      const yes=unlocked.includes(item.id);
      return `<div class="collection-item ${yes?"unlocked":""}"><div class="item-icon">${yes?item.icon:"？"}</div><strong>${yes?item.name:"尚未解鎖"}</strong><small>${yes?({N:"一般陶器",R:"特色陶器",SR:"特別作品"}[item.rarity]):"開窯後認識"}</small></div>`;
    }).join("");
  };
  const choose=()=>items[Math.floor(Math.random()*items.length)];
  let busy=false;
  button.addEventListener("click",()=>{
    if(busy)return;
    busy=true;button.disabled=true;button.textContent="窯火正在變化…";
    scene.classList.remove("open");scene.classList.add("firing");status.textContent="模擬燒製中";status.classList.add("active");
    window.setTimeout(()=>{
      const item=choose();
      scene.classList.remove("firing");scene.classList.add("open");
      status.textContent="已完成展示";
      rarity.textContent=({N:"一般款・N",R:"特色款・R",SR:"特別款・SR"})[item.rarity];
      rarity.className=`rarity-badge ${item.rarity}`;
      art.textContent=item.icon;name.textContent=item.name;desc.textContent=item.desc;note.textContent=item.note;
      if(!unlocked.includes(item.id)){unlocked.push(item.id);try{localStorage.setItem(key,JSON.stringify(unlocked));}catch(e){}render();}
      button.textContent="再看一件陶器";button.disabled=false;busy=false;
    },850);
  });
  $("reset-collection-btn").addEventListener("click",()=>{
    if(!unlocked.length)return;
    if(!window.confirm("確定要清除這台裝置上的圖鑑進度嗎？"))return;
    unlocked=[];try{localStorage.removeItem(key);}catch(e){}
    render();scene.classList.remove("open");
    status.textContent="窯門關閉";status.classList.remove("active");
    rarity.textContent="等待開窯";rarity.className="rarity-badge";
    art.textContent="？";name.textContent="還沒遇見今天的陶器";desc.textContent="按下左側按鈕，看看今天會認識哪一種陶器。";note.textContent="阿泥師傅：準備好就開窯吧！";
  });
  render();
});