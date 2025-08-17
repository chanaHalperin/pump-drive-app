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


# Twilio 

The `sendSms` function is typically used to send SMS messages using the Twilio service. Here's a brief explanation:

### `sendSms` Function
- **Parameters**:
  - `to`: The recipient's phone number.
  - `message`: The content of the SMS to be sent.
- **Functionality**:
  - It retrieves the Twilio account credentials (API key, auth token, phone number) from environment variables.
  - It initializes the Twilio `Client` using these credentials.
  - It sends the SMS message to the specified recipient using the `messages.create()` method of the Twilio client.
  - It returns the message SID, which is a unique identifier for the sent message.

### Twilio Class Overview
The Twilio class is part of the Twilio Python library, which provides an interface to interact with Twilio's REST API. Key features include:
- **Client Initialization**: You create a `Client` instance by providing your account SID and authentication token.
- **Messaging**: The `messages` resource allows you to send, receive, and manage SMS messages.
- **Call Services**: You can also manage voice calls and other communication services through the Twilio API.
- **Flexibility**: The library supports various communication channels, including SMS, voice, and video.

For detailed usage, refer to the official Twilio documentation. If you have more specific questions, feel free to ask!