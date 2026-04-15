from flask import Flask, render_template, request, jsonify
from spellchecker import SpellChecker

app = Flask(__name__)

spell = SpellChecker()

@app.route("/")
def landing():
    return render_template("landing.html")

@app.route("/app")
def index():
    return render_template("index.html")

def correct_word(word):
    return word if word in spell else spell.correction(word)

@app.route("/correct", methods=["POST"])
def correct():
    data = request.get_json()
    text = data.get("text", "").strip().lower()

    if text == "":
        return jsonify({"corrected": ""})

    words = text.split()
    corrected = [correct_word(w) for w in words]

    return jsonify({"corrected": " ".join(corrected)})

if __name__ == "__main__":
    app.run(debug=True, port=10000)