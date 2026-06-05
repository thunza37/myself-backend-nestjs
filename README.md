# myself-backend-nestjs

Personal portfolio backend for **Thun Akmonthip**. Single-admin app built with
**NestJS 11 + Mongoose (MongoDB)** with **Cloudinary** image hosting and
**JWT** auth protecting the backoffice.

## Stack

- NestJS 11 (Express platform)
- MongoDB via `@nestjs/mongoose`
- Cloudinary (image upload)
- Passport-JWT auth (single hardcoded admin from `.env`)
- `class-validator` / `class-transformer` DTO validation

## Project structure

```
src/
├── app.module.ts            # Root module: config, Mongo, feature modules
├── main.ts                  # /api prefix, ValidationPipe, CORS
├── seed.ts                  # `npm run seed` — Toon's profile + portfolios
├── common/
│   ├── schemas/localized-string.schema.ts   # { th, en } embedded doc
│   ├── dto/localized-string.dto.ts
│   └── transforms/parse-json.transform.ts    # multipart JSON field parsing
├── cloudinary/
│   ├── cloudinary.constants.ts   # folder names + DI token
│   ├── cloudinary.provider.ts    # configures the SDK from env
│   ├── cloudinary.service.ts     # upload / delete helpers
│   └── cloudinary.module.ts
├── auth/
│   ├── auth.controller.ts        # POST /api/auth/login
│   ├── auth.service.ts           # validates the single admin, signs JWT
│   ├── dto/login.dto.ts
│   ├── strategies/jwt.strategy.ts
│   ├── guards/jwt-auth.guard.ts  # @UseGuards(JwtAuthGuard)
│   └── auth.module.ts
├── profile/
│   ├── schemas/profile.schema.ts # localized bio, skills, education, contact
│   ├── dto/update-profile.dto.ts
│   ├── profile.controller.ts     # GET (public) / PUT (protected)
│   ├── profile.service.ts        # singleton document
│   └── profile.module.ts
└── portfolio/
    ├── schemas/portfolio.schema.ts
    ├── dto/{create,update}-portfolio.dto.ts
    ├── portfolio.controller.ts   # CRUD, cover + gallery upload
    ├── portfolio.service.ts
    └── portfolio.module.ts
```

## Environment

Copy `.env.example` to `.env` and fill in the values. Key variables:

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | Mongo connection string |
| `PORT` | HTTP port (default 3000) |
| `CLOUDINARY_*` | Cloudinary credentials |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | The single backoffice login |
| `JWT_SECRET` / `JWT_EXPIRES_IN` | Token signing |
| `CORS_ORIGINS` | Comma-separated allowed origins |

## Cloudinary folders

Uploads are organised into:

- `myself/profile` — profile avatar
- `myself/portfolios/covers` — portfolio cover images
- `myself/portfolios/galleries` — portfolio gallery images

## Running

```bash
npm install
npm run start:dev      # watch mode, http://localhost:3000/api
npm run seed           # (optional) populate profile + portfolios
npm run build          # type-check & compile
```

## API

All routes are prefixed with `/api`.

| Method | Path | Auth | Body |
| --- | --- | --- | --- |
| `GET` | `/api` | public | health check |
| `POST` | `/api/auth/login` | public | `{ username, password }` → `{ accessToken, user }` |
| `GET` | `/api/profile` | public | — |
| `PUT` | `/api/profile` | **JWT** | JSON profile (localized fields) |
| `POST` | `/api/profile/avatar` | **JWT** | multipart `image` → `{ avatarImage }` |
| `GET` | `/api/portfolios` | public | — |
| `GET` | `/api/portfolios/:id` | public | — |
| `POST` | `/api/portfolios` | **JWT** | multipart: `cover` (1) + `gallery` (≤20) + fields |
| `PUT` | `/api/portfolios/:id` | **JWT** | multipart (same as create) |
| `DELETE` | `/api/portfolios/:id` | **JWT** | — |

Protected routes require `Authorization: Bearer <token>`.

### Multipart fields

For portfolio create/update, localized & array fields are sent as JSON strings
(parsed automatically by the `ParseJson` transform), e.g.:

```
cover:       <file>
gallery:     <file>, <file>, ...
title:       {"th":"...","en":"..."}
description: {"th":"...","en":"..."}
techStacks:  ["ReactJS","Tailwind CSS"]
year:        2025
```

### Localized text format

Every translatable field is stored as:

```json
{ "th": "ข้อความภาษาไทย", "en": "English text" }
```
