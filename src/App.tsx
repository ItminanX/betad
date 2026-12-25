import {lazy,Suspense,useEffect,useRef,useState,type ReactNode,type PointerEvent} from 'react'
import {AnimatePresence,motion,useMotionValue,useSpring} from 'motion/react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Zap,X,Dumbbell,ScanLine,ScanFace,Bot,Shield} from 'lucide-react'
import SplitText from './reactbits/SplitText'
import ElectricBorder from './reactbits/ElectricBorder'
import ClickSpark from './reactbits/ClickSpark'
import {ScrollVelocity} from './reactbits/ScrollVelocity'
import DecryptedText from './reactbits/DecryptedText'
const Storm=lazy(()=>import('./components/Storm'))
const Sky=()=><Suspense fallback={null}><Sky/></Suspense>
const Eye=({t}:{t:string})=><span className="eye"><DecryptedText text={t} animateOn="view" sequential speed={24}/></span>
const H2=({t,center}:{t:string;center?:boolean})=><SplitText tag="h2" text={t} splitType="words, chars" effect="flip" accentColor="#00C8FF" delay={24} duration={.7} rootMargin="0px" textAlign={center?'center':'left'}/>
const Zap2=()=><svg className="zap" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden><path pathLength={1} d="M0 20H380L410 5 440 34 465 20H560L585 10 610 30 640 20H1000"/></svg>
import Form from './components/Form'
gsap.registerPlugin(ScrollTrigger)

const features=[
 [Dumbbell,'WORKOUTS','Progressive Overload','SET LOCK','Track sets (W/D/F), weight, reps & RIR with algorithmic overload targets. Includes an interactive 14-muscle Body Map, plate & warm-up ramp calculator, rest timer dock, CNS Saver mode, Session Mutator (30-min express / travel / joint saver), and an AI Workout Architect that generates 3 custom splits for your gear & joints.'],
 [ScanLine,'FUEL & SCAN','Precision Nutrition','AI VISION','Hit daily calories and protein effortlessly. AI Plate Vision photo scanning, Nutrition Label OCR, barcode scanning, natural-language Omni-Logger, hydration tracking, calorie smoothing, Fridge Swap, and a 1-Tap Student-Budget Grocery Optimizer.'],
 [ScanFace,'BIOMETRICS','Facial Architecture','68-PT HUD','68-point facial scan HUD with PSL scoring, unlockable ascension delta levers, personalized daily AM/PM routine protocols (plus MVD Essential 3 fallback), in-depth guides, and an Ascension Morph Studio (before/after comparison slider with privacy eye mask & proof stamp for face and physique).'],
 [Bot,'AI PROTOCOL','Coach Zero 2.0','THE ZERO','Context-aware AI coach plugged directly into your live lifts, macros, hydration, sleep, and looksmx plan. Switch between Stoic Commander, Sports Scientist, and 18+ Raw Mode. Includes daily briefings and 1-tap action chips (+0.5L Water, Log Shake, Enable CNS Saver).'],
 [Shield,'ACCOUNTABILITY','Iron Pacts & Telemetry','SQUAD LINK','Lock in 3–5 person accountability squads via invite code (or AI Trio mode) and fire Sparks to teammates. Protected by Streak Shield / MVD Protocol, heat-tier streaks (1–13d, 14–99d, 100d+), Bio-Charge daily recovery scores, empirical TDEE math, and 8×7 adherence heat grids.'],
] as const
const duties=[
 ['Run it daily','Actually log your workouts, meals, water, and routines inside the app like it’s your real protocol.'],
 ['Try to break it','Test the AI Food Scanner, Workout Architect, 68-pt Face Scan, and Coach Zero across edge cases.'],
 ['Call out friction','Flag bugs, slow flows, weird UI, or anything that feels clunky — brutally honest, zero sugarcoating.'],
 ['Stay in the founder loop','Drop quick feedback directly via Instagram DM (screenshots, voice notes, blunt takes).'],
 ['Help set the bar','Tell us what earns its place before the public launch.'],
]

function Mock({i}:{i:number}){
  const cells=(n:number)=>Array.from({length:n},(_,k)=><i key={k} style={{opacity:.25+((k*7)%10)/13,height:i===0?20+k*6:undefined}}/>)
  if(i===2)return<svg className="face" viewBox="0 0 100 80"><ellipse cx="50" cy="40" rx="24" ry="34"/><path d="M36 32h9M55 32h9M50 34v15M41 58q9 5 18 0M26 40h48"/></svg>
  if(i===3)return<div className="chips">{['+0.5L Water','Log Shake','Enable CNS Saver'].map(x=><span key={x}>{x}</span>)}</div>
  return<div className={['bars','macro','','','heat'][i]} aria-hidden>{cells([8,3,0,0,56][i])}</div>
}
function Btn({children,onClick,className=''}:{children:ReactNode;onClick:()=>void;className?:string}){
  const x=useMotionValue(0),y=useMotionValue(0),sx=useSpring(x),sy=useSpring(y)
  return<motion.button className={`btn ${className}`} onClick={onClick} style={{x:sx,y:sy}} whileTap={{scale:.97}}
    onPointerMove={e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.12);y.set((e.clientY-r.top-r.height/2)*.2)}}
    onPointerLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.button>
}
const Mark=()=><svg width="14" height="18" viewBox="0 0 14 18" fill="#FFD60A" aria-hidden><path d="M9 0L0 10h5l-1 8 10-11H8z"/></svg>
const spot=(e:PointerEvent<HTMLElement>)=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--x',`${e.clientX-r.left}px`);e.currentTarget.style.setProperty('--y',`${e.clientY-r.top}px`)}

export default function App(){
  const formPage=location.pathname.replace(/\/$/,'')==='/form'
  const [open,setOpen]=useState(formPage) // /form opens with the application pop-up showing
  const root=useRef<HTMLDivElement>(null)
  const apply=()=>setOpen(true)

  useEffect(()=>{
    const mm=gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const q=gsap.utils.selector(root)
      const on=(trigger:Element,start='top 80%')=>({trigger,start,once:true})
      gsap.to('.progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}})
      gsap.to('.hero .wrap',{y:-60,opacity:0,scale:.94,ease:'none',scrollTrigger:{trigger:'.hero',start:'35% top',end:'bottom 15%',scrub:true}})
      gsap.from('.hero p,.hero .row,.scarcity',{y:30,opacity:0,duration:.7,delay:.8,stagger:.12,ease:'back.out(1.6)'})
      q('.zap path').forEach(el=>gsap.fromTo(el,{strokeDashoffset:1},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:el.closest('svg'),start:'top 95%',end:'top 50%',scrub:true}}))
      const some=(el:Element,sel:string,v:gsap.TweenVars)=>{const t=el.querySelectorAll(sel);if(t.length)gsap.from(t,v)}
      q('.card').forEach(el=>{
        some(el,'.bars i,.macro i',{scaleX:0,scaleY:0,transformOrigin:'left bottom',stagger:.06,ease:'back.out(2)',scrollTrigger:on(el,'top 70%')})
        some(el,'.heat i,.chips span',{scale:0,stagger:{amount:.7,from:'random'},ease:'back.out(2)',scrollTrigger:on(el,'top 70%')})
        some(el,'.face path,.face ellipse',{opacity:0,scale:1.4,transformOrigin:'center',stagger:.2,scrollTrigger:on(el,'top 70%')})
      })
      gsap.fromTo('.rail b',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.duties',start:'top 70%',end:'bottom 65%',scrub:true}})
      q('.duties li').forEach(el=>{
        gsap.from(el.children,{x:60,opacity:0,stagger:.08,duration:.6,ease:'back.out(1.4)',scrollTrigger:on(el,'top 82%')})
        ScrollTrigger.create({trigger:el,start:'top 68%',onEnter:()=>el.classList.add('lit'),onLeaveBack:()=>el.classList.remove('lit')})
      })
      const five=q('.five')[0],n={v:12}
      gsap.to(n,{v:5,duration:1.4,ease:'power3.out',onUpdate:()=>{five.textContent=String(Math.round(n.v)).padStart(2,'0')},scrollTrigger:on(five,'top 60%')})
      gsap.fromTo(five,{scale:.55,rotateX:35,transformPerspective:800},{scale:1.1,rotateX:-10,ease:'none',scrollTrigger:{trigger:'.scarce',scrub:true}})
      q('.perks>*').forEach((el,i)=>gsap.from(el,{rotateY:i?-55:55,x:i?60:-60,opacity:0,transformPerspective:900,duration:1,ease:'back.out(1.3)',scrollTrigger:on(el,'top 85%')}))
      gsap.from('.final .btn',{scale:.6,opacity:0,ease:'back.out(2.5)',scrollTrigger:on(q('.final')[0],'top 85%')})
      return()=>{five.textContent='05'}
    })
    const motionOk='(prefers-reduced-motion: no-preference)'
    mm.add(`${motionOk} and (min-width: 801px)`,()=>{
      gsap.utils.toArray<HTMLElement>('.card').forEach(el=>gsap.from(el,{y:90,rotateX:18,transformPerspective:900,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'top 62%',scrub:true}}))
    })
    mm.add(`${motionOk} and (max-width: 800px) and (min-height: 680px)`,()=>{
      const cards=gsap.utils.toArray<HTMLElement>('.card')
      ScrollTrigger.create({trigger:'.grid',start:'top bottom',end:'bottom top',onUpdate:()=>cards.forEach((el,i)=>{
        const next=cards[i+1];if(!next)return
        const gap=next.getBoundingClientRect().top-el.getBoundingClientRect().top
        const p=1-gsap.utils.clamp(0,1,(gap-14)/el.offsetHeight)
        gsap.set(el,{scale:1-p*.07,filter:`brightness(${1-p*.55})`,transformOrigin:'top center'})
      })})
    })
    return()=>mm.revert()
  },[])

  useEffect(()=>{
    if(!open)return
    const prev=document.activeElement as HTMLElement|null
    const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)}
    document.body.style.overflow='hidden';addEventListener('keydown',key)
    return()=>{document.body.style.overflow='';removeEventListener('keydown',key);prev?.focus()}
  },[open])

  const brand=<a className="brand" href="/"><Mark/>GAINMAXXING</a>

  return<ClickSpark sparkColor={['#00C8FF','#EAF6FF','#FFD60A']} sparkCount={10} sparkRadius={30} glow={6}><div ref={root}>
    <div className="progress" aria-hidden/><div className="ignite" aria-hidden><svg viewBox="0 0 100 200"><path pathLength={1} d="M68 0L40 80h22L30 200"/></svg></div>
    <header className="top">{brand}<button className="outline" onClick={apply}>APPLY · 5 SPOTS</button></header>
    <main>
      <section className="hero"><Storm/><div className="wrap">
        <Eye t="PRIVATE BETA · FOUNDING COHORT"/>
        <h1><SplitText tag="span" text="STOP GUESSING." trigger="load" splitType="words, chars" effect="flip" accentColor="#00C8FF" delay={30} duration={.8} textAlign="left"/><SplitText tag="span" text="ASCEND WITH DATA." trigger="load" splitType="words, chars" effect="flip" accentColor="#00C8FF" delay={30} duration={.8} textAlign="left"/></h1>
        <p>Training, nutrition, facial biometrics, and an AI coach that actually knows your numbers — engineered into one dark, ruthless system.</p>
        <div className="row"><Btn className="sweep" onClick={apply}><Zap size={18} strokeWidth={1.5}/>I WANT TO BETA TEST</Btn><a className="ghost" href="#system">Explore the app ↓</a></div>
        <div className="scarcity"><i/>ONLY 5 SPOTS OPEN · FOUNDING COHORT</div>
      </div></section>

      <div className="ticker" aria-hidden><ScrollVelocity texts={['PROGRESSIVE OVERLOAD','AI PLATE VISION · COACH ZERO','68-PT SCAN · IRON PACTS']} velocity={35} numCopies={6} separator={<Mark/>} gap={24} skewWithVelocity={5} outlineAlternate color="#F4F7FF"/></div>

      <section id="system" className="wrap"><Eye t="01 · INSIDE GAINMAXXING"/><H2 t="ONE APP. EVERY LEVER."/>
        <div className="grid">{features.map(([Icon,k,title,tag,copy],i)=>
          <article className="card" key={k} onPointerMove={spot}>
            <div className="meta"><span className="eye">0{i+1} · {k}</span><em>{tag}</em></div>
            <Mock i={i}/><h3><Icon size={22} strokeWidth={1.5}/>{title}</h3><p>{copy}</p>
          </article>)}</div>
      </section>

      <Zap2/><section className="scarce"><div className="five" aria-hidden>05</div><div className="wrap">
        <Eye t="PRIVATE ACCESS"/><H2 t="NOT FOR EVERYONE. ONLY FIVE."/>
        <p>We’re not opening a 10,000-person waitlist. We’re hand-picking <b>5 founding beta testers</b> to run GainMAXXING hard, push every feature in real life, and shape it directly with the founder before public release.</p>
      </div></section>

      <section className="wrap"><Eye t="02 · WHAT WE EXPECT"/><H2 t="FIVE JOBS. REAL FEEDBACK."/>
        <div className="duties"><div className="rail"><b/></div><ol>{duties.map(([t,d])=><li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></div>
      </section>

      <section className="wrap"><Eye t="03 · THE REWARD"/><H2 t="EARLY BLOOD. PERMANENT STATUS."/>
        <div className="perks">
          <article className="perk"><span className="eye spark">6 MONTHS FREE ACCESS</span><div className="num">6 MO</div><h3>Full Free Access at Launch</h3><p>When GainMAXXING officially drops, you get half a year of complete, unrestricted access — every pro tool, AI scan, and Coach Zero mode unlocked. On us.</p></article>
          <ElectricBorder color="#FFD60A" borderRadius={14} speed={.7} chaos={.8} thickness={1.5}><article className="perk gold"><span className="eye spark">EXCLUSIVE LEGACY BADGE</span>
            <svg className="badge" viewBox="0 0 200 220" role="img" aria-label="Legacy Beta badge, 1 of 5">
              <defs><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2B3750"/><stop offset=".5" stopColor="#080A10"/><stop offset="1" stopColor="#1A2130"/></linearGradient><clipPath id="h"><path d="M100 6l88 52v104l-88 52-88-52V58z"/></clipPath></defs>
              <path d="M100 6l88 52v104l-88 52-88-52V58z" fill="url(#m)" stroke="#FFD60A" strokeWidth="3"/>
              <path d="M100 22l74 44v88l-74 44-74-44V66z" fill="none" stroke="#FFB800" opacity=".5"/>
              <path d="M112 45L76 100h20l-6 40 36-55h-21z" fill="#FFE76A"/>
              <text x="100" y="164">LEGACY BETA</text><text x="100" y="184">1 OF 5</text>
              <g clipPath="url(#h)"><rect className="sheen" x="-80" y="0" width="40" height="220" fill="#fff" opacity=".16"/></g>
            </svg>
            <h3>Legacy Beta Tester Badge</h3><p>Permanently etched onto your in-app profile. <b>Only five people in the entire world will ever hold this badge.</b> When the wave hits, everyone knows you were here first.</p></article></ElectricBorder>
        </div>
      </section>

      <Zap2/><section className="final wrap"><H2 center t="Five slots. One shot to be early."/><Btn onClick={apply}><Zap size={18} strokeWidth={1.5}/>I WANT TO BETA TEST</Btn></section>
    </main>
    <footer className="wrap"><div>{brand}<span>Private Beta · Founding Cohort of 5</span></div><p>We only ask for your Instagram handle to DM your invite link. No spam, no emails sold.</p></footer>

    <AnimatePresence>{open&&
      <motion.div className="scrim" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={e=>{if(e.target===e.currentTarget)setOpen(false)}}>
        <motion.div className="panel" role="dialog" aria-modal="true" aria-label="Beta application" initial={{y:80}} animate={{y:0}} exit={{y:80}} transition={{type:'spring',damping:24,stiffness:260}}>
          <motion.div className="flash" initial={{scaleX:0,opacity:1}} animate={{scaleX:1,opacity:.4}}/>
          <button className="close" aria-label="Close" autoFocus onClick={()=>setOpen(false)}><X strokeWidth={1.5}/></button>
          <Form onDone={()=>setOpen(false)}/>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  </div></ClickSpark>
}
