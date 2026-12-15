# Abonnements SANSABO

## Tarifs fixes

| Profil | Prix mensuel | Prix stocké |
|---|---:|---:|
| Utilisateur / patient | 1 USD | 100 cents |
| Prestataire de santé | 5 USD | 500 cents |
| Hôpital / établissement | 20 USD | 2 000 cents |

Les prix sont mensuels et fixes. Aucun frais d'inscription, d'activation, de mise en service, de commission ou de paiement ne sera ajouté au prix mensuel. Les éventuels frais du prestataire de paiement seront supportés par SANSABO et ne seront pas refacturés séparément à l'abonné. Ne pas ajouter de frais cachés ni de majoration.

## Architecture

La migration `supabase/migrations/20261215010000_subscription_billing.sql` crée :
- le catalogue des forfaits et leurs prix de référence côté serveur ;
- les abonnements récurrents par compte ;
- les transactions de paiement ;
- les politiques RLS pour que chaque utilisateur ne lise que ses propres abonnements et transactions.

Le navigateur ne doit jamais choisir le montant final à débiter. Le backend doit relire le tarif dans `subscription_plans` et créer la demande de paiement à partir de ce prix.

## À configurer avant encaissement réel

1. Choisir et contractualiser le prestataire de paiement compatible avec les marchés de lancement.
2. Configurer ses identifiants dans les secrets serveur / Supabase Edge Functions, jamais dans le code public.
3. Créer une fonction serveur de création de paiement et une fonction webhook vérifiant la signature du prestataire.
4. N'activer un abonnement qu'après confirmation serveur d'un paiement réussi.
5. Gérer renouvellement, échec, annulation, remboursement et reçus.
6. Tester les scénarios de paiement en environnement sandbox avant tout encaissement réel.

Aucun paiement réel n'est activé par cette migration. Les clés, contrats et webhooks du prestataire ne sont pas encore configurés. Le code client ne doit jamais prétendre qu'un paiement est effectué.
