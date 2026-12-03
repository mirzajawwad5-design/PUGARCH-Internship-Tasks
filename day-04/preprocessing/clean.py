
import pandas as pd
from pathlib import Path

base = Path(__file__).resolve().parents[1]

input_file = base / "dataset" / "facilities.csv"
output_file = base / "dataset" / "clean_facilities.csv"

df = pd.read_csv(input_file)

# Remove duplicate records
df = df.drop_duplicates()

# Convert numerical columns to numeric values
number_columns = [
    "cleanliness_score",
    "odor_score",
    "complaints",
    "footfall",
    "hours_since_cleaning"
]

for column in number_columns:
    df[column] = pd.to_numeric(df[column], errors="coerce")

# Replace invalid score values
df.loc[~df["cleanliness_score"].between(0, 100), "cleanliness_score"] = None
df.loc[~df["odor_score"].between(0, 100), "odor_score"] = None

# Replace negative values
for column in ["complaints", "footfall", "hours_since_cleaning"]:
    df.loc[df[column] < 0, column] = None

# Fill missing numerical values with median
for column in number_columns:
    df[column] = df[column].fillna(df[column].median())

# Clean text columns
df["waste_level"] = df["waste_level"].astype("string").str.strip().str.title()
df["hygiene_risk"] = df["hygiene_risk"].astype("string").str.strip().str.title()

# Replace invalid categories
df.loc[~df["waste_level"].isin(["Low", "Medium", "High"]), "waste_level"] = None
df.loc[~df["hygiene_risk"].isin(["Low", "Medium", "High"]), "hygiene_risk"] = None

# Fill missing categories
df["waste_level"] = df["waste_level"].fillna(df["waste_level"].mode()[0])

# Remove rows with missing target labels
df = df.dropna(subset=["hygiene_risk"])

output_file.parent.mkdir(parents=True, exist_ok=True)
df.to_csv(output_file, index=False)

print("Data cleaning completed!")
print("Total Records:", len(df))
print("Saved File:", output_file)
print(df.head())
