from flask import Flask
from src.routers.auth_routes import auth_bp
from src.routers.driver_routes import driver_bp
from dotenv import load_dotenv
load_dotenv()


app = Flask(__name__)
app.register_blueprint(auth_bp)
app.register_blueprint(driver_bp)

if __name__ == "__main__":
    app.run(debug=True, port=5000, host="0.0.0.0")