"use strict";

// Compare coding acceleration with fixed non-coding effort; no network or storage.
function calculateEffort(share,speed){
  const codingAfter=share/speed;
  const other=100-share;
  const remaining=other+codingAfter;
  const ceiling=other===0?Infinity:100/other;
  return {codingAfter,other,remaining,gain:100/remaining,ceiling};
}

function setupEffortModel(doc){
  const byId=id=>doc.getElementById(id);
  const controls=byId("effort-controls");
  if(!controls)return;
  const shareInput=byId("coding-share");
  const speedInput=byId("coding-speed");
  const format=n=>Number(n.toFixed(2)).toString();
  function render(announce){
    const share=Number(shareInput.value),speed=Number(speedInput.value);
    const result=calculateEffort(share,speed);
    const shareLabel=share+"%";
    const speedLabel=speed+"×";
    byId("coding-value").textContent=shareLabel;
    byId("speed-value").textContent=speedLabel;
    shareInput.setAttribute("aria-valuetext",share+" percent");
    speedInput.setAttribute("aria-valuetext",speed+" times faster");
    byId("before-coding").style.width=share+"%";
    byId("before-other").style.width=result.other+"%";
    byId("after-coding").style.width=result.codingAfter+"%";
    byId("after-other").style.width=result.other+"%";
    const breakdown="Before: "+share+" hours coding + "+result.other+" hours other work. After: "+format(result.codingAfter)+" hours coding + "+result.other+" hours other work.";
    byId("effort-breakdown").textContent=breakdown;
    byId("effort-remaining").textContent=format(result.remaining);
    byId("effort-unit").textContent=result.remaining===1?"hour remaining":"hours remaining";
    byId("effort-gain").textContent=format(result.gain)+"×";
    const ceilingText=result.other===0?"If all effort were coding, this idealized model would have no finite ceiling.":`Even if coding took no time, the remaining ${result.other} hours would limit the improvement to ${format(result.ceiling)}×.`;
    byId("effort-ceiling").textContent=ceilingText;
    if(announce)byId("effort-announcement").textContent=format(result.remaining)+(result.remaining===1?" hour remaining; ":" hours remaining; ")+format(result.gain)+" times overall improvement. "+ceilingText;
  }
  for(const input of [shareInput,speedInput]){
    input.addEventListener("input",()=>render(false));
    input.addEventListener("change",()=>render(true));
  }
  byId("try-fast-coding").addEventListener("click",()=>{ speedInput.value="100"; render(true); });
  byId("try-coding-heavy").addEventListener("click",()=>{ shareInput.value="80"; speedInput.value="100"; render(true); });
  byId("reset-effort").addEventListener("click",()=>{ shareInput.value="30"; speedInput.value="10"; render(true); });
  render(false);
  controls.hidden=false;
}

setupEffortModel(document);
