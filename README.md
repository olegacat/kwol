## Как запустить

### 1 вариант — всё в Docker

```bash
docker compose up --build
```

Фронт — http://localhost:5173, бэк — http://localhost:5000. База в контейнере, данные в томе `pgdata`.

### 2 вариант — только база в Docker, бэк и фронт локально

Докер не выключаешь: в нём крутится только Postgres. Бэкенд и фронт запускаешь на своей машине — сразу видишь изменения без пересборки образов.

1. **Оставить в Docker только базу.** Если сейчас подняты все контейнеры:
   ```bash
   docker compose stop backend frontend
   ```
   Будет работать только контейнер `kwoller_postgres`. На хосте он слушает порт **5433** (чтобы не конфликтовать с локальным Postgres на 5432).

2. **Бэкенд** — в папке `backend`:
   - Файл `.env` с одной строкой:
     ```
     DATABASE_URL="postgresql://postgres:postgres@localhost:5433/kwoller"
     ```
   - В терминале:
     ```bash
     cd backend
     pnpm install
     pnpm exec prisma generate
     pnpm start
     ```
   Сервер будет на http://localhost:5000.

3. **Фронтенд** — в **другом** терминале:
   ```bash
   cd frontend
   pnpm install
   pnpm dev
   ```
   Откроется http://localhost:5173.

Готово: база в Docker, бэк и фронт локально. Меняешь код — перезапуск только там, где правишь (на бэке — вручную перезапуск `pnpm start`, на фронте — Vite сам подхватит). 
