# Stock App

Eine Full-Stack-Lagerverwaltung: Nutzer verwalten Firmen, Marken, Produkte, Einkäufe und Verkäufe. Der Lagerbestand wird bei jedem Einkauf und Verkauf automatisch angepasst und kann nie unter 0 fallen. Frontend (React) und Backend (Node.js/Express/MongoDB) liegen in diesem Repository.

- **Live-Demo:** https://my-stock-flame.vercel.app
- **API:** https://stock-app-zeta-liard.vercel.app

## Aufbau

| Ordner | Inhalt | Technik |
|---|---|---|
| [`frontend/`](frontend) | Oberfläche | React, Redux Toolkit, Material UI, MUI X DataGrid, Recharts, Formik/Yup, Axios |
| [`backend/`](backend) | REST-API | Node.js, Express, MongoDB, Mongoose |

## Features

- Registrieren, Anmelden, Abmelden
- Dashboard mit Kennzahlen (Umsatz, Gewinn, Einkäufe) und Verlaufsdiagramm
- Firmen, Marken und Produkte anlegen, bearbeiten und löschen
- Einkäufe erhöhen, Verkäufe verringern den Bestand automatisch
- Löschsperre: Was noch verwendet wird (z. B. eine Marke mit Produkten), kann nicht gelöscht werden
- Verständliche Fehlermeldungen, keine Technik-Details nach außen
- Modernes, responsives Design für Desktop und Handy

Beide Teile werden auf Vercel bereitgestellt.

## Lokal starten

```bash
git clone https://github.com/MuzafferKocak/stock-app.git
cd stock-app
```

**Backend:** Lege zuerst `backend/.env` an (wird nicht mitgeliefert, weil sie Passwörter enthält):

```env
HOST=127.0.0.1
PORT=8001
MONGODB=mongodb+srv://<benutzer>:<passwort>@<cluster>/<datenbank>
SECRET_KEY=<beliebiger geheimer Text>
PAGE_SIZE=100
CORS_ORIGIN=http://localhost:3000
```

```bash
cd backend
npm install
npm run seed:categories   # einmalig: Startliste der Kategorien
npm run dev
```

**Frontend** (in einem zweiten Terminal):

```bash
cd frontend
npm install
npm start
```

Das Frontend läuft unter http://localhost:3000 und nutzt das Backend unter `http://127.0.0.1:8001`.
