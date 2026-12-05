import{l as s}from"./site-text-Fzwb922R.js";function i(r){const e=(r||"").trim();return!e||/^[—–-]+$/.test(e)?"":e}function c(r){const e=`<span class="research-entry__description">${n(r.description||"")}</span>`,t=n(r.person||""),a=n(i(r.date));return`<li>
            <a class="research-entry" href="${o(r.href||"#")}" rel="noopener noreferrer">
              <span class="research-entry__title">${n(r.title)}</span>
              ${e}
              <span class="research-entry__person">${t}</span>
              <span class="research-entry__date">${a}</span>
            </a>
          </li>`}function p(r){return r.map(e=>{const t=e.items.map(c).join(`
          `),a=e.blurb?`<p class="section-blurb">${n(e.blurb)}</p>`:"";return`<section class="research-section" id="${o(e.id)}">
        <div class="research-section__intro">
          <h2 class="section-heading">${n(e.type)}</h2>
          ${a}
        </div>
        <ul class="research-links">
          ${t}
        </ul>
      </section>`}).join(`

      `)}function n(r){return r.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function o(r){return n(r).replaceAll("'","&#39;")}async function u(){var e;const r=document.getElementById("library-root");if(r)try{const t=await s("library","/library.json");if(!((e=t.sections)!=null&&e.length)){r.innerHTML='<p class="library-empty">No library entries yet.</p>';return}r.innerHTML=p(t.sections),r.setAttribute("aria-busy","false")}catch(t){console.error("Failed to load library",t),r.innerHTML='<p class="library-empty">Library could not be loaded. Try again later.</p>',r.setAttribute("aria-busy","false")}}document.getElementById("library-root")&&u();function l(r){return r.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function y(r){const e=r.paragraphs.length?r.paragraphs.map(t=>`<p>${l(t)}</p>`).join(`
        `):'<p class="bio-empty">Bio coming soon.</p>';return`<article class="bio-block">
        <h2>${l(r.name)}</h2>
        ${e}
      </article>`}async function b(){var e;const r=document.getElementById("about-people");if(r)try{const t=await s("about","/about.json");if(!((e=t.people)!=null&&e.length)){r.innerHTML='<p class="library-empty">No bios yet.</p>';return}r.innerHTML=t.people.map(y).join(`

      `)}catch(t){console.error("Failed to load about page",t),r.innerHTML='<p class="library-empty">Bios could not be loaded. Try again later.</p>'}}b();
