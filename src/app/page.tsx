'use client'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount } from 'wagmi'
import { useState } from 'react'

const WORKS = [
  { id:1, title:"Fintech Mobile App", cat:"UI/UX Design", verified:true, score:9.4, emoji:"🏦", likes:142 },
  { id:2, title:"E-commerce Website", cat:"Web Design", verified:true, score:8.8, emoji:"🛒", likes:98 },
  { id:3, title:"Brand Identity", cat:"Branding", verified:true, score:9.1, emoji:"✨", likes:211 },
  { id:4, title:"NFT Marketplace UI", cat:"Web3 Design", verified:false, score:0, emoji:"🎨", likes:67 },
]

const BADGES = [
  { id:1, name:"Verified Creator", icon:"✓", earned:true },
  { id:2, name:"Top Designer", icon:"🏆", earned:true },
  { id:3, name:"Web3 Pioneer", icon:"⛓", earned:true },
  { id:4, name:"Century Club", icon:"💯", earned:false },
]

const S: any = {
  app: { minHeight:'100vh', background:'#04060F', color:'#ECF0FF', fontFamily:'sans-serif' },
  sidebar: { width:200, minHeight:'100vh', background:'#080D1C', borderRight:'1px solid rgba(255,215,0,0.12)', position:'fixed' as const, top:0, left:0, bottom:0, display:'flex', flexDirection:'column' as const },
  logo: { padding:'18px 14px', borderBottom:'1px solid rgba(255,215,0,0.12)', fontWeight:900, fontSize:13, color:'#FFD700', letterSpacing:'.1em' },
  nav: { flex:1, padding:'10px 8px' },
  navItem: (active:boolean) => ({ display:'flex', alignItems:'center', gap:8, padding:'9px 10px', borderRadius:7, cursor:'pointer', color: active ? '#FFD700' : '#6B7494', background: active ? 'rgba(255,215,0,0.09)' : 'transparent', marginBottom:2, fontSize:13, fontWeight:500, border:'none', width:'100%', textAlign:'left' as const }),
  main: { marginLeft:200 },
  topbar: { height:56, background:'#080D1C', borderBottom:'1px solid rgba(255,215,0,0.12)', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 20px', position:'sticky' as const, top:0, zIndex:50 },
  page: { padding:22 },
  grid4: { display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:20 },
  grid2: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 },
  grid3: { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 },
  stat: { background:'#0C1226', border:'1px solid rgba(255,255,255,0.06)', borderRadius:10, padding:'13px 16px' },
  statN: { fontFamily:'monospace', fontSize:24, fontWeight:700, color:'#FFD700' },
  statL: { fontSize:10, color:'#6B7494', textTransform:'uppercase' as const, letterSpacing:'.1em', marginTop:3 },
  statD: { fontSize:11, color:'#00DFA2', marginTop:5 },
  card: { background:'#080D1C', border:'1px solid rgba(255,255,255,0.06)', borderRadius:11, padding:15 },
  cardG: { background:'#080D1C', border:'1px solid rgba(255,215,0,0.12)', borderRadius:11, padding:15 },
  btn: { display:'inline-flex', alignItems:'center', gap:6, padding:'8px 14px', borderRadius:8, fontWeight:600, cursor:'pointer', border:'none', fontSize:13 },
  btnGold: { background:'linear-gradient(135deg,#FFD700,#E6B800)', color:'#000' },
  btnOutline: { background:'transparent', border:'1px solid rgba(255,215,0,0.2)', color:'#ECF0FF' },
  wcard: { background:'#080D1C', border:'1px solid rgba(255,255,255,0.06)', borderRadius:11, overflow:'hidden', cursor:'pointer' },
  wthumb: { height:110, background:'#0C1226', display:'grid', placeItems:'center', fontSize:36, position:'relative' as const },
  tag: (green:boolean) => ({ display:'inline-flex', padding:'2px 7px', borderRadius:20, fontSize:9, fontWeight:700, fontFamily:'monospace', background: green ? 'rgba(0,223,162,0.1)' : 'rgba(255,215,0,0.08)', color: green ? '#00DFA2' : '#FFD700', border: `1px solid ${green ? 'rgba(0,223,162,0.22)' : 'rgba(255,215,0,0.22)'}` }),
  inp: { width:'100%', background:'#0C1226', border:'1px solid rgba(255,255,255,0.08)', borderRadius:8, padding:'9px 12px', color:'#ECF0FF', fontSize:13, outline:'none', boxSizing:'border-box' as const },
  connect: { minHeight:'100vh', background:'#04060F', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column' as const },
}

export default function Home() {
  const { address, isConnected } = useAccount()
  const [page, setPage] = useState('dashboard')

  const short = address ? address.slice(0,6)+'...'+address.slice(-4) : ''

  const nav = [
    {id:'dashboard',icon:'⬡',label:'Dashboard'},
    {id:'works',icon:'⬜',label:'My Works'},
    {id:'upload',icon:'↑',label:'Upload'},
    {id:'badges',icon:'◈',label:'Badges'},
    {id:'explore',icon:'⊕',label:'Explore'},
    {id:'jobs',icon:'◇',label:'Jobs'},
  ]

  if (!isConnected) return (
    <div style={S.connect}>
      <div style={{fontSize:56,marginBottom:12}}>⛓</div>
      <div style={{fontFamily:'monospace',color:'#FFD700',fontSize:28,fontWeight:900,marginBottom:6,letterSpacing:'.06em'}}>PROOF OF WORK</div>
      <div style={{color:'#6B7494',marginBottom:28,fontSize:13}}>Verified Today. Recognized Forever.</div>
      <ConnectButton />
    </div>
  )

  return (
    <div style={S.app}>
      {/* SIDEBAR */}
      <div style={S.sidebar}>
        <div style={S.logo}>⛓ PROOF OF WORK</div>
        <nav style={S.nav}>
          {nav.map(n => (
            <button key={n.id} style={S.navItem(page===n.id)} onClick={()=>setPage(n.id)}>
              <span>{n.icon}</span>{n.label}
            </button>
          ))}
        </nav>
        <div style={{padding:12,borderTop:'1px solid rgba(255,215,0,0.1)'}}>
          <div style={{fontSize:9,color:'#6B7494',fontFamily:'monospace',marginBottom:3}}>CONNECTED</div>
          <div style={{fontSize:11,color:'#FFD700',fontFamily:'monospace'}}>{short}</div>
        </div>
      </div>

      {/* MAIN */}
      <div style={S.main}>
        <div style={S.topbar}>
          <div style={{fontWeight:700,fontSize:16}}>{nav.find(n=>n.id===page)?.label}</div>
          <div style={{display:'flex',alignItems:'center',gap:10}}>
            <span style={{fontSize:10,color:'#00DFA2',fontFamily:'monospace'}}>● LIVE</span>
            <ConnectButton showBalance={false} chainStatus="none" />
          </div>
        </div>

        <div style={S.page}>
          {/* DASHBOARD */}
          {page==='dashboard' && <>
            <div style={{marginBottom:20}}>
              <div style={{fontSize:20,fontWeight:700}}>Welcome, <span style={{color:'#FFD700',fontFamily:'monospace'}}>{short}</span> 👋</div>
              <div style={{fontSize:12,color:'#6B7494',marginTop:5}}>Keep building. Keep proving.</div>
            </div>
            <div style={S.grid4}>
              {[['12','Verified Works','+2 this month'],['8','Badges','+1 this week'],['24','Verifications','all time'],['9.4','Score','Top 5%']].map(([n,l,d],i)=>(
                <div key={i} style={S.stat}><div style={S.statN}>{n}</div><div style={S.statL}>{l}</div><div style={S.statD}>{d}</div></div>
              ))}
            </div>
            <div style={S.grid2}>
              <div>
                <div style={{fontWeight:700,fontSize:15,marginBottom:12}}>Recent Works</div>
                {WORKS.slice(0,3).map(w=>(
                  <div key={w.id} style={{...S.card,display:'flex',alignItems:'center',gap:10,marginBottom:8,padding:'10px 12px'}}>
                    <span style={{fontSize:22}}>{w.emoji}</span>
                    <div style={{flex:1}}><div style={{fontWeight:600,fontSize:13}}>{w.title}</div><div style={{fontSize:11,color:'#6B7494'}}>{w.cat}</div></div>
                    <span style={S.tag(w.verified)}>{w.verified?'VERIFIED':'PENDING'}</span>
                  </div>
                ))}
              </div>
              <div>
                <div style={{fontWeight:700,fontSize:15,marginBottom:12}}>Onchain Status</div>
                <div style={S.cardG}>
                  <div style={{fontSize:10,color:'#6B7494',marginBottom:8,textTransform:'uppercase',letterSpacing:'.1em'}}>Contract</div>
                  <div style={{fontFamily:'monospace',fontSize:10,color:'#FFD700',wordBreak:'break-all'}}>0x1a2b3c...abcdef12</div>
                  <div style={{height:1,background:'rgba(255,215,0,0.1)',margin:'12px 0'}}/>
                  <div style={S.grid3}>
                    {[['12','Proofs'],['12','IPFS'],['7','Nodes']].map(([n,l],i)=>(
                      <div key={i} style={{textAlign:'center'}}><div style={{fontFamily:'monospace',fontSize:16,fontWeight:700,color:'#FFD700'}}>{n}</div><div style={{fontSize:10,color:'#6B7494'}}>{l}</div></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>}

          {/* WORKS */}
          {page==='works' && <>
            <div style={{fontWeight:700,fontSize:15,marginBottom:16}}>My Works</div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))',gap:13}}>
              {WORKS.map(w=>(
                <div key={w.id} style={S.wcard}>
                  <div style={S.wthumb}>{w.emoji}
                    <span style={{...S.tag(w.verified),position:'absolute',top:8,right:8}}>{w.verified?'✓ VERIFIED':'PENDING'}</span>
                  </div>
                  <div style={{padding:12}}>
                    <div style={{fontWeight:700,fontSize:13,marginBottom:3}}>{w.title}</div>
                    <div style={{fontSize:11,color:'#6B7494',marginBottom:8}}>{w.cat}</div>
                    <div style={{display:'flex',justifyContent:'space-between',fontSize:11}}>
                      <span style={{color:'#FFD700',fontFamily:'monospace'}}>{w.verified?`Score: ${w.score}`:'In review'}</span>
                      <span style={{color:'#6B7494'}}>❤ {w.likes}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>}

          {/* UPLOAD */}
          {page==='upload' && <>
            <div style={{fontWeight:700,fontSize:15,marginBottom:16}}>Upload Work</div>
            <div style={{maxWidth:540}}>
              <div style={{border:'2px dashed rgba(255,215,0,0.2)',borderRadius:11,padding:32,textAlign:'center',marginBottom:16,cursor:'pointer'}}>
                <div style={{fontSize:32,marginBottom:8}}>📁</div>
                <div style={{fontWeight:600,marginBottom:4}}>Drop files here or click to browse</div>
                <div style={{fontSize:12,color:'#6B7494'}}>Images · Videos · PDFs · Figma · Certificates</div>
              </div>
              <div style={{marginBottom:12}}><label style={{fontSize:10,color:'#6B7494',textTransform:'uppercase',letterSpacing:'.08em',display:'block',marginBottom:5}}>Project Title *</label><input style={S.inp} placeholder="e.g. Fintech Mobile App"/></div>
              <div style={{marginBottom:12}}><label style={{fontSize:10,color:'#6B7494',textTransform:'uppercase',letterSpacing:'.08em',display:'block',marginBottom:5}}>Category</label>
                <select style={S.inp}>{['UI/UX Design','Web Design','Branding','Development','Web3'].map(c=><option key={c}>{c}</option>)}</select>
              </div>
              <div style={{marginBottom:16}}><label style={{fontSize:10,color:'#6B7494',textTransform:'uppercase',letterSpacing:'.08em',display:'block',marginBottom:5}}>Description</label><textarea style={{...S.inp,resize:'vertical'}} rows={4} placeholder="Describe your work..."/></div>
              <button style={{...S.btn,...S.btnGold,width:'100%',justifyContent:'center',padding:13}}>↑ Submit for Verification</button>
            </div>
          </>}

          {/* BADGES */}
          {page==='badges' && <>
            <div style={{fontWeight:700,fontSize:15,marginBottom:16}}>Badges & NFTs</div>
            <div style={S.grid3}>
              {BADGES.map(b=>(
                <div key={b.id} style={{...S.cardG,textAlign:'center',opacity:b.earned?1:0.35}}>
                  <div style={{fontSize:28,marginBottom:8}}>{b.icon}</div>
                  <div style={{fontWeight:700,fontSize:13,marginBottom:4,color:b.earned?'#FFD700':'#6B7494'}}>{b.name}</div>
                  <div style={{fontSize:9,fontFamily:'monospace',color:b.earned?'#00DFA2':'#6B7494',marginBottom:10}}>{b.earned?'● EARNED':'○ LOCKED'}</div>
                  {b.earned && <button style={{...S.btn,...S.btnOutline,width:'100%',justifyContent:'center',fontSize:11}}>Mint as NFT</button>}
                </div>
              ))}
            </div>
          </>}

          {/* EXPLORE */}
          {page==='explore' && <>
            <div style={{fontWeight:700,fontSize:15,marginBottom:12}}>Explore Verified Work</div>
            <input style={{...S.inp,marginBottom:16}} placeholder="Search by title or category..."/>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))',gap:13}}>
              {WORKS.map(w=>(
                <div key={w.id} style={S.wcard}>
                  <div style={S.wthumb}>{w.emoji}<span style={{...S.tag(w.verified),position:'absolute',top:8,right:8}}>{w.verified?'✓ VERIFIED':'PENDING'}</span></div>
                  <div style={{padding:12}}><div style={{fontWeight:700,fontSize:13}}>{w.title}</div><div style={{fontSize:11,color:'#6B7494'}}>{w.cat}</div></div>
                </div>
              ))}
            </div>
          </>}

          {/* JOBS */}
          {page==='jobs' && <>
            <div style={{fontWeight:700,fontSize:15,marginBottom:16}}>Opportunities</div>
            {[{co:'Stripe',role:'Senior Product Designer',pay:'$140-180k',match:98},{co:'Coinbase',role:'Web3 UX Designer',pay:'$130-160k',match:94},{co:'OpenSea',role:'Lead Brand Designer',pay:'$120-150k',match:91}].map((j,i)=>(
              <div key={i} style={{...S.cardG,display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
                <div><div style={{fontWeight:700,fontSize:15,marginBottom:3}}>{j.role}</div><div style={{fontSize:12,color:'#6B7494'}}>{j.co}</div></div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontFamily:'monospace',color:'#FFD700',fontWeight:700,fontSize:13}}>{j.pay}</div>
                  <div style={{fontSize:11,color:'#00DFA2',margin:'3px 0'}}>{j.match}% match</div>
                  <button style={{...S.btn,...S.btnGold,fontSize:11,padding:'5px 12px'}}>Apply with Proof</button>
                </div>
              </div>
            ))}
          </>}
        </div>
      </div>
    </div>
  )
}