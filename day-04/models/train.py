
import pandas as pd
import joblib
import matplotlib.pyplot as plt

from pathlib import Path
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    ConfusionMatrixDisplay
)

base = Path(__file__).resolve().parents[1]

input_file = base / "dataset" / "features.csv"
model_folder = base / "models"
evaluation_folder = base / "evaluation"
prediction_folder = base / "predictions"

model_folder.mkdir(parents=True, exist_ok=True)
evaluation_folder.mkdir(parents=True, exist_ok=True)
prediction_folder.mkdir(parents=True, exist_ok=True)

df = pd.read_csv(input_file)

# Select input features
features = [
    "cleanliness_score",
    "odor_score",
    "waste_level",
    "complaints",
    "footfall",
    "hours_since_cleaning",
    "complaint_rate"
]

X = df[features]
y = df["hygiene_risk"]

# Split data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y
)

# Convert waste_level into numerical columns
preprocessor = ColumnTransformer(
    transformers=[
        ("waste", OneHotEncoder(handle_unknown="ignore"), ["waste_level"])
    ],
    remainder="passthrough"
)

# Create two models
models = {
    "Decision Tree": DecisionTreeClassifier(
        max_depth=3,
        random_state=42
    ),

    "Random Forest": RandomForestClassifier(
        n_estimators=100,
        random_state=42
    )
}

results = []
predictions = pd.DataFrame({
    "Actual Risk": y_test.reset_index(drop=True)
})

labels = ["High", "Low", "Medium"]

# Train and evaluate both models
for name, algorithm in models.items():

    model = Pipeline([
        ("preprocessing", preprocessor),
        ("classifier", algorithm)
    ])

    model.fit(X_train, y_train)

    predicted = model.predict(X_test)

    # Evaluation metrics
    accuracy = accuracy_score(y_test, predicted)
    precision = precision_score(
        y_test, predicted, average="weighted", zero_division=0
    )
    recall = recall_score(
        y_test, predicted, average="weighted", zero_division=0
    )
    f1 = f1_score(
        y_test, predicted, average="weighted", zero_division=0
    )

    results.append({
        "Model": name,
        "Accuracy": accuracy,
        "Precision": precision,
        "Recall": recall,
        "F1 Score": f1
    })

    # Save trained model
    file_name = name.lower().replace(" ", "_") + ".pkl"
    joblib.dump(model, model_folder / file_name)

    # Save predictions
    predictions[name + " Prediction"] = predicted

    # Create confusion matrix
    matrix = confusion_matrix(y_test, predicted, labels=labels)

    display = ConfusionMatrixDisplay(
        confusion_matrix=matrix,
        display_labels=labels
    )

    display.plot()
    plt.title(name + " Confusion Matrix")
    plt.tight_layout()

    chart_name = name.lower().replace(" ", "_") + "_matrix.png"
    plt.savefig(evaluation_folder / chart_name)
    plt.close()

    print("\n", name)
    print("Accuracy:", accuracy)
    print("Precision:", precision)
    print("Recall:", recall)
    print("F1 Score:", f1)

# Save evaluation results
results_df = pd.DataFrame(results)

results_df.to_csv(
    evaluation_folder / "model_comparison.csv",
    index=False
)

# Save predictions
predictions.to_csv(
    prediction_folder / "predictions.csv",
    index=False
)

print("\nModel Comparison:")
print(results_df)

print("\nAll models trained successfully!")
print("Models saved in models folder.")
print("Results saved in evaluation folder.")
print("Predictions saved in predictions folder.")
