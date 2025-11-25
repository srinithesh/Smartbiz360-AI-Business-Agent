# How to Install and Start PostgreSQL on macOS

Since you have **Homebrew** installed, this is very easy!

## 1. Install PostgreSQL
Run this command in your terminal:
```bash
brew install postgresql
```

## 2. Start the Database Service
Start the database so it runs in the background:
```bash
brew services start postgresql
```

## 3. Create the Database
Create the specific database for this project:
```bash
createdb smartbiz360
```

## 4. Verify
Check if you can connect:
```bash
psql postgres
```
(Type `\q` to exit)

## 5. Update Configuration (If needed)
By default, Homebrew installs Postgres with:
- **User**: `srinithesh` (your system username)
- **Password**: (none)
- **Database**: `postgres`

So you might need to update your `backend/.env` file to:
```env
DATABASE_URL=postgresql://srinithesh@localhost:5432/smartbiz360
```
(Replace `srinithesh` with your actual username if different)
