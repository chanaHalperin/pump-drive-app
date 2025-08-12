from flask import Flask
from flask_sqlalchemy import SQLAlchemy
import os
from dotenv import load_dotenv
from services.db import db
from utils.helpers import ensure_directory_exist
from utils.config import Config, Paths

load_dotenv()


def create_app():
    app = Flask(__name__)

    app.config.from_object(Config)

    db.init_app(app)

    ensure_directory_exist(Paths.LOGS_PATH)

    with app.app_context():
        db.create_all()

    @app.route('/')
    def index():
        return 'Server is running!'

    return app


if __name__ == '__main__':
    app = create_app()
    app.run(host="0.0.0.0", port=5000, debug=True)
