async function loadContent(){try{const r=await fetch("content.json?v="+Date.now());if(!r.ok)throw Error("content.json not found");const d=await r.json();render(d)}catch(e){console.error(e);document.body.insertAdjacentHTML("afterbegin",'<div style="padding:12px;background:#ffd9d9;color:#222;text-align:center">Could not load content.json. Please check the deployment files.</div>')}finally{setTimeout(()=>document.getElementById("loader")?.classList.add("hide"),350)}}
const el=id=>document.getElementById(id);
function setText(id,v){if(el(id)&&v!==undefined)el(id).textContent=v}
function setHTML(id,v){if(el(id)&&v!==undefined)el(id).innerHTML=v}
function setImg(id,v){if(el(id)&&v)el(id).src=v}
function setLink(id,label,url){if(el(id)){el(id).textContent=label||"";el(id).href=url||"#"}}
function render(d){
setText("brand-name",d.brand.logoText||d.brand.name);setText("footer-brand-name",d.brand.logoText||d.brand.name);setText("footer-tagline",d.brand.tagline);
if(d.brand.logoUrl){document.querySelectorAll(".brand-mark").forEach(n=>{n.innerHTML=`<img src="${esc(d.brand.logoUrl)}" alt="Logo" style="width:34px;height:34px;object-fit:contain">`;n.style.background="transparent"})}
el("nav").innerHTML=(d.navigation||[]).map(n=>`<a href="${esc(n.url)}">${esc(n.label)}</a>`).join("");
setText("hero-eyebrow",d.hero.eyebrow);setHTML("hero-title",d.hero.title);setText("hero-description",d.hero.description);setImg("hero-image",d.hero.image);setLink("hero-cta",d.hero.ctaLabel,d.hero.ctaUrl);setLink("hero-secondary",d.hero.secondaryLabel,d.hero.secondaryUrl);
setText("about-eyebrow",d.about.eyebrow);setText("about-title",d.about.title);setText("about-paragraph",d.about.paragraph);setText("about-stat",d.about.stat);setText("about-stat-label",d.about.statLabel);setImg("about-image1",d.about.image1);setImg("about-image2",d.about.image2);
setText("team-eyebrow",d.team.eyebrow);setText("team-title",d.team.title);setText("team-paragraph",d.team.paragraph);setImg("team-image",d.team.image);
setText("projects-eyebrow",d.projects.eyebrow);setText("projects-title",d.projects.title);setText("projects-description",d.projects.description);
el("project-grid").innerHTML=(d.projects.items||[]).map(p=>`<article class="project-card"><a href="${esc(p.url||"#contact")}"><div class="project-image"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"></div><div class="project-meta"><span>${esc(p.type||"Project")} · ${esc(p.location||"")}</span><span>${esc(p.status||"")}</span></div><h3>${esc(p.name)}</h3><p>${esc(p.description||"")}</p><span class="project-arrow">↗</span></a></article>`).join("");
setText("feature-eyebrow",d.feature.eyebrow);setText("feature-title",d.feature.title);setText("feature-description",d.feature.description);setImg("feature-image",d.feature.image);setLink("feature-button",d.feature.buttonLabel,d.feature.buttonUrl);
setText("contact-eyebrow",d.contact.eyebrow);setText("cta-title",d.cta.title);setLink("cta-button",d.cta.buttonLabel,d.cta.buttonUrl);setLink("cta-secondary",d.cta.secondaryLabel,d.cta.secondaryUrl);
setText("contact-title",d.contact.title);setText("contact-address",d.contact.address);setLink("contact-phone",d.contact.phone,d.contact.phone?`tel:${d.contact.phone.replace(/[^\d+]/g,"")}`:"#");setLink("contact-email",d.contact.email,d.contact.email?`mailto:${d.contact.email}`:"#");setLink("contact-map","View on map ↗",d.contact.mapUrl);
el("footer-nav").innerHTML=(d.navigation||[]).map(n=>`<a href="${esc(n.url)}">${esc(n.label)}</a>`).join("");el("social-links").innerHTML=(d.social||[]).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("");setText("copyright",d.footer.copyright);setLink("privacy-link",d.footer.privacyLabel,d.footer.privacyUrl);
}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.getElementById("menu-toggle").addEventListener("click",()=>el("nav").classList.toggle("open"));
loadContent();