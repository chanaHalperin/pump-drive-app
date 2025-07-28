# Beton Backend - Flask Application

## Setup

1. Clone the repository and navigate to the backend folder.
2. Create a `.env` file in the root directory with the following content:

    ```env
    # Flask configuration
    DATABASE_URL=postgresql://myuser:mypassword@db:5432/mydb

    # Frontend-related (if needed)
    VITE_API_URL=http://localhost:3001
    VITE_GOOGLE_MAPS_API_KEY=XXXX

    # Optional: for PostgreSQL Docker container setup
    POSTGRES_DB=mydatabase
    POSTGRES_USER=myuser
    POSTGRES_PASSWORD=mypassword
    ```

    > ✅ Only `DATABASE_URL` is required for the backend to connect to the database.
    > The rest are only needed if your environment (e.g., Docker or frontend) depends on them.

3. Install dependencies:

    ```bash
    pip install -r requirements.txt
    ```

## Running the Application

1. Start the Flask development server:

    ```bash
    flask run
    ```

2. Open [http://localhost:5000/](http://localhost:5000/) in your browser.
   You should see:

    ```
    Server is running!
    ```

### Apply the latest migrations to the database:

```bash
flask db upgrade
```

> This updates the actual database schema.

## Project Structure

- `src/app.py` - Main application file
- `src/config/config.py` - Configuration settings
- `requirements.txt` - Python dependencies
- `.env` - Environment variables

### Notes
- Make sure PostgreSQL is running and accessible with the credentials in your `.env` file.
- You can add more routes and models as needed.