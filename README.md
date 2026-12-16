# Umoja Community — Week 1

A NestJS REST API starter for the Umoja Community project. This assignment includes the design document and an in-memory Communities module.

## Requirements

- Node.js 18 or later
- npm
- (Optional) Nest CLI: `npm install -g @nestjs/cli`

## Install and run

From this project directory:

```bash
npm install
npm run start:dev
```

The API uses the global `/api` prefix and runs by default at `http://localhost:3000`.

## Endpoints

| Method | URL | Description |
|---|---|---|
| GET | `/api/communities` | List all communities |
| GET | `/api/communities?search=climate` | Search community names (case-insensitive) |
| GET | `/api/communities/:id` | Get one community; returns 404 if absent |
| POST | `/api/communities` | Create a community |

Example request:

```bash
curl -X POST http://localhost:3000/api/communities \
  -H "Content-Type: application/json" \
  -d '{"name":"Climate Action","description":"A group for local climate initiatives","type":"interest"}'
```

Example list/search:

```bash
curl "http://localhost:3000/api/communities"
curl "http://localhost:3000/api/communities?search=climate"
```

## Tests

```bash
npm test
```

The service and controller have unit tests. The project also includes an e2e test configuration and a sample HTTP-level test.

## Important note about storage

Communities are stored in an array inside `CommunitiesService`. Data is intentionally temporary and is cleared when the server restarts. In Week 2, storage can be replaced with MongoDB while keeping the controller contract unchanged.

See [`docs/design.md`](docs/design.md) for the architecture and domain design.
