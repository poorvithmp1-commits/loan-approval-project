from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    income = int(data["income"])
    loan = int(data["loan"])
    credit = int(data["credit"])

    if credit == 1:
        result = "Loan Approved ✅"
    else:
        result = "Loan Rejected ❌"

    return jsonify({"result": result})

if __name__ == "__main__":
    app.run(debug=True)
