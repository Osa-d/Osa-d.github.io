:root{
  --bg:#0b0f14;
  --card:#0f1720;
  --muted:#9aa6b2;
  --text:#e6eef5;
  --accent:#2ee573;
  --accent-2:#00a8ff;
  --glass: rgba(255,255,255,0.04);
  --radius:12px;
  --container:1100px;
  --transition:250ms cubic-bezier(.2,.9,.3,1);
  font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}

*{box-sizing:border-box}
html,body{height:100%}
body{
  margin:0;
  background:linear-gradient(180deg,#07111a 0%, #07121a 50%, #051018 100%);
  color:var(--text);
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  line-height:1.55;
  font-size:16px;
}

/* layout */
.container{
  max-width:var(--container);
  margin:0 auto;
  padding:1.6rem;
}

/* header */
.site-header{
  position:sticky; top:0; z-index:40;
  backdrop-filter: blur(6px);
  background: linear-gradient(180deg, rgba(11,15,20,0.6), rgba(11,15,20,0.35));
  border-bottom:1px solid rgba(255,255,255,0.03);
}
.header-inner{display:flex;align-items:center;gap:1rem;justify-content:space-between}
.brand{display:flex;align-items:center;gap:.7rem;color:var(--text);text-decoration:none}
.brand svg{flex-shrink:0}
.brand-text small{display:block;font-weight:500;color:var(--muted);font-size:.75rem;margin-top:-3px}
.nav ul{list-style:none;margin:0;padding:0;display:flex;gap:1.1rem}
.nav a{color:var(--muted);text-decoration:none;font-weight:600;padding:.6rem .5rem;border-radius:8px;transition:var(--transition)}
.nav a:hover{color:var(--text);background:rgba(255,255,255,0.02)}

/* menu toggle (mobile) */
.menu-toggle{display:none;background:none;border:0;padding:.4rem;cursor:pointer}
.menu-toggle span{display:block;width:22px;height:2px;background:var(--text);margin:4px 0;border-radius:2px;opacity:.9}

/* hero */
.hero{padding:3rem 0 4rem}
.hero-grid{display:grid;grid-template-columns:1fr 380px;gap:2rem;align-items:center;align-content:center}
.hero-content h1{font-size:2.1rem;margin:.1rem 0 0;font-weight:800}
.lead{color:var(--muted);margin:.6rem 0;font-size:1.05rem}
.hero-ctas{display:flex;gap:.6rem;flex-wrap:wrap;margin:1rem 0}
.btn{display:inline-block;padding:.6rem .9rem;border-radius:10px;font-weight:700;text-decoration:none;cursor:pointer;border:1px solid transparent}
.btn-primary{background:linear-gradient(90deg,var(--accent),var(--accent-2));color:#042026;box-shadow:0 6px 20px rgba(46,229,115,0.08)}
.btn-outline{background:transparent;border:1px solid rgba(255,255,255,0.06);color:var(--text)}
.btn-ghost{background:transparent;color:var(--muted);border:none}
.meta-list{display:flex;gap:1.2rem;color:var(--muted);font-size:.95rem;margin-top:.9rem}
.hero-card{background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));border-radius:var(--radius);padding:1rem;display:flex;flex-direction:column;gap:1rem;align-items:stretch;box-shadow:0 6px 30px rgba(2,6,10,0.6)}
.network-illustration{width:100%;height:160px;border-radius:10px;overflow:visible}
.card-info h3{margin:.2rem 0 0}
.card-tags{display:flex;gap:.5rem;flex-wrap:wrap}
.card-tags span{background:var(--glass);padding:.3rem .6rem;border-radius:8px;font-size:.85rem;color:var(--muted)}

/* sections */
.section{padding:2.2rem 0}
.section-dark{background:linear-gradient(180deg, rgba(255,255,255,0.01), transparent)}
.section h2{margin:0 0 1rem;font-size:1.5rem}
.muted{color:var(--muted)}

/* about */
.about-grid{display:flex;gap:2rem;align-items:flex-start}
.about-stats{display:flex;gap:1rem}
.stat{background:rgba(255,255,255,0.02);padding:1rem;border-radius:10px;text-align:center;min-width:110px}
.stat strong{display:block;font-size:1.25rem;color:var(--accent)}

/* skills */
.skills-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
.skill-block{background:var(--card);padding:1rem;border-radius:12px}
.skills-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.8rem}
.skill-bar{background:rgba(255,255,255,0.04);height:10px;border-radius:8px;overflow:hidden}
.skill-bar span{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--accent-2));width:0;transition:width 900ms cubic-bezier(.2,.9,.3,1)}

/* projects */
.projects-controls{display:flex;gap:.6rem;margin:1rem 0 1.2rem;flex-wrap:wrap}
.filter{background:transparent;border:1px solid rgba(255,255,255,0.03);color:var(--muted);padding:.45rem .7rem;border-radius:8px;cursor:pointer}
.filter.active{background:rgba(46,229,115,0.07);color:var(--text);border-color:rgba(46,229,115,0.12)}
.projects-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
.project-card{background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));padding:1rem;border-radius:10px}
.project-meta{color:var(--muted);font-size:.85rem;margin-top:.6rem}
.project-cta{margin-top:.8rem}
.open-project{background:transparent;border:1px solid rgba(255,255,255,0.04);color:var(--accent);padding:.4rem .6rem;border-radius:8px;cursor:pointer}

/* timeline & certs */
.timeline{display:flex;flex-direction:column;gap:1rem}
.timeline-item{display:flex;gap:1rem;align-items:flex-start}
.timeline time{min-width:110px;color:var(--muted);font-weight:700}

/* contact */
.contact-grid{display:grid;grid-template-columns:1fr 420px;gap:2rem;align-items:start}
.contact-info{list-style:none;padding:0;margin:0}
#contactForm{display:flex;flex-direction:column;gap:.6rem;background:rgba(255,255,255,0.02);padding:1rem;border-radius:12px}
#contactForm input,#contactForm textarea{background:transparent;border:1px solid rgba(255,255,255,0.04);padding:.6rem;border-radius:8px;color:var(--text)}
.form-actions{display:flex;gap:.6rem;align-items:center}

/* footer */
.site-footer{border-top:1px solid rgba(255,255,255,0.03);padding:1rem 0;margin-top:2rem}
.footer-inner{display:flex;justify-content:space-between;align-items:center;color:var(--muted)}

/* modal */
.modal{position:fixed;inset:0;background:rgba(2,6,10,0.72);display:none;place-items:center;padding:2rem}
.modal[aria-hidden="false"]{display:grid}
.modal-dialog{background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));padding:1.4rem;border-radius:12px;max-width:720px}
.modal-close{background:transparent;border:0;color:var(--muted);font-size:1.6rem;cursor:pointer;position:absolute;right:2rem;top:1.6rem}

/* responsive */
@media (max-width:1000px){
  .hero-grid{grid-template-columns:1fr 300px}
  .skills-grid{grid-template-columns:1fr 1fr}
  .projects-grid{grid-template-columns:repeat(2,1fr)}
  .contact-grid{grid-template-columns:1fr; }
}
@media (max-width:700px){
  .header-inner{padding:0.4rem 0.6rem}
  .nav{display:none}
  .menu-toggle{display:block}
  .hero-grid{grid-template-columns:1fr;gap:1.2rem}
  .projects-grid{grid-template-columns:1fr}
  .skills-grid{grid-template-columns:1fr}
  .about-grid{flex-direction:column}
  .brand-text{display:none}
  .modal-dialog{margin:1rem}
}

/* small helpers */
.hidden{display:none}
a{color:inherit}
