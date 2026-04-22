from flask import Flask
from flask_cors import CORS

from routes.auth_routes import auth
from routes.recommendation_routes import recommendation

app = Flask(__name__)
CORS(app)

# Register blueprints
app.register_blueprint(auth, url_prefix="/api")
app.register_blueprint(recommendation, url_prefix="/api")

@app.route("/")
def home():
    return {"message": "SmartServe AI Backend Running Successfully"}

if __name__ == "__main__":
    app.run(debug=True)