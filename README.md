# Assignment 2 — Tasks API (Express 5)

- **Student:** Иржанов Али
- **Group:** SE-2536
- **Variant:** tasks (same as Assignment 1)

## Run
- `npm install`
- `npm start`
- `npm run dev`

## Endpoints
- `GET /`
- `GET /api/tasks` (optional `?status=todo|doing|done`)
- `GET /api/tasks/:id`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Architecture
A request first receives an ID and passes through the logger before `express.json()` parses the body. The Express router mounts at `/api/tasks`, runs validation middleware before the controller, and delegates CRUD operations to `TasksModel`. `TasksModel` reads and writes `data/tasks.json` via `fs/promises` without touching `req` or `res`. Unknown paths hit `notFound`, and any thrown or async error is centralized in `errorHandler`.

## What Express Replaced from Assignment 1
1. Manual request body stream reading and JSON parsing (`express.json()`).
2. Hand-written URL/method dispatch (`express.Router()` and `router.route()`).
3. Manual status/header boilerplate (`res.status()`, `res.set()`, `res.json()`).
4. Ad-hoc error branches outside a single 4-argument error middleware.

## AI Usage
Used an AI assistant to scaffold the Express 5 MVC structure, PowerShell file-creation commands, and Postman collection; reviewed and verified manually.
