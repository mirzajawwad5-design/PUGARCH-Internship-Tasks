# Facility Data Analysis Project

## 1. Project Overview
This project uses Python to clean, analyze, and visualize facility inspection data to identify data issues and useful insights.

## 2. Objectives
- Identify missing and duplicate values.
- Handle invalid data and outliers.
- Calculate important statistics.
- Find at least three useful insights.
- Create five visualizations.

## 3. Technologies Used
- Python
- Pandas
- NumPy
- Matplotlib
- CSV Dataset

## 4. Project Structure
```text
day-03/
├── dataset/
│   ├── facilities.csv
│   └── clean_facilities.csv
├── data-cleaning/
│   ├── check.py
│   └── clean.py
├── analysis/
│   └── analysis.py
├── visualizations/
│   ├── charts.py
│   ├── bar1.png
│   ├── bar2.png
│   ├── histogram.png
│   ├── scatter.png
│   └── pie.png
└── README.md
```

## 5. Dataset Description
The dataset contains facility ID, location, cleanliness score, odor score, waste level, water availability, footfall, complaints, and inspection date.

## 6. Data Cleaning
The following operations were performed:
- Identified missing and duplicate records.
- Handled invalid scores and negative values.
- Detected footfall outliers using the IQR method.
- Filled missing numerical values using the median.
- Corrected invalid water availability values.
- Saved the cleaned data as `clean_facilities.csv`.

## 7. Data Analysis

The cleaned dataset contains **15 facility records**.

### Key Statistics

| Statistic | Result |
|---|---:|
| Total Facilities | 15 |
| Average Cleanliness | 72.60 |
| Average Odor Score | 38.83 |
| Total Footfall | 4470 |
| Total Complaints | 179.5 |

### Location-wise Analysis

| Location | Avg. Cleanliness | Avg. Footfall | Avg. Complaints |
|---|---:|---:|---:|
| Akola | 66.0 | 366 | 15.4 |
| Amravati | 79.4 | 272 | 6.0 |
| Washim | 72.4 | 256 | 14.5 |

### Useful Insights
1. Amravati has the highest average cleanliness score (79.4).
2. Akola has the highest total complaints.
3. Akola has the highest total footfall.

## 8. Data Visualizations

Five charts were created:

| Chart | Purpose |
|---|---|
| Bar Chart 1 | Average cleanliness by location |
| Bar Chart 2 | Total complaints by location |
| Histogram | Cleanliness score distribution |
| Scatter Plot | Footfall vs complaints |
| Pie Chart | Waste level distribution |

## 9. How to Run

Install required libraries:

```bash
python -m pip install pandas matplotlib
```

Run the scripts in order:

```bash
python day-03/data-cleaning/check.py
python day-03/data-cleaning/clean.py
python day-03/analysis/analysis.py
python day-03/visualizations/charts.py
```

## 10. Output
- Cleaned dataset
- Data quality report
- Statistical analysis and insights
- Five chart images

## 11. Conclusion
This project demonstrates how Python can clean, analyze, and visualize data to identify problems and understand facility performance.