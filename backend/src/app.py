from dotenv import load_dotenv
from flask import Flask
from flask_mail import Mail
from models import (
    Clients,
    dictionary_tables,
    GPS_coordinates,
    Orders,pump_driver,
    status_history,
    status_types
)
from routers.auth_routes import auth_bp
from routers.driver_routes import driver_bp
from routers.email_routes import register_routes
from services.db import db
from utils.config import Config, MailConfig, Paths
from utils.helpers import ensure_directory_exist
from utils.logger import ERROR_LOGGER, INFO_LOGGER

load_dotenv()

mail = Mail()

def create_app(test_config=None):
    app = Flask(__name__)
    app.config.from_object(Config)
    app.config.from_object(MailConfig)

    if test_config:
        app.config.update(test_config)

    db.init_app(app)
    mail.init_app(app)

    with app.app_context():
        db.create_all()

    ensure_directory_exist(Paths.LOGS_PATH)

    register_routes(app, mail)

    app.register_blueprint(auth_bp)
    app.register_blueprint(driver_bp)

    @app.route('/')
    def index():
        return 'Server is running!'

    return app



if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=5000)
    INFO_LOGGER.info('info logger')
    ERROR_LOGGER.error('error logger')
if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=5000, debug=True)
