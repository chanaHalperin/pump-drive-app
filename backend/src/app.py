from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS
from flask_mail import Mail

from routers import (
    FinishConcrete_bp,
    Order_bp,
    casting_bp,
    clients_bp,
    concretes_bp,
    drivers_bp,
    pumps_bp,
    register_routes,
    status_track_bp,
    status_types_bp,
    tracking_bp,
)
from services.db import db
from utils.config import Config, MailConfig, Paths
from utils.helpers import ensure_directory_exist


load_dotenv()

mail = Mail()

def create_app(test_config=None):
    app = Flask(__name__)
    CORS(app, resources={r'/*': {'origins': 'http://localhost:5173'}})
    app.config.from_object(Config)
    app.config.from_object(MailConfig)

    if test_config:
        app.config.update(test_config)

    db.init_app(app)
    mail.init_app(app)

    with app.app_context():
        db.create_all()

    ensure_directory_exist(Paths.LOGS_PATH)

    app.register_blueprint(casting_bp, url_prefix='/api/castings')
    app.register_blueprint(clients_bp, url_prefix='/api/clients')
    app.register_blueprint(concretes_bp, url_prefix='/api/concretes')
    app.register_blueprint(drivers_bp, url_prefix='/api/drivers')
    app.register_blueprint(FinishConcrete_bp, url_prefix='/api/finish-concrete')
    app.register_blueprint(Order_bp, url_prefix='/api/orders')
    app.register_blueprint(pumps_bp, url_prefix='/api/pumps')
    app.register_blueprint(status_track_bp, url_prefix='/api/status-tracks')
    app.register_blueprint(status_types_bp, url_prefix='/api/status-types')
    app.register_blueprint(tracking_bp, url_prefix='/api/trackings')

    register_routes(app, mail)

    @app.route('/')
    def index():
        return 'Server is running!'

    return app


if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=5000, debug=True)
