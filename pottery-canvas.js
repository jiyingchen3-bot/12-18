document.addEventListener("DOMContentLoaded", () => {
  const canvas=document.getElementById("pottery-canvas");
  if(!canvas)return;
  const ctx=canvas.getContext("2d");
  const $=id=>document.getElementById(id);
  const shapeButtons=[...document.querySelectorAll(".shape-btn")];
  const colorButtons=[...document.querySelectorAll(".color-dot")];
  const names={"#B85D3B":"陶土紅","#5B7A6D":"青瓷綠","#D49A3A":"琥珀黃","#3B556E":"窯燒藍","#3A2D27":"炭黑","#D98C91":"陶粉"};
  let shape="pumpkin",color="#B85D3B",size=8,eraser=false,drawing=false,last=null;
  let marks=[],currentMark=null,redoStack=[];
  const dpr=1;
  function traceShape(target,which){
    target.beginPath();
    if(which==="pumpkin"){
      target.moveTo(300,115);target.bezierCurveTo(278,90,266,77,278,55);target.quadraticCurveTo(300,45,316,70);target.bezierCurveTo(360,74,420,135,430,245);target.bezierCurveTo(440,350,385,415,300,420);target.bezierCurveTo(215,415,160,350,170,245);target.bezierCurveTo(180,135,240,74,284,70);target.closePath();
    }else{
      target.moveTo(185,155);target.lineTo(415,155);target.lineTo(395,395);target.quadraticCurveTo(300,425,205,395);target.closePath();
    }
  }
  function drawBase(){
    ctx.clearRect(0,0,600,500);ctx.fillStyle="#f8f3ec";ctx.fillRect(0,0,600,500);
    ctx.save();ctx.shadowColor="#b9a99a55";ctx.shadowBlur=15;ctx.shadowOffsetY=8;
    traceShape(ctx,shape);ctx.fillStyle="#fffefa";ctx.fill();ctx.restore();
    ctx.save();traceShape(ctx,shape);ctx.strokeStyle="#9e8d7e";ctx.lineWidth=4;ctx.stroke();ctx.restore();
    if(shape==="pumpkin"){
      ctx.save();ctx.strokeStyle="#ded4c9";ctx.lineWidth=3;
      ctx.beginPath();ctx.moveTo(300,112);ctx.bezierCurveTo(260,175,250,330,300,416);ctx.moveTo(300,112);ctx.bezierCurveTo(340,175,350,330,300,416);ctx.stroke();
      ctx.fillStyle="#7c8060";ctx.beginPath();ctx.roundRect(286,52,28,40,8);ctx.fill();ctx.restore();
    }else{
      ctx.save();ctx.strokeStyle="#9e8d7e";ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(300,155,115,18,0,0,Math.PI*2);ctx.stroke();
      ctx.beginPath();ctx.ellipse(300,155,105,12,0,0,Math.PI*2);ctx.strokeStyle="#e4d8cc";ctx.lineWidth=2;ctx.stroke();
      ctx.beginPath();ctx.arc(417,260,66,-Math.PI/2,Math.PI/2);ctx.strokeStyle="#9e8d7e";ctx.lineWidth=25;ctx.stroke();
      ctx.beginPath();ctx.arc(417,260,66,-Math.PI/2,Math.PI/2);ctx.strokeStyle="#f8f3ec";ctx.lineWidth=17;ctx.stroke();ctx.restore();
    }
    redrawMarks();
  }
  function redrawMarks(){
    marks.forEach(mark=>drawMark(mark));
    if(currentMark)drawMark(currentMark);
  }
  function drawMark(mark){
    if(!mark.points.length)return;
    ctx.save();traceShape(ctx,shape);ctx.clip();
    ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle=mark.erase?"#fffefa":mark.color;ctx.lineWidth=mark.size;
    ctx.beginPath();ctx.moveTo(mark.points[0].x,mark.points[0].y);
    if(mark.points.length===1){ctx.lineTo(mark.points[0].x+.1,mark.points[0].y+.1);}else mark.points.slice(1).forEach(p=>ctx.lineTo(p.x,p.y));
    ctx.stroke();ctx.restore();
  }
  function point(e){
    const r=canvas.getBoundingClientRect();
    return {x:(e.clientX-r.left)*600/r.width,y:(e.clientY-r.top)*500/r.height};
  }
  canvas.addEventListener("pointerdown",e=>{
    if(drawing)return;drawing=true;canvas.setPointerCapture(e.pointerId);
    currentMark={color,size,erase:eraser,points:[point(e)]};redrawMarks();
  });
  canvas.addEventListener("pointermove",e=>{
    if(!drawing||!currentMark)return;
    currentMark.points.push(point(e));drawBase();
  });
  const finish=()=>{
    if(!drawing)return;drawing=false;
    if(currentMark){marks.push(currentMark);currentMark=null;redoStack=[];}
    drawBase();
  };
  canvas.addEventListener("pointerup",finish);canvas.addEventListener("pointercancel",finish);canvas.addEventListener("lostpointercapture",finish);
  shapeButtons.forEach(btn=>btn.addEventListener("click",()=>{
    shapeButtons.forEach(b=>b.classList.toggle("active",b===btn));
    shape=btn.dataset.shape;marks=[];redoStack=[];drawBase();
  }));
  colorButtons.forEach(btn=>btn.addEventListener("click",()=>{
    colorButtons.forEach(b=>b.classList.toggle("active",b===btn));
    color=btn.dataset.color;eraser=false;$("eraser-btn").classList.remove("active");
    $("selected-color-name").textContent=names[color]||"自選顏色";$("selected-color-code").textContent=color;
  }));
  $("brush-size").addEventListener("input",e=>{size=Number(e.target.value);$("brush-size-val").textContent=size;});
  $("eraser-btn").addEventListener("click",()=>{eraser=!eraser;$("eraser-btn").classList.toggle("active",eraser);});
  $("undo-btn").addEventListener("click",()=>{
    if(!marks.length)return;redoStack.push(marks.pop());drawBase();
  });
  $("clear-canvas-btn").addEventListener("click",()=>{
    if(!marks.length)return;
    if(window.confirm("確定要清空目前的彩繪作品嗎？")){marks=[];redoStack=[];drawBase();}
  });
  $("download-canvas-btn").addEventListener("click",()=>{
    const out=document.createElement("canvas");out.width=1200;out.height=1000;
    const o=out.getContext("2d");o.scale(2,2);o.drawImage(canvas,0,0);
    const a=document.createElement("a");a.download=`我的陶藝設計-${shape==="pumpkin"?"南瓜夜燈":"馬克杯"}.png`;a.href=out.toDataURL("image/png");a.click();
  });
  drawBase();
});