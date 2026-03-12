# TaskFlow — React + Laravel + MySQL
### Full Stack Task Manager

---

## Requirements

Make sure you have:
- ✅ **XAMPP** running (Apache + MySQL)
- ✅ **Composer** — https://getcomposer.org/Composer-Setup.exe
- ✅ **Node.js** — https://nodejs.org (LTS version)

---

## STEP 1 — Create MySQL Database

Open **phpMyAdmin** → http://localhost/phpmyadmin

Click the **SQL** tab and paste:

```sql
CREATE DATABASE taskflow CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Click **Go**. Done.

> **Note:** The app uses `root` with no password by default (XAMPP default).
> If your MySQL root has a password, edit `backend\.env` and set `DB_PASSWORD=yourpassword`

---

## STEP 2 — Setup Backend

Open **Command Prompt** in the `backend` folder:

```cmd
cd backend
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed
```

**If `php` is not recognized:**
1. Open Windows Search → "Environment Variables"
2. Click **Environment Variables** button
3. Under **System variables**, find **Path** and click **Edit**
4. Click **New** and add: `C:\xampp\php`
5. Click OK, close and reopen Command Prompt

---

## STEP 3 — Setup Frontend

Open a **new Command Prompt** in the `frontend` folder:

```cmd
cd frontend
npm install
```

---

## STEP 4 — Run the App

You need **two Command Prompt windows** open at the same time.

**Window 1 — Start Backend:**
```cmd
cd backend
php artisan serve
```
You should see: `Server running on http://127.0.0.1:8000`

**Window 2 — Start Frontend:**
```cmd
cd frontend
npm run dev
```
You should see: `Local: http://localhost:5173/`

**Open your browser:** http://localhost:5173 ✅

---

## API Endpoints

| Method | URL                        | What it does         |
|--------|----------------------------|----------------------|
| GET    | /api/tasks                 | List all tasks       |
| POST   | /api/tasks                 | Create a task        |
| GET    | /api/tasks/stats           | Get stats            |
| GET    | /api/tasks/{id}            | Get one task         |
| PUT    | /api/tasks/{id}            | Update a task        |
| DELETE | /api/tasks/{id}            | Delete a task        |
| PATCH  | /api/tasks/{id}/toggle     | Toggle complete      |

Test the API directly: http://localhost:8000/api/tasks

---

## Project Structure

```
taskflow/
├── README.md
│
├── backend/                         Laravel 11 API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   └── TaskController.php
│   │   │   └── Requests/
│   │   │       └── TaskRequest.php
│   │   └── Models/
│   │       └── Task.php
│   ├── bootstrap/
│   │   └── app.php
│   ├── config/
│   │   ├── app.php
│   │   ├── cors.php
│   │   └── database.php
│   ├── database/
│   │   ├── migrations/
│   │   │   └── 2024_01_01_000001_create_tasks_table.php
│   │   └── seeders/
│   │       ├── DatabaseSeeder.php
│   │       └── TaskSeeder.php
│   ├── public/
│   │   └── index.php
│   ├── routes/
│   │   └── api.php
│   ├── artisan
│   ├── composer.json
│   └── .env.example
│
└── frontend/                        React 18 + Vite
    ├── src/
    │   ├── api/
    │   │   └── tasks.js
    │   ├── components/
    │   │   ├── Filters.jsx
    │   │   ├── StatsBar.jsx
    │   │   ├── TaskCard.jsx
    │   │   └── TaskModal.jsx
    │   ├── hooks/
    │   │   └── useTasks.js
    │   ├── pages/
    │   │   └── Dashboard.jsx
    │   ├── styles/
    │   │   └── app.css
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## Troubleshooting

| Problem | Solution |
|---|---|
| `php` not recognized | Add `C:\xampp\php` to Windows PATH (see Step 2) |
| `composer` not found | Download Composer installer from getcomposer.org |
| `npm` not found | Install Node.js from nodejs.org |
| DB error: Access denied | Edit `backend\.env` and set correct DB_USERNAME/DB_PASSWORD |
| DB error: Unknown database | Run the SQL in Step 1 to create the database |
| Port 8000 busy | Run `php artisan serve --port=8080` and change vite proxy target too |
| CORS error in browser | Make sure `php artisan serve` is running, check `config/cors.php` |
| White screen / console errors | Check the browser console; ensure both terminals are running |
