
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("day-03/dataset/clean_facilities.csv")

# Chart 1: Average Cleanliness by Location
data = df.groupby("location")["cleanliness_score"].mean()

data.plot(kind="bar", title="Average Cleanliness by Location")
plt.xlabel("Location")
plt.ylabel("Cleanliness Score")
plt.tight_layout()
plt.savefig("day-03/visualizations/bar1.png")
plt.show()
plt.close()

# Chart 2: Total Complaints by Location
data = df.groupby("location")["complaints"].sum()

data.plot(kind="bar", title="Total Complaints by Location")
plt.xlabel("Location")
plt.ylabel("Complaints")
plt.tight_layout()
plt.savefig("day-03/visualizations/bar2.png")
plt.show()
plt.close()

# Chart 3: Cleanliness Histogram
plt.hist(df["cleanliness_score"], bins=5)
plt.title("Cleanliness Score Distribution")
plt.xlabel("Cleanliness Score")
plt.ylabel("Frequency")
plt.tight_layout()
plt.savefig("day-03/visualizations/histogram.png")
plt.show()
plt.close()

# Chart 4: Footfall vs Complaints
plt.scatter(df["footfall"], df["complaints"])
plt.title("Footfall vs Complaints")
plt.xlabel("Footfall")
plt.ylabel("Complaints")
plt.tight_layout()
plt.savefig("day-03/visualizations/scatter.png")
plt.show()
plt.close()

# Chart 5: Waste Level Pie Chart
data = df["waste_level"].value_counts()

data.plot(kind="pie", autopct="%1.1f%%")
plt.title("Waste Level Distribution")
plt.ylabel("")
plt.tight_layout()
plt.savefig("day-03/visualizations/pie.png")
plt.show()
plt.close()

print("All 5 Charts Created Successfully!")
