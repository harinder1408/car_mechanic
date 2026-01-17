# Car Mechanic Website

A full-stack web application for a car mechanic service with a promotional landing page and an admin panel for customer management.

## Features

- **Promotional Landing Page**: Modern, responsive design showcasing services
- **Admin Panel**: Full CRUD operations for customer management
- **FastAPI Backend**: RESTful API with SQLite database
- **React Frontend**: Modern UI with React Router

## Tech Stack

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic

### Frontend
- React 18
- React Router
- Axios
- Vite

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
```

3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - Linux/Mac: `source venv/bin/activate`

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Run the server:
```bash
python main.py
```

The backend will run on `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

1. **Promotional Page**: Visit `http://localhost:3000` to see the landing page
2. **Admin Panel**: Visit `http://localhost:3000/admin` to manage customers
3. **API Documentation**: Visit `http://localhost:8000/docs` for interactive API documentation

## API Endpoints

- `GET /api/customers` - Get all customers
- `GET /api/customers/{id}` - Get a specific customer
- `POST /api/customers` - Create a new customer
- `PUT /api/customers/{id}` - Update a customer
- `DELETE /api/customers/{id}` - Delete a customer

## Project Structure

```
.
├── backend/
│   ├── main.py          # FastAPI application
│   ├── database.py      # Database configuration
│   ├── models.py        # SQLAlchemy models
│   ├── schemas.py       # Pydantic schemas
│   └── requirements.txt # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx    # Landing page
│   │   │   └── Admin.jsx   # Admin panel
│   │   ├── services/
│   │   │   └── api.js      # API client
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   └── package.json
└── README.md
```

## Notes

- The database file (`car_mechanic.db`) will be created automatically in the backend directory
- Make sure both backend and frontend servers are running simultaneously
- The frontend is configured to proxy API requests to the backend
