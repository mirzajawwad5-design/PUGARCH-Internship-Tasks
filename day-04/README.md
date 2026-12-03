# Day 4 – Machine Learning

## Objective

Build a Machine Learning model to predict facility hygiene risk using facility inspection data.

## Tools and Libraries

- Python
- Pandas
- NumPy
- Matplotlib
- Scikit-learn
- Joblib

## Dataset

The project uses a sample dataset containing 20 facility records.

### Input Features

- cleanliness_score
- odor_score
- waste_level
- complaints
- footfall
- hours_since_cleaning

### Target Variable

- hygiene_risk (Low, Medium, High)

## Project Workflow

### 1. Data Cleaning

- Removed duplicate records.
- Checked numerical values.
- Handled invalid and missing values.
- Removed records with missing target labels.
- Saved the cleaned dataset as `clean_facilities.csv`.

### 2. Exploratory Data Analysis (EDA)

- Checked dataset information.
- Calculated average cleanliness and odor scores.
- Counted facilities by hygiene risk.
- Created charts to understand the dataset.

### 3. Feature Engineering

Created an additional feature called `complaint_rate`.

It calculates the number of complaints per 100 visitors.

### 4. Train/Test Split

Split the dataset into training and testing sets.

- Training data: 75%
- Testing data: 25%

### 5. Model Training

Trained two Machine Learning algorithms:

1. Decision Tree
2. Random Forest

### 6. Prediction

Both trained models were used to predict facility hygiene risk.

### 7. Evaluation

Evaluated both models using:

- Accuracy
- Precision
- Recall
- F1 Score
- Confusion Matrix

## Model Comparison

| Evaluation Metric | Decision Tree | Random Forest |
|---|---:|---:|
| Accuracy | 100% | 100% |
| Precision | 100% | 100% |
| Recall | 100% | 100% |
| F1 Score | 100% | 100% |

Both models achieved the same evaluation results on the test dataset.

## Selected Model

Both models performed equally on this sample dataset. Therefore, there is no clear winner based on the current evaluation results.

## Problems Encountered

- Preparing the dataset in the correct format.
- Handling numerical and categorical features.
- Converting categorical values into numerical values.
- Training and evaluating multiple models.

## Possible Improvements

- Use a larger real-world dataset.
- Collect more facility inspection records.
- Test additional Machine Learning algorithms.
- Evaluate models using more unseen data.
- Improve prediction performance with better features.

## Conclusion

Successfully built a facility hygiene risk prediction system using Decision Tree and Random Forest algorithms.

The project covered data cleaning, EDA, feature engineering, model training, prediction and evaluation.

The results are based on a small sample dataset and need further testing with real-world data.