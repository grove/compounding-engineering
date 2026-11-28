"use strict";

// Compare coding acceleration with fixed non-coding effort; no network or storage.
function calculateEffort(share,speed){
  const codingAfter=share/speed;
  const other=100-share;
  const remaining=other+codingAfter;
  return {codingAfter,other,remaining,gain:100/remaining};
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
    if(announce)byId("effort-announcement").textContent=format(result.remaining)+(result.remaining===1?" hour remaining; ":" hours remaining; ")+format(result.gain)+" times overall improvement.";
  }
  for(const input of [shareInput,speedInput]){
    input.addEventListener("input",()=>render(false));
    input.addEventListener("change",()=>render(true));
  }
  render(false);
  controls.hidden=false;
}

setupEffortModel(document);
