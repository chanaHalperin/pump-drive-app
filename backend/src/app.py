from dotenv import load_dotenv
from flask import Flask

from services.db import db
from utils.config import Config, Paths
from utils.helpers import ensure_directory_exist


load_dotenv()


def create_app(test_config=None):
    app = Flask(__name__)

    app.config.from_object(Config)

    if test_config:
        app.config.update(test_config)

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
    app.run(host='0.0.0.0', port=5000, debug=True)
