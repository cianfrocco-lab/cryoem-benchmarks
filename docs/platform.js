"use strict";
(() => {
  const records=(window.CRYOEM_RUNS??[]).filter(r=>r.review_status==="verified");
  const mk=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
  const safeURL=u=>{try{const parsed=new URL(u);return parsed.protocol==="https:"?parsed.href:null;}catch{return null;}};
  const link=(s,u)=>{const url=safeURL(u);if(!url)return mk("span",s);const a=mk("a",s);a.href=url;return a;};
  for(const el of document.querySelectorAll("[data-run-count]"))el.textContent=records.length+" verified "+(records.length===1?"run":"runs");
  const task=document.querySelector("#task-filter"),track=document.querySelector("#track-filter"),system=document.querySelector("#system-filter");if(!task||!track)return;
  const selectors=[["task",task],["access",track],["system",system]].filter(([,el])=>el);
  const defaults=new Map(selectors.map(([key,el])=>[key,el.value]));
  function restoreFilters(){
    const params=new URL(location.href).searchParams;
    for(const [key,el] of selectors){
      const value=params.get(key);
      el.value=[...el.options].some(o=>o.value===value)?value:defaults.get(key);
    }
  }
  function saveFilters(){
    const url=new URL(location.href);
    for(const [key,el] of selectors){
      if(el.value===defaults.get(key))url.searchParams.delete(key);else url.searchParams.set(key,el.value);
    }
    if(url.href!==location.href)history.replaceState(null,"",url.href);
  }
  const groupFields=["benchmark_version","dataset_version","rubric_version","track","budget","allowed_tools"];
  const scopeKey=r=>JSON.stringify(groupFields.map(k=>k==="allowed_tools"?[...r[k]].sort():r[k]));
  const format=(n,d)=>n===null?"Not provided":n+" / "+d;
  const systemLabel={agent:"Agent","task-specific":"Task-specific tool",scripted:"Scripted workflow"};
  const paint=()=>{
    const groups=new Map();
    for(const r of records.filter(r=>r.task===task.value&&r.track===track.value&&(!system||system.value==="all"||r.system_type===system.value))){const k=scopeKey(r);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r);}
    const target=document.querySelector("#run-groups");target.replaceChildren();
    const count=[...groups.values()].reduce((n,g)=>n+g.length,0);
    document.querySelector("#result-state").textContent=count?count+" verified "+(count===1?"run":"runs"):"No reviewed runs in this view.";
    const practice=task.value==="micrograph-triage";
    const empty=document.querySelector("#empty-results");
    empty.hidden=count>0;
    document.querySelector("#result-description").textContent=records.length?"No runs match these filters.":"No runs in this view.";
    document.querySelector("#empty-description").textContent=practice?"The three-way micrograph practice case is unscored.":"This task has no public practice files.";
    document.querySelector("#practice-link").hidden=!practice;
    for(const g of groups.values()){
      const r=g[0],section=mk("section",null,"run-group");
      section.append(mk("h3","Data "+r.dataset_version+" · Rubric "+r.rubric_version+" · Protocol "+r.benchmark_version));
      const details=mk("details");details.append(mk("summary","Tools and budget"),mk("p",(r.allowed_tools.join(", ")||"No tools")+" · "+r.budget));section.append(details);
      const box=mk("div",null,"run-wrap");box.setAttribute("tabindex","0");box.setAttribute("role","region");box.setAttribute("aria-label","Results for "+r.dataset_version);
      const table=mk("table"),head=mk("thead"),cols=mk("tr"),body=mk("tbody");
      for(const title of ["System / setup","Decision","Evidence","Failures","Timeouts","Handoffs","Cost / case","Review"]){const th=mk("th",title);th.scope="col";cols.append(th);}
      head.append(cols);
      for(const rr of g){const tr=mk("tr"),setup=mk("td",(rr.system_name??"System")+" "+(rr.system_version??""));setup.append(mk("span",systemLabel[rr.system_type]??"System","run-type"),mk("span",rr.system_type==="agent"?rr.model+" / "+rr.harness+" · "+rr.configuration:rr.configuration,"run-type"));tr.append(setup);for(const value of [format(rr.decision_matches,rr.attempts),format(rr.evidence_matches,rr.attempts),rr.failed,rr.timed_out,rr.expert_handoffs,rr.usd_per_case==null?"Not reported":"$"+rr.usd_per_case.toFixed(2)])tr.append(mk("td",value));const a=mk("td");a.append(link("Artifacts",rr.artifacts_url));tr.append(a);body.append(tr);}
      table.append(head,body);box.append(table);section.append(box);target.append(section);
    }
  };
  for(const [,el] of selectors)el.addEventListener("change",()=>{saveFilters();paint();});
  restoreFilters();paint();
})();
