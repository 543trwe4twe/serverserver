from flask import Flask, render_template, request, redirect
import sqlite3

app = Flask(__name__)

# create database
def create_db():
    conn = sqlite3.connect("users.db")
    cur = conn.cursor()

    cur.execute("""
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        password TEXT
    )
    """)

    conn.commit()
    conn.close()

create_db()


@app.route("/")
def home():
    return render_template("index.html")


# REGISTER
@app.route("/register", methods=["POST"])
def register():

    name = request.form["name"]
    email = request.form["email"]
    password = request.form["password"]
    confirm = request.form["confirm"]

    if password != confirm:
        return "Passwords do not match"

    conn = sqlite3.connect("users.db")
    cur = conn.cursor()

    try:
        cur.execute(
            "INSERT INTO users (name,email,password) VALUES (?,?,?)",
            (name,email,password)
        )
        conn.commit()
    except:
        return "User already exists"

    conn.close()

    return redirect("/")


# LOGIN
@app.route("/login", methods=["POST"])
def login():

    email = request.form["email"]
    password = request.form["password"]

    conn = sqlite3.connect("users.db")
    cur = conn.cursor()

    cur.execute(
        "SELECT * FROM users WHERE email=? AND password=?",
        (email,password)
    )

    user = cur.fetchone()

    conn.close()

    if user:
        return "Login successful"
    else:
        return "Wrong email or password"


app.run(debug=True)