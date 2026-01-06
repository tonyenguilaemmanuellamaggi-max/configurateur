# 📋 GUIDE COMPLET DE TEST - ConfigurateurPC API

## 🚀 PRÉ-REQUIS

```powershell
# Terminal 1 - Démarrer l'API
cd C:\work\Api_node\configurateur-pc-project\api
npm run dev

# Terminal 2 - Démarrer le BackOffice (optionnel pour tester la React App)
cd C:\work\Api_node\configurateur-pc-project\backoffice
npm start
```

L'API sera accessible à :
- **http://localhost:5000** (API)
- **http://localhost:5000/api-docs** (Documentation Swagger)
- **http://localhost:3000** (BackOffice React - optionnel)

---

## 1️⃣ TESTER LES UTILISATEURS

### ✅ ÉTAPE 1 : Enregistrer un nouvel utilisateur

Allez sur http://localhost:5000/api-docs

Trouvez la section **Users** → **POST /api/users/register**

Cliquez sur "Try it out"

Entrez le JSON suivant :

```json
{
  "name": "Jean Dupont",
  "email": "jean@example.com",
  "password": "SecurePass123!"
}
```

Cliquez sur **Execute** → Vous devez voir **201 Created** ✓

---

### ✅ ÉTAPE 2 : Se connecter et récupérer le TOKEN

Trouvez **POST /api/users/login**

Cliquez sur "Try it out"

Entrez :

```json
{
  "email": "jean@example.com",
  "password": "SecurePass123!"
}
```

Cliquez sur **Execute**

**IMPORTANT** : Copiez le token reçu (chaîne longue commençant par "eyJ...")

Exemple de réponse :
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3ODk4YzU0ZjAwZjRhYjJjZjc2NDQ4MCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzM2MTYzMDAwLCJleHAiOjE3MzYxNjY2MDB9.abc..."
}
```

---

### ✅ ÉTAPE 3 : Autoriser les requêtes suivantes

En haut à droite de Swagger, cliquez sur le bouton vert **"Authorize"**

Collez votre token comme :
```
Bearer [VOTRE_TOKEN]
```

(incluez le mot "Bearer " devant)

Cliquez sur **Authorize** ✓

---

### ✅ ÉTAPE 4 : Récupérer votre profil

Trouvez **GET /api/users/me**

Cliquez sur "Try it out" → **Execute**

Vous verrez votre profil utilisateur sans le mot de passe ✓

---

## 2️⃣ CRÉER UN ADMINISTRATEUR (pour tester les opérations admin)

Réenregistrez-vous avec un autre email :

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "AdminPass123!"
}
```

⚠️ **IMPORTANT** : Maintenant vous devez modifier manuellement dans MongoDB pour donner le rôle admin :

```javascript
// Dans MongoDB Atlas ou Compass, modifiez :
{
  email: "admin@example.com"
}

// Changez le rôle :
{
  role: "admin"  // Au lieu de "user"
}
```

Puis connectez-vous avec ce compte et récupérez son token pour les opérations admin.

---

## 3️⃣ TESTER LES CATÉGORIES

### ✅ GET - Lister les catégories

Trouvez **GET /api/categories**

Cliquez sur "Try it out" → **Execute**

Vous verrez une liste vide au début (normal, pas encore de catégories) ✓

---

## 4️⃣ TESTER LES COMPOSANTS

### ✅ POST - Créer un composant (admin)

**ASSUREZ-VOUS D'ÊTRE CONNECTÉ EN ADMIN ET AUTORISÉ AVEC LE TOKEN**

Trouvez **POST /api/components**

Cliquez sur "Try it out"

Entrez :

```json
{
  "category": "CPU",
  "brand": "Intel",
  "title": "Core i9-13900K",
  "description": "Processeur haute performance pour gaming et création",
  "model": "i9-13900K",
  "specs": {
    "cores": 24,
    "threads": 32,
    "frequency": "3.0 GHz",
    "tdp": "125W"
  },
  "image": "https://example.com/cpu.jpg"
}
```

Cliquez sur **Execute** → Vous devez voir **201 Created** ✓

Copiez l'ID reçu pour les opérations suivantes.

---

### ✅ Créer d'autres composants

Répétez l'étape précédente avec :

**GPU - NVIDIA RTX 4090**
```json
{
  "category": "GPU",
  "brand": "NVIDIA",
  "title": "GeForce RTX 4090",
  "description": "Meilleure carte graphique du marché",
  "model": "RTX 4090",
  "specs": {
    "memory": "24GB GDDR6X",
    "cudaCores": 16384,
    "frequency": "2.5 GHz"
  },
  "image": "https://example.com/gpu.jpg"
}
```

**RAM - Corsair Vengeance**
```json
{
  "category": "RAM",
  "brand": "Corsair",
  "title": "Vengeance DDR5 32GB",
  "description": "Mémoire rapide et stable",
  "model": "CMK32GX5M2B6000C30",
  "specs": {
    "capacity": "32GB",
    "type": "DDR5",
    "frequency": "6000MHz"
  },
  "image": "https://example.com/ram.jpg"
}
```

---

### ✅ GET - Lister tous les composants

Trouvez **GET /api/components**

Cliquez sur "Try it out" → **Execute**

Vous verrez vos composants créés ✓

---

### ✅ GET - Détails d'un composant

Trouvez **GET /api/components/{id}**

Entrez l'ID que vous avez copié précédemment

Cliquez sur **Execute** → Vous verrez tous les détails ✓

---

### ✅ PUT - Modifier un composant (admin)

Trouvez **PUT /api/components/{id}**

Entrez l'ID

Modifiez quelque chose :
```json
{
  "brand": "Intel Updated",
  "title": "Core i9-14900K"
}
```

Cliquez sur **Execute** ✓

---

### ✅ DELETE - Supprimer un composant (admin)

Trouvez **DELETE /api/components/{id}**

Entrez l'ID

Cliquez sur **Execute** → Vous devez voir **204 No Content** ✓

---

## 5️⃣ TESTER LES PARTENAIRES

### ✅ POST - Créer un partenaire (admin)

Trouvez **POST /api/partners**

Entrez :

```json
{
  "name": "Amazon France",
  "url": "https://amazon.fr",
  "affiliationDetails": {
    "commissionRate": "5%",
    "conditions": "Livraison gratuite pour les commandes > 50€"
  }
}
```

Cliquez sur **Execute** → **201 Created** ✓

Créez un deuxième partenaire :

```json
{
  "name": "LDLC",
  "url": "https://ldlc.com",
  "affiliationDetails": {
    "commissionRate": "3%",
    "conditions": "Expert en informatique depuis 20 ans"
  }
}
```

---

### ✅ GET - Lister les partenaires

Trouvez **GET /api/partners**

Cliquez sur **Execute** → Vous verrez vos partenaires ✓

---

## 6️⃣ TESTER LES PRIX

### ✅ POST - Ajouter un prix

Trouvez **POST /api/prices**

Vous avez besoin des IDs des composants et partenaires (copiés précédemment)

Entrez :

```json
{
  "componentId": "[ID_DU_CPU]",
  "partnerId": "[ID_AMAZON]",
  "price": 599.99
}
```

Cliquez sur **Execute** → **201 Created** ✓

Créez d'autres prix :

```json
{
  "componentId": "[ID_GPU]",
  "partnerId": "[ID_AMAZON]",
  "price": 1899.99
}
```

```json
{
  "componentId": "[ID_RAM]",
  "partnerId": "[ID_LDLC]",
  "price": 249.99
}
```

---

### ✅ GET - Lister tous les prix

Trouvez **GET /api/prices**

Cliquez sur **Execute** ✓

---

## 7️⃣ TESTER LES CONFIGURATIONS

### ✅ POST - Créer une configuration

Trouvez **POST /api/configurations**

(Vous devez être connecté en tant qu'utilisateur)

Entrez :

```json
{
  "name": "Gaming PC 2024",
  "components": ["[ID_CPU]", "[ID_GPU]", "[ID_RAM]"]
}
```

Cliquez sur **Execute** → **201 Created** ✓

Copiez l'ID reçu.

---

### ✅ GET - Lister mes configurations

Trouvez **GET /api/configurations**

Cliquez sur **Execute** → Vous verrez vos configurations ✓

---

### ✅ GET - Détails d'une configuration

Trouvez **GET /api/configurations/{id}**

Entrez l'ID

Cliquez sur **Execute** ✓

---

### ✅ PUT - Modifier une configuration

Trouvez **PUT /api/configurations/{id}**

Entrez l'ID

Modifiez :

```json
{
  "name": "Gaming PC Pro 2024",
  "components": ["[ID_CPU]", "[ID_GPU]"]
}
```

Cliquez sur **Execute** ✓

---

### ✅ GET - Exporter en PDF

Trouvez **GET /api/configurations/{id}/export**

Entrez l'ID

Cliquez sur **Execute** → Un PDF sera téléchargé ✓

---

### ✅ DELETE - Supprimer une configuration

Trouvez **DELETE /api/configurations/{id}**

Entrez l'ID

Cliquez sur **Execute** → **204 No Content** ✓

---

## 8️⃣ TESTER AVEC POSTMAN (Alternative)

Si vous préférez une interface plus conviviale :

1. Téléchargez [Postman](https://www.postman.com/downloads/)
2. Créez une nouvelle collection
3. Importez le fichier swagger.yaml :
   - Click **Import** → **Link** → Copiez `http://localhost:5000/api-docs`

Ou créez les requêtes manuellement :

### Register
```
POST http://localhost:5000/api/users/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "TestPass123!"
}
```

### Login
```
POST http://localhost:5000/api/users/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "TestPass123!"
}
```

(Copiez le token reçu)

### Utiliser le token
Dans l'onglet **Headers**, ajoutez :
```
Authorization: Bearer [VOTRE_TOKEN]
```

---

## 9️⃣ EXÉCUTER LES TESTS AUTOMATIQUES

```powershell
cd C:\work\Api_node\configurateur-pc-project\api

# Exécuter tous les tests
npm test

# Tests avec couverture
npm test -- --coverage
```

---

## 🎯 RÉSUMÉ DE TOUS LES TESTS

| Opération | Endpoint | Méthode | Statut |
|-----------|----------|--------|--------|
| Enregistrement | `/api/users/register` | POST | 201 ✓ |
| Connexion | `/api/users/login` | POST | 200 ✓ |
| Profil | `/api/users/me` | GET | 200 ✓ |
| Lister catégories | `/api/categories` | GET | 200 ✓ |
| Créer composant | `/api/components` | POST | 201 ✓ |
| Lister composants | `/api/components` | GET | 200 ✓ |
| Détail composant | `/api/components/{id}` | GET | 200 ✓ |
| Modifier composant | `/api/components/{id}` | PUT | 200 ✓ |
| Supprimer composant | `/api/components/{id}` | DELETE | 204 ✓ |
| Créer partenaire | `/api/partners` | POST | 201 ✓ |
| Lister partenaires | `/api/partners` | GET | 200 ✓ |
| Créer prix | `/api/prices` | POST | 201 ✓ |
| Créer configuration | `/api/configurations` | POST | 201 ✓ |
| Lister configurations | `/api/configurations` | GET | 200 ✓ |
| Exporter PDF | `/api/configurations/{id}/export` | GET | 200 ✓ |
| Supprimer configuration | `/api/configurations/{id}` | DELETE | 204 ✓ |

---

## 🎨 TESTER LE BACKOFFICE REACT

Une fois les données créées dans l'API, allez à :

http://localhost:3000

Connectez-vous avec :
```
Email: admin@example.com
Password: AdminPass123!
```

Vous pourrez :
- ✓ Gérer les composants
- ✓ Gérer les utilisateurs
- ✓ Voir les configurations
- ✓ Gérer les partenaires

---

## ⚠️ ERREURS COURANTES

### "Cannot GET /"
→ C'est normal, vous devez aller à `/api-docs`

### "No token provided"
→ Vous avez oublié le token dans Authorization. Cliquez sur "Authorize" et entrez le token

### "Invalid credentials"
→ Email ou mot de passe incorrect

### "Admin only"
→ L'utilisateur n'est pas admin. Changez le rôle dans MongoDB

### "MongoDB connection failed"
→ Vérifiez votre `.env` et assurez-vous qu'Internet fonctionne

---

## 🏁 BRAVO ! 🎉

Vous venez de tester complètement l'API ConfigurateurPC !

Le projet est maintenant **100% fonctionnel** ✓
