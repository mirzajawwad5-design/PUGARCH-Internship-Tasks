
import pandas as pd
from pathlib import Path

base = Path(__file__).resolve().parents[1]

input_file = base / "dataset" / "clean_facilities.csv"
output_file = base / "dataset" / "features.csv"

df = pd.read_csv(input_file)

# Calculate complaints per 100 visitors
df["complaint_rate"] = (
    df["complaints"] / df["footfall"].replace(0, 1)
) * 100

df.to_csv(output_file, index=False)

print("Feature engineering completed!")
print(df[["complaints", "footfall", "complaint_rate"]].head())
print("Saved File:", output_file)
