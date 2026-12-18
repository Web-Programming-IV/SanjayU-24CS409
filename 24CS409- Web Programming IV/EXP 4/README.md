# Experiment 4: Express and MongoDB CRUD

## Aim
Create an Express REST API that performs CRUD operations on MongoDB using Mongoose.

## API routes
- `GET /api/foods`
- `GET /api/foods/:id`
- `POST /api/foods`
- `PUT /api/foods/:id`
- `DELETE /api/foods/:id`

## Run
```powershell
npm install
Copy-Item .env.example .env
npm run dev
```
Start MongoDB locally or set `MONGODB_URI` in `.env`.
