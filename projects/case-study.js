fetch('../case-study-data.json').then(response=>{if(!response.ok)throw new Error('Project data is unavailable');return response.json()}).then(data=>{
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const project=data[document.body.dataset.project],root=document.getElementById('case-study-root');
if(!project||!root){root.innerHTML='<div class="case-wrap case-missing"><h1>This case study is unavailable.</h1><a href="../../#work">Back to selected work ↗</a></div>'}
else{
 document.title=project.title+' | Muhammad Waleed';
 const desc=document.querySelector('meta[name="description"]');if(desc)desc.content=project.intro;
 const canonical=document.querySelector('link[rel="canonical"]');if(canonical)canonical.href=location.href;
 const metrics=project.metrics?'<div class="case-metrics">'+project.metrics.map(([v,l])=>'<div><strong>'+esc(v)+'</strong><span>'+esc(l)+'</span></div>').join('')+'</div>':'';
 const note=project.note?'<aside class="case-note"><span>PROJECT BOUNDARY</span><p>'+esc(project.note)+'</p></aside>':'';
 const images=project.images?'<section class="case-visuals" aria-label="Project output samples">'+project.images.map(([src,alt],i)=>'<figure><img src="'+esc(src)+'" alt="'+esc(alt)+'" loading="lazy" decoding="async"><figcaption>REPOSITORY SAMPLE / 0'+(i+1)+'</figcaption></figure>').join('')+'</section>':'';
 const sections=project.sections.map(s=>'<section class="case-section"><span class="section-number">'+esc(s.label)+'</span><div><h2>'+esc(s.title)+'</h2><p>'+esc(s.body)+'</p>'+(s.points?'<ul>'+s.points.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+'</div></section>').join('');
 const source=project.repository?'<a class="case-source" href="'+esc(project.repository)+'" target="_blank" rel="noopener noreferrer">'+esc(project.source)+'</a>':'<span class="case-private">'+esc(project.source)+'</span>';
 root.innerHTML='<div class="case-wrap"><a class="case-back" href="../../#work">← Back to selected work</a><header class="case-hero"><div><span class="section-number">'+esc(project.number+' / '+project.category)+'</span><h1>'+esc(project.title)+'</h1><p>'+esc(project.intro)+'</p><div class="case-links">'+source+'</div></div></header>'+(project.metrics?'<section aria-label="Verified project measurements">'+metrics+note+'</section>':note)+'<div class="case-tags">'+project.technologies.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>'+images+'<div class="case-story">'+sections+'</div><nav class="case-end-nav" aria-label="Case study navigation"><a href="../../#work">← All selected work</a><a href="../../#contact">Discuss a project ↗</a></nav></div>';
}}).catch(()=>{const root=document.getElementById('case-study-root');if(root)root.innerHTML='<div class="case-wrap case-missing"><h1>Case study could not be loaded.</h1><a href="../../#work">Back to selected work ↗</a></div>'})

