# Contracts (Mock-first)

Правило: пока бэкенда нет, `Frontend` читает данные из локальных моков с теми же полями. `Backend + DB` подключится позже, когда страницы будут собраны.

## Conventions
- Формат дат: ISO 8601 (`2026-12-28T10:00:00Z`)
- Ошибки: `{ "code": "string", "message": "string" }`

## Page 1: Matches / Overview (пример)
- Source (now): `src/mocks/matches.ts`
- Planned endpoint: `GET /api/matches`
- Response item:
  ```json
  {
    "id": "match-101",
    "title": "Skirmish #12",
    "status": "scheduled",
    "startsAt": "2026-12-30T18:00:00Z"
  }