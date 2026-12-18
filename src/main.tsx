import { motion, useReducedMotion } from 'motion/react';
import { createRoot } from 'react-dom/client';
import phone from './assets/vastu-compass-phone.png';
import purpleMascot from './assets/purple-mountain-mascot.png';
import orangeMascot from './assets/orange-mascot.png';
import './styles.css';

const enter = (delay:number) => ({ initial:{opacity:0,y:28}, animate:{opacity:1,y:0}, transition:{delay,type:'spring' as const,stiffness:180,damping:16} });
function Logo(){return <a className="logo" href="#home" aria-label="Alpsmee Studios home"><span className="logo-art"><i className="mini-ray r1"/><i className="mini-ray r2"/><i className="mini-ray r3"/><b className="mini-coral"/><b className="mini-purple"><em/></b></span><span><strong>ALPSMEE</strong><small>STUDIOS</small></span></a>}
function Header(){return <motion.header className="header" {...enter(.05)}><Logo/><nav aria-label="Primary navigation"><a className="active" href="#home">Home</a><a href="#apps">Apps</a><a href="#games">Games</a><a href="#about">About</a></nav><a className="hello" href="mailto:alpsmee@gmail.com">Say hello<span>☀</span></a></motion.header>}
function Sun(){return <div className="sun-wrap"><motion.div className="sun" initial={{opacity:0,y:100,scale:.3}} animate={{opacity:1,y:0,scale:1}} transition={{delay:.3,type:'spring',stiffness:140,damping:11}}><i/><i/><b/></motion.div>{Array.from({length:8},(_,n)=><motion.span key={n} className={`sun-ray sr${n}`} initial={{scale:0,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:.6+n*.055,type:'spring',stiffness:250,damping:12}}/>)}</div>}
function AppIcon({kind}:{kind:'check'|'leaf'|'game'}){const delay=kind==='check'?.62:kind==='leaf'?.77:.92;return <motion.div className={`app-icon ${kind}`} initial={{opacity:0,scale:.45,y:80}} animate={{opacity:1,scale:1,y:0}} transition={{delay,type:'spring',stiffness:155,damping:13}} whileHover={{scale:1.08,y:-5}}>{kind==='check'&&<><b>✓</b><i/><b>✓</b><i/></>}{kind==='leaf'&&<span>♧</span>}{kind==='game'&&<><b>✚</b><i>●</i><em>●</em></>}</motion.div>}
function Cards(){const reduced=useReducedMotion();const cards=[['useful','Useful','apps'],['games','Games in','progress'],['vastu','Vastu','Compass']];return <section className="cards" id="apps">{cards.map(([tone,a,b],i)=><motion.a href={tone==='vastu'?'https://play.google.com/store/apps/details?id=com.aistudio.vastucompass.mkvq&pcampaignid=web_share':'#games'} target={tone==='vastu'?'_blank':undefined} rel="noreferrer" className={`card ${tone}`} key={tone} initial={{opacity:0,y:30,scale:.95}} animate={{opacity:1,y:0,scale:1}} transition={{delay:1.15+i*.16,type:'spring',stiffness:155,damping:15}} whileHover={reduced?{}:{y:-8,scale:1.02}}><strong>{a}<br/>{b}</strong><span className="card-art"/></motion.a>)}</section>}
function Hero(){return <section className="hero" id="home"><div className="background-shape yellow-shape"/><div className="background-shape pink-shape"/><Header/><div className="hero-copy"><motion.h1 initial="initial" animate="animate"><motion.span {...enter(.15)}>Apps that help.</motion.span><motion.span {...enter(.28)}>Games that</motion.span><motion.span {...enter(.41)}>sparkle.<i/></motion.span></motion.h1></div><div className="scene"><Sun/><AppIcon kind="check"/><AppIcon kind="leaf"/><AppIcon kind="game"/><motion.img className="phone-asset" src={phone} alt="Vastu Compass app on a phone" initial={{opacity:0,scale:.8,x:90,y:95,rotate:18}} animate={{opacity:1,scale:1,x:0,y:0,rotate:0}} transition={{delay:.72,type:'spring',stiffness:120,damping:14}}/><motion.img className="purple-mascot" src={purpleMascot} alt="Happy purple mountain mascot" initial={{opacity:0,y:150,scale:.75}} animate={{opacity:1,y:0,scale:1}} transition={{delay:.55,type:'spring',stiffness:130,damping:11}}/><motion.img className="orange-mascot" src={orangeMascot} alt="Happy orange mascot" initial={{opacity:0,y:150,scale:.72}} animate={{opacity:1,y:0,scale:1}} transition={{delay:1.02,type:'spring',stiffness:130,damping:11}}/><span className="sparkle s1">✦</span><span className="sparkle s2">✦</span><span className="confetti c1"/><span className="confetti c2"/><span className="confetti c3"/><div className="hills"/></div><Cards/></section>}
function Footer() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Alpsmee Studios</span>
      <a href="/vastu-compass/privacy-policy/">Vastu Compass Privacy Policy</a>
      <a href="mailto:alpsmee@gmail.com">alpsmee@gmail.com</a>
    </footer>
  );
}
function App(){return <><Hero/><section className="below" id="games">Useful apps and joyful games, made with curiosity.</section><section className="below" id="about">Alpsmee Studios</section><Footer/></>}
createRoot(document.getElementById('root')!).render(<App/>);
