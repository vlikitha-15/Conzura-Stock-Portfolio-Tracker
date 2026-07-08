import pandas as pd
from sklearn.linear_model import LinearRegression
import joblib

data = pd.DataFrame({
    "Day":[1,2,3,4,5,6],
    "Price":[100,120,130,140,150,170]
})

X = data[["Day"]]
y = data["Price"]

model = LinearRegression()
model.fit(X,y)

joblib.dump(model,"stock_model.pkl")

print("Model Trained")