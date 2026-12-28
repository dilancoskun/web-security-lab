from flask import Flask, render_template, jsonify, request, session
from werkzeug.security import generate_password_hash, check_password_hash
import secrets

app = Flask(__name__)
app.config["TEMPLATES_AUTO_RELOAD"] = True
app.secret_key = secrets.token_hex(32)
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"

test_user = {
    "username": "lab_user",
    "password_hash": generate_password_hash("demo123"),
    "role": "user"
}

def authenticate(username, password):
    return(
        username == test_user["username"]
        and check_password_hash(test_user["password_hash"], password)
    )

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/status", methods=["GET"])
def get_status():
    return jsonify({
        "status": "online",
        "message": "API funktioniert"
    })

@app.route("/api/test", methods=["POST"])
def test_message():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Ungültiges JSON-Objekt"
        }), 400
    message = data.get("message")

    if not isinstance(message, str) or not message.strip():
        return jsonify({
            "status": "error",
            "message": "Ungültige Nachricht"
        }), 400
    else:
        return jsonify({
            "status": "success",
            "message": "Testdaten empfangen",
            "received": message
    })

@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "status": "error",
            "message": "Ungültige Zugangsdaten"
        }), 400
    
    username = data.get("username")
    password = data.get("password")

    if not isinstance(username, str) or not isinstance(password, str) or not username.strip() or not password.strip():
        return jsonify({
            "status": "error",
            "message": "Ungültige Eingabedaten"
        }), 400

    if authenticate(username, password):
        session["logged_in"] = True
        session["username"] = username
        return jsonify({
            "status": "success",
            "message": "Anmeldung erfolgreich"
        }), 200

    return jsonify({
        "status": "error",
        "message": "Ungültige Zugangsdaten"
    }), 401

@app.route("/api/session", methods=["GET"])
def get_session():
    if session.get("logged_in"):
        return jsonify({
            "logged_in": True,
            "username": session["username"]
        }), 200
    return jsonify({
        "logged_in": False
    }), 200

@app.route("/api/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({
        "status": "success",
        "message": "Abmeldung erfolgreich"
    }), 200

@app.route("/api/profile", methods=["GET"])
def get_profile():
    if session.get("logged_in"):
        return jsonify({
            "status": "success",
            "username": session["username"],
            "role": test_user["role"]
        }), 200
    return jsonify({
        "status": "error",
        "message": "Nicht angemeldet"
    }), 401

@app.after_request
def add_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "no-referrer"
    response.headers["Content-Security-Policy"] = "default-src 'self'; script-src 'self'; style-src 'self'; frame-ancestors 'none'"
    return response

@app.route("/awareness", methods=["GET"])
def awareness():
    return render_template("awareness.html")

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)