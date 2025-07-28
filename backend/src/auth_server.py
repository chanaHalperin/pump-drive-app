from flask import Flask
from routers.auth_routes import auth_bp
from routers.driver_routes import driver_bp

app = Flask(__name__)

app.register_blueprint(auth_bp, url_prefix='/api/transport')
app.register_blueprint(driver_bp, url_prefix='/api/transport/driver')

if __name__ == '__main__':
    app.run(debug=True, port=5000, host='0.0.0.0')
