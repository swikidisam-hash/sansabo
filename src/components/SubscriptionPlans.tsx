import { useState } from 'react';
export default function SubscriptionPlans() {
 const [selected,setSelected]=useState('');
 const plans=[
  {role:'Utilisateur',price:'$1',features:['Espace personnel','Accès aux services disponibles','Gestion du profil et des préférences']},
  {role:'Prestataire',price:'$5',features:['Espace professionnel','Profil et disponibilités','Outils professionnels activés'],featured:true},
  {role:'Hôpital / établissement',price:'$20',features:['Espace établissement','Gestion des services et équipes','Outils administratifs activés']}
 ];
 return <section className="panel-block subscription-section" id="abonnements">
  <span className="eyebrow subtle">Tarification transparente</span><h2>Un abonnement mensuel. Aucun autre frais SANSABO.</h2>
  <p className="subscription-intro">Tarifs fixes par type de compte : aucun frais d’inscription, d’activation, de mise en service, de commission ou de paiement supplémentaire ne sera ajouté au montant mensuel. Les éventuels frais du prestataire de paiement ne seront pas refacturés séparément à l’abonné.</p>
  <div className="subscription-grid">{plans.map(plan=><article className={plan.featured?'subscription-card featured':'subscription-card'} key={plan.role}>
   {plan.featured&&<span className="plan-ribbon">Professionnel</span>}<h3>{plan.role}</h3><div className="plan-price">{plan.price}<small>/ mois</small></div><ul>{plan.features.map(f=><li key={f}>{f}</li>)}</ul>
   <button className={plan.featured?'primary-sos':'secondary-button'} onClick={()=>setSelected(plan.role)}>Choisir ce forfait</button>
  </article>)}</div>
  {selected&&<p className="plan-selection" role="status">Forfait sélectionné : <strong>{selected}</strong>. Le paiement sera activé après configuration et vérification de la passerelle de paiement.</p>}
  <small className="pricing-note">Les tarifs sont définis. Aucun prélèvement réel n’est activé tant que le prestataire de paiement et les tests de paiement ne sont pas configurés.</small>
 </section>;
}
