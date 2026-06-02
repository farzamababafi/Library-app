# Library App

A library management web app with a Django backend and a Next.js frontend.

## Description

This app provides a modern dashboard-style UI for managing books, authors, publishers, and orders. Key features include:

- User authentication (signup/signin)
- Book browsing and details
- Publisher and author listings with detail pages
- Shopping cart and order history
- REST API backend powered by Django REST Framework
- Docker-based local development setup

## Project structure

- `backend/`: Django application, API, models, serializers, and management commands
- `frontend/`: Next.js user interface and dashboard pages
- `images/`: app screenshot gallery used for this README
- `media/`: generated media assets for seeded entries

## Quick start

1. Ensure Docker is installed and running.
2. From the repository root:

```bash
cd /Users/farzam/Desktop/Library-app
docker compose down -v
docker compose up --build
```

3. Apply migrations if needed:

```bash
docker compose exec backend python manage.py migrate --noinput
```

4. Seed sample data (creates admin + publishers, authors, books, images, and transactions):

```bash
docker compose exec backend python manage.py seed_dummy_data --publishers 5 --authors-per-publisher 4 --books-per-author 5
```

5. Open the app:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`

### Default admin credentials

- Username: `admin`
- Password: `adminpass`

## Screenshots

The `images/` folder contains screenshots of the live app interface. These examples show the actual layout and pages used by the frontend.

- **Sign In screen**: ![images/Screenshot 2026-06-02 at 4.20.24 PM.png](images/Screenshot%202026-06-02%20at%204.20.24%E2%80%AFPM.png)
- **Books list**: ![images/Screenshot 2026-06-02 at 4.18.00 PM.png](images/Screenshot%202026-06-02%20at%204.18.00%E2%80%AFPM.png)
- **Book detail page**: ![images/Screenshot 2026-06-02 at 4.20.04 PM.png](images/Screenshot%202026-06-02%20at%204.20.04%E2%80%AFPM.png)
- **Authors list**: ![images/Screenshot 2026-06-02 at 4.17.31 PM.png](images/Screenshot%202026-06-02%20at%204.17.31%E2%80%AFPM.png)
- **Author detail page**: ![images/Screenshot 2026-06-02 at 4.19.35 PM.png](images/Screenshot%202026-06-02%20at%204.19.35%E2%80%AFPM.png)
- **Publishers list**: ![images/Screenshot 2026-06-02 at 4.17.37 PM.png](images/Screenshot%202026-06-02%20at%204.17.37%E2%80%AFPM.png)
- **Publisher detail page**: ![images/Screenshot 2026-06-02 at 4.19.46 PM.png](images/Screenshot%202026-06-02%20at%204.19.46%E2%80%AFPM.png)
- **Orders page**: ![images/Screenshot 2026-06-02 at 4.18.36 PM.png](images/Screenshot%202026-06-02%20at%204.18.36%E2%80%AFPM.png)
- **Cart page**: ![images/Screenshot 2026-06-02 at 4.18.04 PM.png](images/Screenshot%202026-06-02%20at%204.18.04%E2%80%AFPM.png)

## Notes

- The app uses Docker Compose and local volumes for the database and frontend dependencies.
- If Postgres already has an existing volume, `POSTGRES_DB` will not recreate the database. Use `docker compose down -v` to remove the volume and start fresh.
- The seeder generates placeholder images in the Django media directories (`media/publisher`, `media/author`, `media/book`).

## Useful commands

```bash
docker compose exec backend python manage.py createsuperuser
docker compose exec backend python manage.py loaddata <fixture.json>
docker compose exec backend python manage.py dumpdata api > api_fixture.json
```

## Contact

This is a personal project. For questions or help running the app, check the screenshots in `images/` and open an issue or message the maintainer.
