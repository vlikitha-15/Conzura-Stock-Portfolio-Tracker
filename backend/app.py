from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
import bcrypt
import joblib
import random

app = Flask(__name__)
CORS(app)

# ==================================
# LOAD ML MODEL
# ==================================

try:
    model = joblib.load("stock_model.pkl")
except:
    model = None

# ==================================
# MYSQL CONNECTION
# ==================================

def get_db():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="Likitha@15",
        database="conzura",
        autocommit=True
    )

# ==================================
# HOME
# ==================================

@app.route("/")
def home():
    return jsonify({
        "message": "Conzura API Running Successfully"
    })

# ==================================
# GET ALL STOCKS
# ==================================

@app.route("/stocks", methods=["GET"])
def get_stocks():

    try:

        db = get_db()
        cursor = db.cursor(dictionary=True)

        cursor.execute(
            "SELECT * FROM portfolio ORDER BY id DESC"
        )

        stocks = cursor.fetchall()

        cursor.close()
        db.close()

        return jsonify(stocks)

    except Exception as e:

        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

# ==================================
# ADD STOCK
# ==================================

@app.route("/add_stock", methods=["POST"])
def add_stock():

    try:

        data = request.json

        db = get_db()
        cursor = db.cursor()

        cursor.execute(
            """
            INSERT INTO portfolio
            (
                symbol,
                company,
                quantity,
                buy_price,
                current_price
            )
            VALUES
            (%s,%s,%s,%s,%s)
            """,
            (
                data["symbol"],
                data["company"],
                int(data["quantity"]),
                float(data["buyPrice"]),
                float(data["currentPrice"])
            )
        )

        db.commit()

        cursor.close()
        db.close()

        return jsonify({
            "success": True,
            "message": "Stock Added Successfully"
        })

    except Exception as e:

        print("ADD STOCK ERROR:", e)

        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

# ==================================
# DELETE STOCK
# ==================================

@app.route("/delete_stock/<int:id>", methods=["DELETE"])
def delete_stock(id):

    try:

        db = get_db()
        cursor = db.cursor()

        cursor.execute(
            "DELETE FROM portfolio WHERE id=%s",
            (id,)
        )

        db.commit()

        cursor.close()
        db.close()

        return jsonify({
            "success": True,
            "message": "Stock Deleted"
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

# ==================================
# UPDATE STOCK
# ==================================

@app.route("/update_stock/<int:id>", methods=["PUT"])
def update_stock(id):

    try:

        data = request.json

        db = get_db()
        cursor = db.cursor()

        cursor.execute(
            """
            UPDATE portfolio
            SET quantity=%s
            WHERE id=%s
            """,
            (
                int(data["quantity"]),
                id
            )
        )

        db.commit()

        cursor.close()
        db.close()

        return jsonify({
            "success": True,
            "message": "Stock Updated Successfully"
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

# ==================================
# LIVE STOCK PRICE
# ==================================

@app.route("/live_price/<symbol>")
def live_price(symbol):

    return jsonify({
        "price": round(
            random.uniform(100, 500),
            2
        )
    })

# ==================================
# REGISTER USER
# ==================================

@app.route("/register", methods=["POST"])
def register():

    try:

        data = request.json

        db = get_db()
        cursor = db.cursor(dictionary=True)

        cursor.execute(
            "SELECT * FROM users WHERE email=%s",
            (data["email"],)
        )

        existing = cursor.fetchone()

        if existing:

            cursor.close()
            db.close()

            return jsonify({
                "success": False,
                "message": "Email already registered"
            })

        hashed_password = bcrypt.hashpw(
            data["password"].encode("utf-8"),
            bcrypt.gensalt()
        )

        cursor.execute(
            """
            INSERT INTO users
            (
                username,
                email,
                password
            )
            VALUES
            (%s,%s,%s)
            """,
            (
                data["username"],
                data["email"],
                hashed_password.decode("utf-8")
            )
        )

        db.commit()

        cursor.close()
        db.close()

        return jsonify({
            "success": True,
            "message": "Registration Successful"
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500

# ==================================
# LOGIN USER
# ==================================

@app.route("/login", methods=["POST"])
def login():

    try:

        data = request.json

        db = get_db()
        cursor = db.cursor(dictionary=True)

        cursor.execute(
            "SELECT * FROM users WHERE email=%s",
            (data["email"],)
        )

        user = cursor.fetchone()

        cursor.close()
        db.close()

        if not user:

            return jsonify({
                "success": False,
                "message": "User Not Found"
            })

        if bcrypt.checkpw(
            data["password"].encode("utf-8"),
            user["password"].encode("utf-8")
        ):

            return jsonify({
                "success": True,
                "message": "Login Successful",
                "user": {
                    "id": user["id"],
                    "username": user["username"],
                    "email": user["email"]
                }
            })

        return jsonify({
            "success": False,
            "message": "Invalid Password"
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500

# ==================================
# STOCK PREDICTION
# ==================================

@app.route("/predict/<int:day>", methods=["GET"])
def predict(day):

    try:

        if model is None:

            return jsonify({
                "success": False,
                "message": "Model Not Found"
            })

        prediction = model.predict([[day]])

        return jsonify({
            "success": True,
            "predicted_price": float(prediction[0])
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        })

# ==================================
# START SERVER
# ==================================

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )