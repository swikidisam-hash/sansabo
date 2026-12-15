import { useState } from 'react';
const stages = [
 {name:'Inconnu',title:'Une surprise vous attend',text:'Explorez SANSABO et découvrez ce qui peut simplifier votre parcours santé.',symbol:'?'},
 {name:'Révélation',title:'Votre avantage se révèle',text:'Un espace santé organisé, des services accessibles et un tarif mensuel annoncé clairement.',symbol:'✦'},
 {name:'Célébration',title:'Bienvenue dans la communauté',text:'Votre parcours commence. Votre récompense est un badge de bienvenue symbolique.',symbol:'★'}
];
export default function RewardJourney(){const [stage,setStage]=useState(0);const item=stages[stage];return <section className="reward-journey panel-block"><span className="eyebrow subtle">Parcours récompense · 3 actes</span><div className="reward-content"><div className="icon-3d reward-symbol">{item.symbol}</div><div><span className="reward-stage">{stage+1} / 3 · {item.name}</span><h2>{item.title}</h2><p>{item.text}</p></div></div><div className="reward-actions">{stage>0&&<button className="ghost-button" onClick={()=>setStage(s=>s-1)}>Retour</button>}<button className="secondary-button" onClick={()=>setStage(s=>(s+1)%3)}>{stage===2?'Recommencer':'Découvrir la suite'}</button></div></section>}
