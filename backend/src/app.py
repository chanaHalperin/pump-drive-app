from flask import Flask
from flask_sqlalchemy import SQLAlchemy
import os
from dotenv import load_dotenv
from src.logger.logger_manager import setup_logging, INFO_LOGGER, ERROR_LOGGER
from src.services.models import db
from src.routers.auth_router import auth_bp
from src.routers.driver_router import driver_bp

load_dotenv()


def create_app():
    app = Flask(__name__)

    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config.from_object('src.config')

    db.init_app(app)

    app.register_blueprint(auth_bp)
    app.register_blueprint(driver_bp)

    @app.route('/')
    def index():
        return 'Server is running!'

    with app.app_context():
        db.create_all()

    return app


if __name__ == '__main__':
    setup_logging()

    app = create_app()
    app.run(host="0.0.0.0", port=5000)

    INFO_LOGGER.info("Server started successfully")
    ERROR_LOGGER.error("Example error log")
