import{P as d,L as o,W as r,A as $,E as u,S as m,a as c,U as g,b as n,c as w}from"./content-B6BQuGdI.js";const e="/",s=a=>String(a).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),i=(a,t,h="")=>`<a class="${h}" href="${s(a)}" target="_blank" rel="noopener">${t}</a>`,p=a=>a.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,""),b=new URLSearchParams(location.search).get("why"),l='<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6"/></svg>',v=d.filter(a=>a.status!=="private"),f=o.find(a=>a.label==="LinkedIn"),k=o.find(a=>a.label==="GitHub"),y=o.find(a=>a.label==="TryHackMe"),I=a=>a==="in progress"||a==="playtest";document.getElementById("cv").innerHTML=`
  ${b==="nogl"?`<p class="notice">Your browser could not start the 3D world, so this is the one-page version. On a laptop or desktop, <a href="${e}">the full site</a> is a world you can walk through.</p>`:""}
  <aside class="side">
    <div class="side-in">
      <h1>${s(g.name)}</h1>
      <p class="lede">Cyber Security student at the HvA. I build detections and the labs to test them, and I want to do that in a SOC.</p>
      <ul class="wins" aria-label="Results">
        <li><b>1st place</b> Splunk Boss of the SOC v10</li>
        <li><b>Top 10</b> Mollie x OpenAI hackathon, Paris</li>
      </ul>
      <div class="avail">
        <span class="dot" aria-hidden="true"></span>
        <div><b>Open to a graduation internship</b><span>February to July 2027 &middot; Randstad or remote</span></div>
      </div>
      <a class="cta" href="${s(f.url)}" target="_blank" rel="noopener">Message me on LinkedIn ${l}</a>
      <p class="also">${i(k.url,"GitHub")} &middot; ${i(y.url,"TryHackMe")}</p>
      <nav class="side-writing" aria-label="Writing">
        <a class="sw-head" href="#writing">Writing <span>${r.articles.length}</span></a>
        ${r.articles.map((a,t)=>`<a class="sw-item" href="${s(a.url)}"><span class="mono">${t?"":"New &middot; "}${s(a.kind)}</span><b>${s(a.title)}</b></a>`).join("")}
      </nav>
      <a class="world" href="${e}">
        <img src="${e}cv-world.jpg" alt="The 3D version of this portfolio: a zeppelin over a glass city" width="960" height="503" />
        <span>Or walk through the 3D version ${l}</span>
      </a>
    </div>
  </aside>

  <div class="main">
    <figure class="award">
      <img src="${e}${s(n.photo)}" alt="${s(n.alt)}" width="900" height="675" />
      <figcaption>
        <span class="mono">${s(n.where)}</span>
        <b>${s(n.title)}</b>
        <span>${s(n.note)}</span>
      </figcaption>
    </figure>

    <section class="writing" id="writing">
      <h2><span class="num">01</span> Writing</h2>
      ${r.articles.map((a,t)=>`<a class="feature${t?" feature-sm":""}" href="${s(a.url)}">
        ${a.kind==="Hackathon"?`<span class="brands"><img src="${e}writeups/launch-day/logo-mollie.png" alt="Mollie" width="285" height="94" /><i>&times;</i><img src="${e}writeups/launch-day/logo-openai.png" alt="OpenAI" width="364" height="100" /></span>`:""}
        <span class="mono">${t?"":"Latest &middot; "}${s(a.kind)} &middot; ${s(a.date)}</span>
        <b>${s(a.title)}</b>
        ${t?"":`<span>${s(a.summary)}</span>`}
        <span class="feature-go">${t?"Read it":"Read the story"} ${l}</span>
      </a>`).join("")}
    </section>

    <section>
      <h2><span class="num">02</span> What I am after</h2>
      ${$.slice(1,3).map(a=>`<p class="prose">${s(a.replace(/^Now I /,"I "))}</p>`).join("")}
    </section>

    <section>
      <h2><span class="num">03</span> Where I have been</h2>
      <ol class="rows">
        ${u.map(a=>`<li>
          <span class="when mono">${s(a.when)}</span>
          <div><b>${s(a.what)}</b> <span class="at">${s(a.where)}</span><p>${s(a.note)}</p></div>
        </li>`).join("")}
      </ol>
    </section>

    <section>
      <h2><span class="num">04</span> What I have built</h2>
      <ol class="rows">
        ${v.map(a=>`<li>
          <span class="when mono">${s(a.year)}</span>
          <div>
            <b>${s(a.name)}</b> <span class="at">${s(a.tag)}</span>${I(a.status)?` <span class="flag mono">${s(a.status)}</span>`:""}
            <p>${s(a.short)}</p>
            <p class="stack mono">${s(a.stack)}</p>
            ${a.url?i(a.url,`${s((a.urlLabel,p(a.url)))} ${l}`,"go"):""}
          </div>
        </li>`).join("")}
      </ol>
    </section>

    <section>
      <h2><span class="num">05</span> What I work with</h2>
      <dl class="skills">
        ${m.map(a=>`<div><dt>${s(a.group)}</dt><dd>${a.items.map(s).join("<i> / </i>")}</dd></div>`).join("")}
      </dl>
      <p class="facts">${i(c.url,c.platform)}: ${c.facts.map(s).join(", ")}. ${s(w)}.</p>
    </section>

    <footer>
      <p>${o.map(a=>i(a.url,s(a.text))).join("<i> &middot; </i>")}</p>
      <p>The full version is a desk on a hill, with a computer that boots into all of this. <a href="${e}">Walk in</a>.</p>
    </footer>
  </div>
`;
