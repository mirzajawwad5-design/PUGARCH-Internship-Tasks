
import pandas as pd
import matplotlib.pyplot as plt
from pathlib import Path

base = Path(__file__).resolve().parents[1]

input_file = base / "dataset" / "clean_facilities.csv"
chart_folder = base / "evaluation"

chart_folder.mkdir(parents=True, exist_ok=True)

df = pd.read_csv(input_file)

print("Dataset Information")
print(df.info())

print("\nAverage Cleanliness Score:")
print(df["cleanliness_score"].mean())

print("\nAverage Odor Score:")
print(df["odor_score"].mean())

print("\nHygiene Risk Count:")
print(df["hygiene_risk"].value_counts())

# Chart 1: Hygiene risk count
df["hygiene_risk"].value_counts().plot(kind="bar")

plt.title("Facility Hygiene Risk")
plt.xlabel("Risk Level")
plt.ylabel("Number of Facilities")
plt.tight_layout()
plt.savefig(chart_folder / "risk_chart.png")
plt.close()

# Chart 2: Cleanliness score distribution
plt.hist(df["cleanliness_score"], bins=5)

plt.title("Cleanliness Score Distribution")
plt.xlabel("Cleanliness Score")
plt.ylabel("Number of Facilities")
plt.tight_layout()
plt.savefig(chart_folder / "cleanliness_chart.png")
plt.close()

# Chart 3: Cleanliness vs complaints
plt.scatter(df["cleanliness_score"], df["complaints"])

plt.title("Cleanliness vs Complaints")
plt.xlabel("Cleanliness Score")
plt.ylabel("Complaints")
plt.tight_layout()
plt.savefig(chart_folder / "complaints_chart.png")
plt.close()

print("\nEDA completed!")
print("Charts saved in evaluation folder.")
