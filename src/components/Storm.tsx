import {useEffect,useRef,useState} from 'react'
import * as THREE from 'three'

export default function Storm(){
  const ref=useRef<HTMLCanvasElement>(null)
  const [fallback,setFallback]=useState(false)
  useEffect(()=>{
    const c=ref.current
    if(!c)return
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){setFallback(true);return}
    const low=innerWidth<768||(navigator.hardwareConcurrency||4)<=4
    let r:THREE.WebGLRenderer
    try{r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:!low})}catch{setFallback(true);return}
    r.setPixelRatio(Math.min(devicePixelRatio,low?1.5:2))
    const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(50,1,.1,50)
    cam.position.z=10
    const mat=(color:string,opacity:number)=>new THREE.MeshBasicMaterial({color,transparent:true,opacity,blending:THREE.AdditiveBlending,depthWrite:false})

    const ring=new THREE.Group()
    ring.add(new THREE.Mesh(new THREE.TorusGeometry(1.7,.08,4,8),mat('#1A8CFF',.55)))
    ring.add(new THREE.Mesh(new THREE.TorusGeometry(1.35,.015,4,8),mat('#7CC4FF',.8)))
    const s=new THREE.Shape()
    s.moveTo(.2,.9);s.lineTo(-.45,-.1);s.lineTo(0,-.1);s.lineTo(-.2,-.9);s.lineTo(.45,.15);s.lineTo(0,.15);s.closePath()
    const pupil=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:false}),mat('#00C8FF',.7))
    ring.add(pupil);scene.add(ring)

    const n=low?220:700, pos=new Float32Array(n*3)
    for(let i=0;i<n*3;i++)pos[i]=(Math.random()-.5)*(i%3===2?8:18)
    const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(pos,3))
    const dust=new THREE.Points(dg,new THREE.PointsMaterial({color:'#7CC4FF',size:.035,transparent:true,opacity:.7}))
    scene.add(dust)

    const bolt=new THREE.Group();scene.add(bolt)
    const mats=[mat('#EAF6FF',1),mat('#00C8FF',.35),mat('#1A8CFF',.12)]
    const jag=(a:THREE.Vector3,b:THREE.Vector3,d:number,k:number):THREE.Vector3[]=>{
      if(!k)return[a,b]
      const m=a.clone().lerp(b,.5);m.x+=(Math.random()-.5)*d;m.z+=(Math.random()-.5)*d*.5
      return[...jag(a,m,d/2,k-1),...jag(m,b,d/2,k-1).slice(1)]
    }
    const tube=(p:THREE.Vector3[],w:number)=>{
      const path=new THREE.CurvePath<THREE.Vector3>()
      for(let i=1;i<p.length;i++)path.add(new THREE.LineCurve3(p[i-1],p[i]))
      ;[1,3.5,9].forEach((m,i)=>bolt.add(new THREE.Mesh(new THREE.TubeGeometry(path,p.length*2,w*m,3),mats[i])))
    }
    const clear=()=>{bolt.children.forEach(o=>(o as THREE.Mesh).geometry.dispose());bolt.clear()}
    let glow=0
    const strike=()=>{
      clear()
      const x=(Math.random()-.5)*cam.aspect*8, z=-2-Math.random()*3
      const main=jag(new THREE.Vector3(x,7,z),new THREE.Vector3(x+(Math.random()-.5)*4,-5,z),3,5)
      tube(main,.018)
      for(let i=0;i<(low?2:4);i++){
        const a=main[6+Math.floor(Math.random()*20)]
        tube(jag(a,a.clone().add(new THREE.Vector3((Math.random()-.5)*5,-1-Math.random()*2,0)),1.2,3),.008)
      }
      glow=1
    }

    let mx=0,my=0,raf=0,last=-1e4,visible=true
    const move=(e:PointerEvent)=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}
    const resize=()=>{
      const w=c.clientWidth,h=c.clientHeight
      r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()
      const m=w<768
      ring.position.set(m?1.3:3.6,m?3.9:.4,m?-2:0);ring.scale.setScalar(m?.6:1)
    }
    const loop=(t:number)=>{
      raf=requestAnimationFrame(loop)
      if(!visible)return
      if(t>900&&t-last>(low?5000:3000)){last=t;strike()}
      glow*=.91
      const flick=glow*(.75+Math.random()*.25)
      mats[0].opacity=flick;mats[1].opacity=flick*.35;mats[2].opacity=flick*.12
      c.style.backgroundColor=`rgba(26,140,255,${glow*.07})`
      ring.rotation.y=Math.sin(t*.0005)*.4+scrollY*.003
      pupil.rotation.y=Math.sin(t*.0015)*.9
      dust.rotation.y=mx*.15+scrollY*.0002
      dust.position.y=(t*.00008)%1+my*.4
      r.render(scene,cam)
    }
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting});io.observe(c)
    const lost=()=>setFallback(true)
    addEventListener('pointermove',move,{passive:true});addEventListener('resize',resize)
    c.addEventListener('webglcontextlost',lost)
    resize();raf=requestAnimationFrame(loop)
    return()=>{
      cancelAnimationFrame(raf);io.disconnect();clear()
      removeEventListener('pointermove',move);removeEventListener('resize',resize)
      c.removeEventListener('webglcontextlost',lost);r.dispose()
    }
  },[])
  return<div className="storm" aria-hidden>
    <canvas ref={ref} style={{display:fallback?'none':'block'}}/>
    {fallback&&<svg viewBox="0 0 100 200" className="fallback"><path d="M70 0L48 55l14 6-30 58 13 5-25 76M48 55L20 90M45 124l30 30"/></svg>}
  </div>
}
