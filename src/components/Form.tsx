import {useState, type FormEvent} from 'react'
import {motion} from 'motion/react'
import {Zap, Check, Loader2} from 'lucide-react'
import {BETA_FORM} from '../config/betaForm'

export default function Form({onDone}:{onDone:()=>void}) {
  const [name,setName]=useState(''), [ig,setIg]=useState(''), [bot,setBot]=useState('')
  const [err,setErr]=useState(''), [fail,setFail]=useState('')
  const [state,setState]=useState<'idle'|'busy'|'done'>('idle')
  const handle=ig.replace(/\s/g,'').replace(/^@+/,'')

  async function submit(e:FormEvent){
    e.preventDefault()
    if(state==='busy')return
    setFail('')
    if(!/^[a-zA-Z0-9._]{1,30}$/.test(handle)){
      setErr(handle?'Use letters, numbers, periods or underscores (30 max).':'Enter your Instagram handle.');return
    }
    if(!BETA_FORM.accessKey){
      console.warn('[dev] Set VITE_WEB3FORMS_ACCESS_KEY to receive applications.')
      setFail('Applications are not switched on yet. Please try again later.');return
    }
    setState('busy')
    try{
      const res=await fetch(BETA_FORM.endpoint,{method:'POST',
        headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({access_key:BETA_FORM.accessKey,
          subject:`New GainMAXXING Beta Tester Application (@${handle})`,
          from_name:'GainMAXXING Beta Site',name:name.trim()||'Not provided',
          instagram:`@${handle}`,botcheck:bot})})
      const json=await res.json()
      if(!res.ok||!json.success)throw new Error()
      setState('done')
    }catch{setState('idle');setFail('Your application did not send. Check your connection and retry.')}
  }

  if(state==='done')return(
    <div className="done" role="status">
      <div className="burst">{Array.from({length:12},(_,i)=>(
        <motion.i key={i} style={{rotate:i*30,background:i%2?'#FFD60A':'#00C8FF'}}
          initial={{opacity:1,y:0}} animate={{opacity:0,y:-90}} transition={{duration:.8,ease:'easeOut'}}/>))}
        <motion.span className="seal" initial={{scale:0}} animate={{scale:1}} transition={{type:'spring',delay:.2}}><Check size={38} strokeWidth={1.5}/></motion.span>
      </div>
      <h2>APPLICATION RECEIVED.</h2>
      <p>You’re in the queue for the 5 founding spots. Keep an eye on your Instagram DMs for <b>@{handle}</b> — if selected, I’ll send your private beta link and instructions directly.</p>
      <button className="btn" onClick={onDone}>Back to site</button>
    </div>)

  return(
    <form onSubmit={submit} noValidate>
      <span className="eye">APPLY · 5 SPOTS ONLY</span>
      <h2>Claim Your Spot.</h2>
      <p>Drop your Instagram so I can personally DM you the private beta link and instructions.</p>
      <label>Name<span className="well"><input value={name} onChange={e=>setName(e.target.value)} placeholder="What should I call you? (optional)" autoComplete="name" maxLength={80}/></span></label>
      <label>Instagram Handle<span className="well"><input value={ig} onChange={e=>{setIg(e.target.value.replace(/\s/g,''));setErr('')}} placeholder="@yourhandle" autoCapitalize="none" autoCorrect="off" spellCheck={false} aria-invalid={!!err} required/></span></label>
      {err&&<small className="err" role="alert">{err}</small>}
      <input name="botcheck" value={bot} onChange={e=>setBot(e.target.value)} style={{display:'none'}} tabIndex={-1} autoComplete="off"/>
      {fail&&<div className="banner" role="alert">{fail}</div>}
      <button className="btn sweep" disabled={state==='busy'}>
        {state==='busy'?<><Loader2 className="spin" strokeWidth={1.5}/> SENDING</>:<><Zap size={18} strokeWidth={1.5}/> {fail?'RETRY':'SUBMIT APPLICATION'}</>}
      </button>
      {state==='busy'&&<svg className="arc" viewBox="0 0 300 30"><motion.path d="M0 15L40 5 70 22 115 8 150 26 190 6 225 20 260 9 300 15" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:.5,repeat:Infinity}}/></svg>}
      {import.meta.env.DEV&&<button type="button" className="dev" onClick={()=>setState('done')}>Dev only: preview confirmation</button>}
    </form>)
}
