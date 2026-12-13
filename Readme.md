# Working Uber

## Run with Docker

Install Docker Desktop, then from this directory create a local environment file:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and replace `JWT_SECRET` with a long, random value. Build and start
the frontend, backend, and MongoDB:

```powershell
docker compose up --build
```

Open the frontend at <http://localhost:8080>. The Express API is also available
at <http://localhost:3000>, and requests to `/users/`, `/user/`, and `/captain/` from the
frontend are proxied to it. MongoDB data persists in the `mongo-data` Docker
volume.

To stop the services, press Ctrl+C and run:

```powershell
docker compose down
```

To also delete the stored MongoDB data, run `docker compose down -v`.

The images can be built without starting the services using:

```powershell
docker compose build
```