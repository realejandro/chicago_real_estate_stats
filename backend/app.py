from flask import Flask, jsonify
import pandas as pd
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def hello_world():
    return "<p>Hello, World!</p>"


@app.route("/api/analysis")
def chicago_general_data():
    chicago_real_estate_data = pd.read_csv('data/real_estate_data_chicago.csv')
    data_frame= pd.DataFrame(chicago_real_estate_data)

    list_price = data_frame["listPrice"].head().tolist()
    avg_price = data_frame["listPrice"].mean()

    prices_data = [
        { "name": f"apt {i+1}", "value": price }
        for i, price in enumerate(list_price)
    ]
    #we transform the value from dataframe or series to a jason
    return jsonify({ 
        "list_price": prices_data,
        "avg_price": avg_price
        })



if __name__ == "__main__":
    app.run(port=3001)