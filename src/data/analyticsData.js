export const kpiStats = [
  { metric: "94.2%", label: "Peak Model R² Accuracy" },
  { metric: "15+", label: "Datasets & EDA Studies" },
  { metric: "40%", label: "Query Latency Reduction" },
  { metric: "100%", label: "Reproducible Pipelines" },
];

export const projectCharts = {
  automotive: {
    title: "Automotive Telemetry & Pricing Regression",
    subtitle: "Feature Attribution & RMSE Reduction Across Iterations",
    trend: [
      { stage: "Raw OLS", r2: 0.64, error: 4800 },
      { stage: "Outlier Clean", r2: 0.76, error: 3600 },
      { stage: "Feature Eng.", r2: 0.85, error: 2500 },
      { stage: "XGBoost Tuned", r2: 0.94, error: 1580 },
    ],
    distribution: [
      { name: "Engine Specs", value: 45, color: "#4A4453" },
      { name: "Depreciation", value: 32, color: "#8E829E" },
      { stage: "Fuel/Class", value: 23, color: "#D1C7DC" },
    ],
    pythonSnippet: `import pandas as pd
from xgboost import XGBRegressor
from sklearn.metrics import r2_score

df = pd.read_csv("vehicle_telemetry.csv").dropna()
X = pd.get_dummies(df[["engine_cc", "mileage", "age", "fuel_type"]])
y = df["resale_price"]

model = XGBRegressor(n_estimators=300, learning_rate=0.05, max_depth=5)
model.fit(X_train, y_train)
print(f"Validated R2: {r2_score(y_test, model.predict(X_test)):.3f}")`,
  },
  finance: {
    title: "Quantitative Portfolio & Risk Attribution",
    subtitle: "Rolling Sharpe Ratio & Sector Variance Analysis",
    trend: [
      { stage: "Q1", r2: 1.12, error: 12 },
      { stage: "Q2", r2: 1.38, error: 10 },
      { stage: "Q3", r2: 1.64, error: 8 },
      { stage: "Q4", r2: 1.89, error: 7 },
    ],
    distribution: [
      { name: "Index Core", value: 55, color: "#4A4453" },
      { name: "Liquid Debt", value: 25, color: "#8E829E" },
      { name: "Alpha/Sector", value: 20, color: "#D1C7DC" },
    ],
    pythonSnippet: `import numpy as np
import pandas as pd

returns = prices.pct_change().dropna()
sharpe = (returns.mean() * 252) / (returns.std() * np.sqrt(252))
cov_matrix = returns.cov() * 252
print(f"Annualized Sharpe Ratio: {sharpe:.2f}")`,
  },
};
