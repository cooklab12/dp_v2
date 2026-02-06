# Data Enterprise Portal V2

**Flask + React + OpenAPI/Swagger with Mock Services**

A modern, enterprise-grade Data Enterprise Portal with React frontend, Flask mock backend, and comprehensive API documentation.

---

## 🚀 Quick Start

### Prerequisites

Ensure you have these installed:

- **Python 3.10+** - [Download here](https://www.python.org/downloads/)
- **Node.js 18+** - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation Steps

#### 1. Clone/Download the Project

```bash
cd /path/to/portal_concept_v2
```

#### 2. Install Python Dependencies

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

**Python packages installed:**
- Flask==3.0.0
- flask-swagger-ui==4.11.1
- flask-cors==4.0.0
- python-dotenv==1.0.0
- gunicorn==21.2.0 (production WSGI server)
- eventlet==0.33.3 (async worker for gunicorn)

#### 3. Install Node Dependencies

```bash
cd ../frontend
npm install
```

**Key Node packages:**
- react@^18.2.0
- react-dom@^18.2.0
- @mui/material@^5.15.0
- react-router-dom@^6.21.0
- axios@^1.6.0
- recharts@^2.10.0
- @monaco-editor/react@^4.6.0
- reactflow@^11.10.0

#### 4. Build React Frontend

```bash
npm run build
```

This creates the `frontend/dist/` directory with optimized production files.

#### 5. Copy Build to Flask Static

```bash
# From project root
./scripts/build.sh
```

Or manually:
```bash
rm -rf backend/static/*
cp -r frontend/dist/* backend/static/
cp backend/openapi.json backend/static/
```

#### 6. Start Flask Server

```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
python3 app.py
```

**Server starts on:** http://localhost:5000

---

## 📱 Access the Application

| What | URL |
|------|-----|
| **Main Application** | http://localhost:5000 |
| **API Documentation (Swagger UI)** | http://localhost:5000/api-docs |
| **OpenAPI Specification** | http://localhost:5000/static/openapi.json |
| **Health Check** | http://localhost:5000/api/health |

---

## 🏗️ Project Structure

```
portal_concept_v2/
├── frontend/                    # React 18 + TypeScript + Vite + MUI
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # 12 page components
│   │   ├── services/           # API service layer
│   │   ├── types/              # TypeScript type definitions
│   │   └── themes/             # Material-UI theme
│   ├── dist/                   # Production build (copied to Flask static)
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                     # Flask 3.x Backend
│   ├── routes/                 # API route modules (12 blueprints)
│   │   ├── search.py           # Universal search
│   │   ├── catalog.py          # Data catalog
│   │   ├── quality.py          # Quality rules
│   │   ├── profiling.py        # Data profiling
│   │   ├── marketplace.py      # API marketplace
│   │   ├── lineage.py          # Data lineage
│   │   ├── operations.py       # Operations dashboard
│   │   ├── pipelines.py        # Pipeline management
│   │   ├── wiki.py             # Knowledge wiki
│   │   ├── access.py           # Access requests
│   │   ├── legacy.py           # Legacy apps
│   │   └── dashboard.py        # Personal dashboard
│   ├── data/                   # Mock JSON data files
│   │   ├── tables.json
│   │   ├── rules.json
│   │   ├── questions.json
│   │   ├── apis.json
│   │   └── pipelines.json
│   ├── static/                 # React build + OpenAPI spec
│   ├── app.py                  # Main Flask application
│   ├── config.py               # Configuration
│   ├── openapi.json            # OpenAPI 3.0 specification
│   ├── requirements.txt        # Python dependencies
│   └── venv/                   # Python virtual environment
│
├── scripts/
│   └── build.sh                # Build automation script
│
├── docker-compose.yml          # Docker setup (optional)
└── README.md
```

---

## 🔌 API Modules (12 Total)

| Module | Description | Endpoints |
|--------|-------------|-----------|
| **Search** | Universal search across all modules | `/api/search` |
| **Catalog** | Data catalog management | `/api/catalog/*` |
| **Quality** | Quality rules management | `/api/quality/*` |
| **Profiling** | Data profiling reports | `/api/profiling/*` |
| **Marketplace** | API marketplace | `/api/marketplace/*` |
| **Lineage** | Data lineage visualization | `/api/lineage/*` |
| **Operations** | Operations monitoring | `/api/operations/*` |
| **Pipelines** | Pipeline management | `/api/pipelines/*` |
| **Wiki** | Knowledge base & Q&A | `/api/wiki/*` |
| **Access** | Access request management | `/api/access-requests/*` |
| **Legacy** | Legacy application registry | `/api/legacy-apps/*` |
| **Dashboard** | Personal dashboard | `/api/dashboard/*` |

**Total API Endpoints:** ~50+

---

## 🚀 Production Deployment

### Option 1: Docker Compose (Recommended)

The Docker setup uses **Gunicorn** (production WSGI server) + **Nginx** (reverse proxy) for a production-ready deployment.

```bash
# Start production stack (Gunicorn + Nginx)
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

**Access at:** http://localhost:80

**Architecture:**
- **Nginx** (port 80) → handles static files, SSL, reverse proxy
- **Gunicorn** (port 8000, internal) → runs Flask app with multiple workers
- **No Flask dev server warning** ✅

### Option 2: Local Production Mode

If you want to run locally without Docker but still use Gunicorn:

```bash
cd backend

# Install gunicorn if not already installed
pip install gunicorn eventlet

# Start with Gunicorn (no dev server warning)
./start_production.sh

# Or directly:
gunicorn --config gunicorn_config.py app:app
```

**Access at:** http://localhost:8000

### Development vs Production

| Mode | Command | Port | Warning |
|------|---------|------|---------|
| **Development** | `python3 app.py` | 5000 | Shows dev server warning ⚠️ |
| **Production** | `./start_production.sh` | 8000 | No warning ✅ |
| **Docker** | `docker-compose up` | 80 | No warning ✅ |

---

## 🐳 Docker (Optional - Development)

### Using Docker Compose

```bash
# Build and run
docker-compose up --build

# Stop
docker-compose down
```

This will:
- Build the React frontend
- Start Flask backend
- Serve everything on http://localhost:5000

**Note:** Docker is optional. You can run everything natively as shown above.

---

## 🧪 Testing & Verification

### Test API Endpoints

```bash
# Health check
curl http://localhost:5000/api/health

# Sample endpoints
curl http://localhost:5000/api/catalog/domains
curl http://localhost:5000/api/wiki/questions
curl http://localhost:5000/api/quality/rules
curl http://localhost:5000/api/pipelines
curl http://localhost:5000/api/lineage/tables/tbl_001/graph
```

### Verify All Pages

Navigate to http://localhost:5000 and test all 12 modules:

1. ✅ Explore (Universal Search)
2. ✅ Data Catalog
3. ✅ Rules & Quality
4. ✅ Operations Dashboard
5. ✅ Data Profiling
6. ✅ Marketplace
7. ✅ Knowledge Wiki
8. ✅ Data Lineage
9. ✅ Pipeline Configuration
10. ✅ Legacy Applications
11. ✅ Access Requests
12. ✅ My Dashboard

---

## 📚 OpenAPI Specification

The complete API specification is available at `backend/openapi.json`.

**Generate backend code:**

```bash
# Install openapi-generator
npm install -g @openapitools/openapi-generator-cli

# Generate Spring Boot controllers
openapi-generator generate -i backend/openapi.json \
  -g spring \
  -o output/spring-backend

# Generate Python FastAPI
openapi-generator generate -i backend/openapi.json \
  -g python-fastapi \
  -o output/fastapi-backend
```

---

## 🎨 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast builds
- **Material-UI (MUI)** for components
- **React Router v6** for navigation
- **React Query** for data fetching
- **Recharts** for charts
- **ReactFlow** for lineage diagrams
- **Monaco Editor** for SQL editing

### Backend
- **Python 3.10+**
- **Flask 3.x** web framework
- **flask-swagger-ui** for API docs
- **flask-cors** for cross-origin requests
- **Mock JSON data** for all responses

### API Documentation
- **OpenAPI 3.0.3** specification
- **Swagger UI** for interactive docs
- **Complete API contracts** for backend team

---

## 🔧 Development

### Development Mode (Frontend Dev Server + Flask)

```bash
# Terminal 1: Start Flask backend
cd backend
source venv/bin/activate
python3 app.py

# Terminal 2: Start React dev server
cd frontend
npm run dev
```

Access:
- Frontend: http://localhost:5173 (Vite dev server with hot reload)
- Backend: http://localhost:5000 (Flask with proxy)

### Production Build

```bash
# Build everything
./scripts/build.sh

# Start Flask (serves both UI and API)
cd backend
python3 app.py
```

Access:
- Everything: http://localhost:5000

---

## 📝 Notes

- All services return **mock JSON data** - no database required
- **Swagger UI** available at `/api-docs`
- **CORS enabled** for development on port 5173
- **Flask serves React build** from `/static`
- **SPA routing** handled by Flask fallback
- **OpenAPI spec** ready for backend team implementation

---

## 🚀 Next Steps

For the backend team:

1. **Review OpenAPI spec** at `backend/openapi.json`
2. **Generate service code** using openapi-generator
3. **Implement business logic** in Spring Boot or Python
4. **Replace Flask** with production backend (frontend code stays the same!)
5. **Connect to real databases** (MongoDB, Couchbase, PostgreSQL, etc.)

---

## 📧 Support

For issues or questions:
- Check **Swagger UI** at http://localhost:5000/api-docs
- Review **OpenAPI spec** at `backend/openapi.json`
- Examine **API route modules** in `backend/routes/`

---

**Built with ❤️ using React + Flask + OpenAPI**
