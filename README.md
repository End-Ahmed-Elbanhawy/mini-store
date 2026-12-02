# Mini Store API

A REST API for a small online store, built with Node.js and Express.

## Features
- Authentication (register, login) with JWT
- Categories:
1. List -> all
2. Create -> Admin-only
- Products CRUD
1. Read -> all
2. Create -> Admin-only
3. Update -> Admin-only
4. Delete -> Admin-only
- Input validation and error handling

## Tech stack
Node.js, Express, MySQL, JWT

## Setup
1. git clone (https://github.com/End-Ahmed-Elbanhawy/mini-store.git)
2. npm install
3. Copy .env.example to .env and fill in the values
4. npm run db:reset
5. npm start

## Environment variables
PORT, DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD, JWT_SECRET

## Endpoints
| Method | Route | Access |
|---|---|---|
| POST | /v1/auth/register | Public |
| POST | /v1/auth/login | Public |
| GET | /v1/categories | Public |
| POST | /v1/categories | Admin |
| GET | /v1/products | Public |
| GET | /v1/products/:id | Public |
| POST | /v1/products | Admin |
| PUT | /v1/products/:id | Admin |
| DELETE | /v1/products/:id | Admin |

## Postman
Import the collection from /docs/postman_collection.json