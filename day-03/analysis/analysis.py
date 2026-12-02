
import pandas as pd

df = pd.read_csv("day-03/dataset/clean_facilities.csv")

print("Total Facilities:", len(df))

print("\nAverage Cleanliness:")
print(df["cleanliness_score"].mean())

print("\nAverage Odor Score:")
print(df["odor_score"].mean())

print("\nTotal Footfall:")
print(df["footfall"].sum())

print("\nTotal Complaints:")
print(df["complaints"].sum())

print("\nLocation Wise Statistics:")
print(df.groupby("location")[[
    "cleanliness_score",
    "footfall",
    "complaints"
]].mean())

# Find useful insights
cleanliness = df.groupby("location")["cleanliness_score"].mean()
complaints = df.groupby("location")["complaints"].sum()
footfall = df.groupby("location")["footfall"].sum()

print("\nUseful Insights:")

print("1. Highest Average Cleanliness:",
      cleanliness.idxmax())

print("2. Highest Total Complaints:",
      complaints.idxmax())

print("3. Highest Total Footfall:",
      footfall.idxmax())
