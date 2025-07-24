## Beton Backend - Flask Application

### Setup
1. Clone the repository and navigate to the backend folder.
2. Create a `.env` file in the root directory with your PostgreSQL connection string:
   ```env
   DATABASE_URL=postgresql://user:password@localhost:5173/dbname
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

### Running the Application
1. Run the Flask app:
   ```bash
   python src/app.py
   ```
2. Visit [http://localhost:5000/](http://localhost:5000/) to verify the server is running. You should see:
   ```
   Server is running!
   ```

### Project Structure
- `src/app.py` - Main application file
- `src/config/config.py` - Configuration settings
- `requirements.txt` - Python dependencies
- `.env` - Environment variables

### Notes
- Make sure PostgreSQL is running and accessible with the credentials in your `.env` file.
- You can add more routes and models as needed.
