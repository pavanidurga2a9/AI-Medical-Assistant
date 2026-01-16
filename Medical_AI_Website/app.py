from flask import Flask, render_template, request, jsonify
from openai import OpenAI

app = Flask(__name__)

# ✅ PUT YOUR API KEY HERE
client = OpenAI(api_key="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")

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/ask", methods=["POST"])
def ask():
    question = request.json.get("question")

    try:
        response = client.responses.create(
            model="gpt-4.1-mini",
            input=f"You are a medical assistant. Answer clearly and simply.\n\nUser: {question}"
        )

        answer = response.output_text
        return jsonify({"answer": answer})

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"answer": "❌ AI error. Please try again."})

if __name__ == "__main__":
    app.run(debug=True)
