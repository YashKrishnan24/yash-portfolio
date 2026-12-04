import React,{useState,useRef,useEffect} from 'react';
import{createRoot}from'react-dom/client';
import{AnimatePresence,MotionConfig,motion,useReducedMotion,useScroll}from'framer-motion';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-700.css';
import './style.css';
import{projects,groups}from'./data';
import {Background,Contact,Footer} from './Personal';
import{Landscape}from'./Landscape';

const github='https://github.com/YashKrishnan24';
function Preview({p,index}){
 const [step,setStep]=useState(0);
 return <div className="preview" style={{'--paper':p.color,'--print':p.ink}}>
 <div className="print-top"><span>{p.type}</span><span>Workflow study</span></div>
 <div className="print-art" aria-hidden="true"><div className={'symbol symbol'+index} data-step={step}>{Array.from({length:13},(_,i)=><i key={i} style={{'--i':i}}/>)}</div></div>
 <div className="print-bottom"><div className="flex gap-2 flex-wrap">{p.steps.map((v,i)=><button key={v} aria-pressed={step===i} onClick={()=>setStep(i)}>{v}</button>)}</div><p aria-live="polite">{p.captions[step]}</p></div></div>
}
function App(){
 const [index,setIndex]=useState(0),[group,setGroup]=useState(0),[dawn,setDawn]=useState(false),[menu,setMenu]=useState(false);
 const reduced=useReducedMotion(),{scrollYProgress}=useScroll(), start=useRef(null);
 const p=projects[index],g=groups[group];
 useEffect(()=>{
  if (!window.IntersectionObserver) return;
  const elements=document.querySelectorAll('.profile-grid article, .sectionhead, .stackgrid, .contact-poster h2');
  const observer=new IntersectionObserver(entries=>{
   for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('entered-view');
    observer.unobserve(entry.target);
   }
  },{threshold:0.12});
  elements.forEach(element=>observer.observe(element));
  return ()=>observer.disconnect();
 },[]);
 function shift(d){setIndex(i=>(i+d+projects.length)%projects.length);}
 function beginSwipe(e){
  if(!e.isPrimary || e.button!==0 || e.target.closest('a,button,summary,details'))return;
  start.current=[e.clientX,e.clientY];
  e.currentTarget.setPointerCapture(e.pointerId);
 }
 function endSwipe(e){if(!start.current)return;const dx=e.clientX-start.current[0],dy=e.clientY-start.current[1];start.current=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.4)shift(dx<0?1:-1);}
 function jumpProject(i){setIndex(i);document.querySelector('#projects').scrollIntoView({behavior:reduced?'instant':'smooth'});}
 return <MotionConfig reducedMotion="user"><motion.div className="progress" style={{scaleX:scrollYProgress}}/><a className="skip" href="#main">Skip to content</a>
 <header><div className="wrap bar"><a href="#main" className="brand"><span className="monogram">YK</span>Yash Krishnan</a><button className="menubtn" aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>Menu</button><nav id="navigation" className={menu?'open':''} onClick={()=>setMenu(false)}>{['Background','Projects','Stack','Contact'].map(n=><a key={n} href={'#'+n.toLowerCase()}>{n}</a>)}</nav><a className="resume" href="./resume.html" aria-label="Preview résumé">Résumé</a></div></header>
 <main id="main"><section className="hero"><Landscape dawn={dawn} reduced={reduced}/><div className="shade"/><div className="wrap hero-in"><motion.div initial={reduced?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.55}}><p className="kicker"><i/> Full-stack developer · Dehradun, India</p><h1>Hi, I’m<br/><em>Yash Krishnan.</em></h1><p className="lead">A B.Tech CSE undergraduate with a passion for cricket and technology, I enjoy solving problems both on and off the field. Whether it's building software or leading a cricket team, I thrive on challenges, strategic thinking, and continuous improvement.</p><div className="hero-projects" role="group" aria-label="Featured projects">
 {projects.map((project,i)=><a key={project.name} href="#projects" onClick={()=>setIndex(i)} style={{'--accent':project.color}}>
 <strong>{project.name}</strong><span>{project.type}</span></a>)}
 </div></motion.div></div><button className="scene" onClick={()=>setDawn(!dawn)} aria-label={'Switch scene to '+(dawn?'dusk':'dawn')}><span aria-hidden="true">◐</span> {dawn?'Dawn':'Dusk'} scene</button></section>
 <Background/>
 <section id="projects" className="wrap section"><div className="sectionhead"><div><p className="over">Project gallery</p><h2>Inside the builds<span>.</span></h2></div><p className="instruction">Swipe or select a project</p></div>
 <div className="selectors" aria-label="Choose a project">{projects.map((obj,i)=><button aria-pressed={i===index} onClick={()=>setIndex(i)} key={obj.name}>{obj.name}</button>)}</div>
 <div className="gallery" tabIndex="0" role="region" aria-label="Project gallery. Use left and right arrow keys to change projects." onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();shift(e.key==='ArrowRight'?1:-1);}}} onPointerDown={beginSwipe} onPointerCancel={()=>{start.current=null}} onPointerUp={endSwipe}>
 <AnimatePresence mode="wait" initial={false}><motion.article key={index} initial={{opacity:0,x:reduced?0:12}} animate={{opacity:1,x:0}} exit={{opacity:0}} transition={{duration:reduced?0:.16}} className="card"><Preview p={p} index={index}/><div className="copy"><p className="over">{p.type}</p><h3>{p.name}</h3><h4>{p.title}</h4><p>{p.description}</p><div className="chips">{p.stack.map(x=><span key={x}>{x}</span>)}</div><details><summary>Engineering decisions</summary><p>{p.decision}</p></details><div className="actions">{p.demo&&<a className="darkbutton" href={p.demo}>Live demo</a>}<a className="underline underline-offset-4" href={github+'/'+p.repo}>Source code</a></div></div></motion.article></AnimatePresence></div>
 <div className="pager"><span aria-live="polite">{String(index+1).padStart(2,'0')} / 03 · {p.name}</span><div><button onClick={()=>shift(-1)}>Previous</button><button onClick={()=>shift(1)}>Next</button></div></div></section>
 <section id="stack" className="stack"><div className="wrap section"><p className="over">Technical stack</p><h2>Tools in practice<span>.</span></h2><div className="stackgrid"><div className="layers">{groups.map((item,i)=><button key={item.name} aria-pressed={i===group} onClick={()=>setGroup(i)}>{item.name}<span aria-hidden="true">{i===group?'−':'+'}</span></button>)}</div><motion.div key={group} initial={{opacity:.4}} animate={{opacity:1}} className="stackdetail"><div className="chips">{g.tools.map(tool=><span key={tool}>{tool}</span>)}</div><p>{g.body}</p><button onClick={()=>jumpProject(g.project)}>Explore {projects[g.project].name}</button></motion.div></div></div></section>
 <Contact/></main><Footer/></MotionConfig>
}
createRoot(document.querySelector('#root')).render(<App/>);
