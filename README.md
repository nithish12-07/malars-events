# S Malar's Events Supporters — Complete Public Business Website

**Tagline:** *We make your events delightful!*  
**Location:** Trichy, Tamil Nadu, India  
**Service Coverage:** All over Tamil Nadu  
**Phone / WhatsApp:** +91 7373502345  
**Email:** smalarsevents@gmail.com  

---

## Architecture Overview

A full-stack, mobile-first public business website built with **React + Vite + Tailwind CSS** (frontend) and **Django + Django REST Framework** (backend).

- **100% Public Visitor Access:** Ordinary visitors browse Home, About Us, Our Services, Service Details, Gallery, Contact Us, and the Public Customer Enquiry Form **without any login, registration, or authentication**.
- **Private Administrator Dashboard:** Only authorized administrators log into Django Admin (`/admin/`) to manage services, categories, gallery photographs, replace temporary sample images, update website copy, and review/update customer enquiries (`Pending`, `Contacted`, `Confirmed`, `Completed`, `Cancelled`).
- **Privacy Protection:** Customer enquiry records are never exposed on public endpoints (`GET /api/enquiries/` returns `405`, `/api/admin/...` requires `IsAdminUser`).
- **Exclusions Respected:** Stage decoration and catering / food preparation services are never advertised as company offerings.

---

## Project Structure

```text
S-Malars-Events-Supporters/
├── backend/
│   ├── config/                 # Django settings, URLs, WSGI/ASGI
│   ├── core/                   # WebsiteInformation, CustomerEnquiry, EnquiryService, SMTP alerts, seed command
│   ├── services/               # ServiceCategory, Service models, public & admin APIs
│   ├── gallery/                # GalleryCategory, GalleryImage models, public & admin APIs
│   ├── media/                  # Uploaded & sample photographs (services, gallery, site)
│   ├── static/
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── public/                 # robots.txt, sitemap.xml
│   ├── src/
│   │   ├── assets/images/
│   │   ├── components/         # Navbar, Footer, BrandLogo, ServiceCard, EnquiryForm, ImageWithFallback, FloatingContactButtons
│   │   ├── hooks/              # useSiteInfo, useDocumentTitle
│   │   ├── layouts/            # PublicLayout
│   │   ├── pages/              # Home, About, Services, ServiceDetail, Gallery, Contact, Enquiry, NotFound
│   │   ├── services/           # Axios API client (api.js)
│   │   └── styles/             # Tailwind CSS v4 theme & helpers
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
├── .gitignore
└── README.md
```

---

## Local Development Setup (Windows PowerShell)

### 1. Backend (Django + SQLite)

```powershell
cd S-Malars-Events-Supporters\backend
py -m venv venv
.\venv\Scripts\pip.exe install -r requirements.txt
Copy-Item .env.example .env
.\venv\Scripts\python.exe manage.py migrate
.\venv\Scripts\python.exe manage.py seed_initial_data
.\venv\Scripts\python.exe manage.py createsuperuser
.\venv\Scripts\python.exe manage.py runserver
```

- API base URL: `http://127.0.0.1:8000/api/`
- Private Django Admin Dashboard: `http://127.0.0.1:8000/admin/`

### 2. Frontend (React + Vite)

```powershell
cd S-Malars-Events-Supporters\frontend
npm install
Copy-Item .env.example .env
npm run dev
```

- Public Website: `http://localhost:5173/` (Vite proxies `/api` and `/media` to `http://127.0.0.1:8000` in development).

---

## Managing Real Photographs & Content (Django Admin)

1. Sign in to Django Admin (`/admin/`).
2. **Services & Gallery:** Initial photographs are clearly flagged as **Temporary Sample Photo** (`is_sample_image = True`).
3. To replace any temporary photograph with your real event photo:
   - Open the Service or Gallery Photograph in Django Admin.
   - Upload your photo (JPG, PNG, or WEBP, max 5 MB) in the `Image` field and click **Save**.
   - The `is_sample_image` badge automatically updates to **Custom Uploaded Photo**.
4. **Gallery Controls:** Add new photographs, edit titles/descriptions, assign categories, set `is_featured`, toggle `is_published`, reorder via `display_order`, or delete old images.
5. **Enquiries:** View all customer enquiries, filter by status (`Pending`, `Contacted`, `Confirmed`, `Completed`, `Cancelled`), add internal `admin_notes`, and update statuses directly.

---

## Production Deployment Guide (Public Hosting)

Recommended domain: `https://www.smalarsevents.com` (domain not yet confirmed purchased; configure DNS once purchased).

### A. Backend Hosting (Render / Railway / DigitalOcean / AWS EC2) + PostgreSQL

1. **Provision Managed PostgreSQL:** Create a PostgreSQL database and copy its `DATABASE_URL`.
2. **Install PostgreSQL Driver:** Add `psycopg[binary]>=3.2,<4.0` in your production environment (`pip install psycopg[binary]`).
3. **Set Production Environment Variables** on the backend host:
   ```env
   DJANGO_SECRET_KEY=<generate-50-char-random-secret>
   DJANGO_DEBUG=False
   DJANGO_ALLOWED_HOSTS=api.smalarsevents.com,www.smalarsevents.com,smalarsevents.com
   DATABASE_URL=postgres://USER:PASSWORD@HOST:5432/DBNAME
   CORS_ALLOWED_ORIGINS=https://www.smalarsevents.com,https://smalarsevents.com
   CSRF_TRUSTED_ORIGINS=https://www.smalarsevents.com,https://smalarsevents.com,https://api.smalarsevents.com
   SECURE_SSL_REDIRECT=True
   SESSION_COOKIE_SECURE=True
   CSRF_COOKIE_SECURE=True
   EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USE_TLS=True
   EMAIL_HOST_USER=smalarsevents@gmail.com
   EMAIL_HOST_PASSWORD=<gmail-app-password>
   DEFAULT_FROM_EMAIL=smalarsevents@gmail.com
   ENQUIRY_NOTIFICATION_EMAIL=smalarsevents@gmail.com
   ```
4. **Media Storage:** Mount a persistent volume at `/app/media` (or configure `django-storages` with AWS S3 / Cloudflare R2 / Cloudinary so uploaded photos persist across redeploys).
5. **Build & Start Commands:**
   ```bash
   pip install -r requirements.txt
   python manage.py collectstatic --noinput
   python manage.py migrate
   python manage.py seed_initial_data
   gunicorn config.wsgi:application --bind 0.0.0.0:$PORT --workers 3
   ```

### B. Frontend Hosting (Vercel / Netlify / Cloudflare Pages)

1. Set the root directory to `frontend`.
2. Configure environment variables:
   ```env
   VITE_API_BASE_URL=https://api.smalarsevents.com/api
   VITE_SITE_URL=https://www.smalarsevents.com
   ```
3. Build command: `npm run build` | Output directory: `dist`.
4. Add SPA fallback rewrite (`/* -> /index.html`, HTTP 200) so direct visits to `/services`, `/gallery`, `/about`, `/contact`, and `/enquiry` resolve cleanly:
   - **Vercel (`frontend/vercel.json`)** and **Netlify (`frontend/public/_redirects`)** configurations are included.
5. Attach custom domain `www.smalarsevents.com` with automatic HTTPS/SSL certificate.

---

## Testing Checklist

```powershell
# Backend API & Security Tests
cd S-Malars-Events-Supporters\backend
.\venv\Scripts\python.exe manage.py test

# Frontend Production Build Check
cd ..\frontend
npm run build
```
