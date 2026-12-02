
import pandas as pd

df = pd.read_csv("day-03/dataset/facilities.csv")

# Remove duplicate rows
df = df.drop_duplicates()

# Convert invalid scores into missing values
df.loc[
    (df["cleanliness_score"] < 0) |
    (df["cleanliness_score"] > 100),
    "cleanliness_score"
] = None

df.loc[
    (df["odor_score"] < 0) |
    (df["odor_score"] > 100),
    "odor_score"
] = None

# Convert negative values into missing values
df.loc[df["footfall"] < 0, "footfall"] = None
df.loc[df["complaints"] < 0, "complaints"] = None

# Handle outliers in footfall
q1 = df["footfall"].quantile(0.25)
q3 = df["footfall"].quantile(0.75)
iqr = q3 - q1

upper_limit = q3 + 1.5 * iqr

median_footfall = df["footfall"].median()

df.loc[df["footfall"] > upper_limit, "footfall"] = median_footfall

# Fill missing numeric values with median
columns = [
    "cleanliness_score",
    "odor_score",
    "footfall",
    "complaints"
]

for col in columns:
    df[col] = df[col].fillna(df[col].median())

# Fix invalid water availability
mode_value = df["water_availability"][
    df["water_availability"].isin(["Yes", "No"])
].mode()[0]

df.loc[
    ~df["water_availability"].isin(["Yes", "No"]),
    "water_availability"
] = mode_value

# Save cleaned dataset
df.to_csv("day-03/dataset/clean_facilities.csv", index=False)

print("Data Cleaning Completed!")
print("\nCleaned Data:")
print(df)

print("\nRemaining Missing Values:")
print(df.isnull().sum())

print("\nRemaining Duplicates:")
print(df.duplicated().sum())
