from flask import Flask
import os
from dotenv import load_dotenv

from logger.logger_manager import setup_logging, INFO_LOGGER, ERROR_LOGGER
from src.services.db import db
from src.services.TextMeService import sendSms

load_dotenv()


def create_app():
    app = Flask(__name__)

    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config.from_object('src.config')

    db.init_app(app)

    @app.route('/')
    def index():
        return 'Server is running!'

    with app.app_context():
        db.create_all()

    return app


if __name__ == '__main__':
    app = create_app()
    app.run()
    sendSms("sari", "I sari, You are really great.!!")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
    setup_logging()
    INFO_LOGGER.info("info logger")
    ERROR_LOGGER.error("error logger")


