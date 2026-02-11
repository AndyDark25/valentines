from flask import Flask, render_template, request, redirect, url_for, session

app = Flask(__name__)
# Any random string works. This only helps Flask remember the gift choice.
app.secret_key = "kat-andy-valentine-secret-key-change-if-you-want"


@app.get("/")
def landing():
    return render_template("landing.html")


@app.get("/ready")
def ready():
    return render_template("ready.html")


@app.get("/question")
def question():
    # Reset choice each run-through
    session.pop("gift_choice", None)
    return render_template("question.html")


@app.route("/cats", methods=["GET", "POST"])
def cats():
    if request.method == "POST":
        choice = (request.form.get("gift_choice") or "").strip()
        if choice not in {"cozy", "fancy", "movie"}:
            return redirect(url_for("cats"))

        session["gift_choice"] = choice
        return redirect(url_for("success"))

    return render_template("cats.html")


@app.get("/success")
def success():
    gift_choice = session.get("gift_choice")
    return render_template("success.html", gift_choice=gift_choice)


if __name__ == "__main__":
    # host="0.0.0.0" lets it be reachable from other devices on your Wi-Fi too
    app.run(debug=True, host="0.0.0.0", port=5000)
