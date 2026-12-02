# Back-office DAPI

L’application web du back-office s’authentifie auprès de `dapi-back` avec une table de comptes dédiée, `user_bo`. Ces comptes sont séparés des utilisateurs du front-office. Les jetons utilisent la même signature HS256 et la même durée de validité que ceux du front-office, mais une audience distincte empêche leur utilisation sur les routes protégées de l’autre espace.

## Lancement en local

1. Démarrez `dapi-back` avec sa base de données configurée et appliquez la migration `user_bo` (voir le README du backend).
2. Dans le `.env` du backend, définissez `BACKOFFICE_SETUP_SECRET` avec un nouveau secret aléatoire d’au moins 32 caractères. Ne réutilisez pas `JWT_SECRET`.
3. Créez le premier compte de back-office avec la requête ci-dessous, puis retirez `BACKOFFICE_SETUP_SECRET` de l’environnement du backend.
4. Copiez `.env.example` vers `.env`, puis définissez `VITE_API_URL` avec l’URL du backend (par défaut `http://localhost:3000`).
5. Vérifiez que `CORS_ORIGIN` côté backend autorise l’adresse du back-office, puis lancez `npm install` et `npm run dev`.

Créer le premier compte après le démarrage du backend :

```powershell
Invoke-RestMethod -Method Post -Uri 'http://localhost:3000/auth/backoffice/setup' `
  -ContentType 'application/json' `
  -Body '{"setupSecret":"VOTRE_SECRET_DE_CONFIGURATION","username":"Admin","email":"admin@example.com","password":"mot-de-passe-d-au-moins-8-caracteres"}'
```

Cette route ne crée un compte que lorsque la table `user_bo` est vide. Il n’existe pas d’inscription publique pour les comptes du back-office ; les comptes suivants doivent être créés par un processus d’administration de confiance.

L’application se connecte avec `POST /auth/backoffice/login`, conserve le jeton d’accès dans le stockage local du navigateur et l’envoie comme jeton Bearer à `GET /auth/backoffice/me`. Le tableau de bord restaure la session après actualisation et propose la déconnexion.
