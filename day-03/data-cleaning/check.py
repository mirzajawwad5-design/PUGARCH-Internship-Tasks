
import pandas as pd

df = pd.read_csv("day-03/dataset/facilities.csv")

print("First 5 Records:")
print(df.head())

print("\nMissing Values:")
print(df.isnull().sum())

print("\nDuplicate Records:")
print(df.duplicated().sum())

print("\nInvalid Cleanliness Scores:")
print(df[(df["cleanliness_score"] < 0) | (df["cleanliness_score"] > 100)])

print("\nInvalid Water Availability:")
print(df[~df["water_availability"].isin(["Yes", "No"])])

print("\nInvalid Footfall:")
print(df[df["footfall"] < 0])

print("\nPossible Footfall Outliers:")
q1 = df["footfall"].quantile(0.25)
q3 = df["footfall"].quantile(0.75)
iqr = q3 - q1

print(df[df["footfall"] > q3 + 1.5 * iqr])

print("\nBasic Statistics:")
print(df.describe())
