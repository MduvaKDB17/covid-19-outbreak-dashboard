
# COVID-19 Early Outbreak Dashboard

## 1. Project Overview

The COVID-19 Early Outbreak Dashboard is an interactive web application designed to visualize historical COVID-19 outbreak data between February and March 2020.

The dashboard allows users to select a country, filter data by date range, view key COVID-19 statistics and analyse outbreak trends through interactive charts.

The application provides a responsive and user-friendly interface for exploring historical COVID-19 data.

## 2. Project Objectives

- Visualize historical COVID-19 outbreak data.
- Display cumulative confirmed cases, deaths and recoveries.
- Calculate and display active cases.
- Visualize increases in confirmed cases between reporting dates.
- Allow users to filter observations by date range.
- Provide a responsive and user-friendly dashboard.
- Support the comparison of outbreak trends across different countries.

## 3. Supported Countries

- China
- Italy
- South Korea
- United States
- South Africa

## 4. Dashboard Features

- Dynamic country selection dropdown.
- Interactive start and end date selection.
- Apply Filter and Reset Filter functionality.
- Confirmed cases metric.
- Deaths metric.
- Recoveries metric.
- Active cases metric.
- Interactive cumulative line chart.
- New confirmed cases bar chart.
- Dynamic chart and metric updates.
- Dynamic chart date boundaries.
- Interactive chart legends and tooltips.
- Date range validation and error handling.
- Handling of missing observations.
- Dashboard reset when no country is selected.
- Responsive desktop, tablet and mobile layouts.

## 5. Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Dashboard structure and content |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and data processing |
| Chart.js 4.4.9 | Interactive data visualization |
| JSON | Historical data storage |
| Fetch API | Loading the local JSON dataset |
| Git | Version control |
| GitHub | Repository hosting and collaboration |
| Visual Studio Code | Development environment |
| Live Server | Local development server |

## 6. Project Structure

```text
covid-19-outbreak-dashboard/
│
├── css/
│   └── styles.css
│
├── data/
│   └── covid-19.json
│
├── js/
│   ├── app.js
│   ├── charts.js
│   └── data.js
│
├── index.html
├── README.md
└── .gitignore
```

## 7. Installation and Setup

### Prerequisites

- Git
- Visual Studio Code
- Live Server extension
- A modern web browser
- Internet connection to load the Chart.js library

### Running the Application

1. Clone the GitHub repository:

   ```bash
   git clone https://github.com/MduvaKDB17/covid-19-outbreak-dashboard.git
   ```

2. Navigate to the project directory:

   ```bash
   cd covid-19-outbreak-dashboard
   ```

3. Switch to the development branch if the latest implementation has not yet been merged:

   ```bash
   git switch development
   ```

4. Open the project folder in Visual Studio Code.

5. Install the Live Server extension if it is not already installed.

6. Right-click `index.html` and select **Open with Live Server**.

7. The dashboard will open in the web browser.

8. Select a country from the dropdown to view its statistics.

9. Select a start date and an end date, then click **Apply Filter** to view statistics for a specific period.

10. Click **Reset Filter** to restore the original reporting period.

No backend application, database installation or additional package installation is required.

## 8. Application Architecture

The application follows the separation of concerns principle, where each file has a specific responsibility.

| File | Responsibility |
|------|----------------|
| index.html | Defines the dashboard structure and user interface |
| styles.css | Controls styling and responsive layouts |
| data.js | Loads the local JSON dataset using the Fetch API |
| app.js | Manages country selection, date filtering, metric calculations and application control |
| charts.js | Processes chart data and manages chart rendering |
| covid-19.json | Stores historical COVID-19 observations |
| README.md | Provides project documentation |
| .gitignore | Excludes unnecessary files from version control |

### Application Workflow

1. The application loads the local JSON dataset.
2. The country selection dropdown is populated.
3. The user selects a country.
4. The application retrieves the selected country's records.
5. The records are filtered according to the selected date range.
6. The latest available statistics are retrieved.
7. Active cases and new confirmed cases are calculated.
8. The metric cards and charts are updated.
9. The dashboard responds to changes in country selection and date filters.

## 9. Metric Calculations

### Confirmed Cases

The cumulative number of confirmed COVID-19 cases from the latest available observation within the selected date range.

### Deaths

The cumulative number of reported deaths from the latest available observation within the selected date range.

### Recoveries

The cumulative number of reported recoveries from the latest available observation within the selected date range.

### Active Cases

Active cases are calculated using the following formula:

```text
Active Cases = Confirmed Cases - Deaths - Recoveries
```

For example, South Africa on 31 March 2020:

```text
Confirmed Cases = 1,353
Deaths          = 5
Recoveries      = 31

Active Cases    = 1,353 - 5 - 31
                = 1,317
```

### New Confirmed Cases

New confirmed cases between consecutive reporting dates are calculated using the following formula:

```text
New Cases = Current Confirmed Cases - Previous Confirmed Cases
```

For example, South Africa:

```text
20 March 2020 = 202 confirmed cases
27 March 2020 = 1,000 confirmed cases

New Cases     = 1,000 - 202
              = 798
```

The first observation within the selected date range is excluded from this calculation because there is no previous observation within that range.

### Date Range Filtering

Users can select a start date and an end date between 1 February and 31 March 2020.

The application uses JavaScript's `filter()` method to retrieve records that fall within the selected date range.

Both the start date and end date are included in the filtering process.

The original dataset is preserved, and a new filtered country object is created.

The metric cards display the latest available observation within the selected date range.

The cumulative chart adjusts its horizontal axis to the selected reporting period.

The bar chart calculates increases between consecutive observations within the selected date range.

For example, selecting South Africa between 5 March and 20 March 2020 produces the following observations:

| Date | Confirmed Cases | Deaths | Recoveries |
|------|-----------------|--------|------------|
| 5 March 2020 | 1 | 0 | 0 |
| 10 March 2020 | 7 | 0 | 0 |
| 20 March 2020 | 202 | 0 | 0 |

The dashboard displays:

```text
Confirmed Cases = 202
Deaths          = 0
Recoveries      = 0
Active Cases    = 202
```

The bar chart displays:

```text
5 March to 10 March  = 7 - 1
                     = 6 new cases

10 March to 20 March = 202 - 7
                     = 195 new cases
```

The cumulative totals are not reset to zero at the beginning of the selected date range.

If no observations are available, the metric cards display N/A and the charts are cleared.

The Reset Filter button restores the original reporting period without changing the selected country.

## 10. Data Visualization

### Cumulative Line Chart

The cumulative line chart displays three datasets:

- Confirmed cases in blue.
- Deaths in red.
- Recoveries in green.

The horizontal axis represents dates, while the vertical axis represents cumulative case counts.

The chart uses numerical timestamps to position observations according to their actual reporting dates.

The horizontal axis dynamically adjusts when a date filter is applied.

If the selected start and end dates are identical, the chart adds visual padding around the selected date to display the observation clearly.

### New Confirmed Cases Bar Chart

The bar chart displays the increase in confirmed cases between consecutive recorded dates.

The horizontal axis represents reporting periods, while the vertical axis represents the increase in confirmed cases.

At least two observations are required to calculate new confirmed cases.

If only one observation is available, the bar chart displays a message explaining that at least two observations are required.

### Interactive Chart Features

- Dynamic chart updates.
- Interactive chart legends.
- Hover tooltips.
- Country-specific chart titles.
- Responsive chart resizing.
- Dynamic cumulative chart date boundaries.

Existing chart instances are destroyed before new charts are created to prevent overlapping charts and rendering errors.

## 11. Dataset Source and Limitations

### Data Source

The application uses the supplied `covid-19.json` dataset, which identifies the COVID-19 Data Repository by Johns Hopkins CSSE as its source.

Reporting period: 1 February 2020 to 31 March 2020.

### Dataset Structure

The JSON dataset contains:

- Data source information.
- Reporting period.
- Country names.
- Country codes.
- Historical observations.
- Observation dates.
- Confirmed cases.
- Deaths.
- Recoveries.

### Dataset Limitations

- The dataset contains selected historical observations rather than complete daily records.
- Actual daily new cases cannot be accurately calculated from the supplied dataset.
- The bar chart therefore displays increases between consecutive reporting dates.
- Reporting intervals vary in duration and should not be interpreted as equivalent daily case counts.
- Some countries do not have observations for the entire reporting period.
- The cumulative line chart connects recorded observations and does not represent independently verified values for missing dates.
- Date filtering only returns observations that exist in the supplied dataset.
- The application assumes that observations are arranged in chronological order.
- The dashboard presents historical data and does not provide real-time COVID-19 statistics.

## 12. Key Findings

### China

Confirmed cases increased rapidly during February before growth slowed during March.

Recoveries increased significantly throughout March, while active cases decreased.

### Italy

Confirmed cases and deaths increased substantially during March, indicating rapid outbreak growth.

By 31 March 2020, Italy had recorded 105,792 confirmed cases in the supplied dataset.

### South Korea

Confirmed cases increased significantly between late February and early March.

The growth rate subsequently slowed, while recoveries continued to increase.

### United States

Confirmed cases increased rapidly during March, reaching 188,172 by 31 March 2020.

The United States recorded the highest cumulative confirmed case count among the five supported countries at the end of the reporting period.

### South Africa

The first recorded confirmed case in the supplied dataset was on 5 March 2020.

Confirmed cases increased to 1,353 by 31 March 2020.

### Final Recorded Statistics

The following table summarizes the final observations for all five countries on 31 March 2020.

| Country | Confirmed | Deaths | Recoveries | Active |
|---------|----------:|-------:|-----------:|-------:|
| China | 81,554 | 3,312 | 76,128 | 2,114 |
| Italy | 105,792 | 12,428 | 15,729 | 77,635 |
| South Korea | 9,786 | 162 | 5,408 | 4,216 |
| United States | 188,172 | 3,873 | 7,024 | 177,275 |
| South Africa | 1,353 | 5 | 31 | 1,317 |

These statistics represent the historical observations contained in the supplied dataset.

## 13. Responsive Design

The dashboard uses CSS Grid, Flexbox and media queries to support different screen sizes.

| Device | Screen Width | Metric Layout |
|--------|--------------|---------------|
| Desktop | Above 1024px | Four columns |
| Tablet | 601px to 1024px | Two columns |
| Mobile | 600px and below | One column |

### Desktop Layout

- Four metric cards displayed in a single row.
- Country and date filter controls arranged according to available space.
- Large interactive charts.
- Consistent spacing and alignment.

### Tablet Layout

- Metric cards arranged in two columns.
- Flexible filter controls.
- Reduced chart heights.
- Adjusted dashboard spacing.

### Mobile Layout

- Metric cards arranged in a single column.
- Full-width country and date inputs.
- Responsive filter buttons.
- Reduced chart heights and heading sizes.

Both charts resize according to the available screen width.

Responsive layouts were tested using Microsoft Edge Developer Tools.

## 14. Testing and Validation

The application uses manual functional testing to verify dashboard behaviour and data accuracy.

### Functional Testing

The final testing scope includes:

- JSON data loading.
- Country dropdown population.
- Country selection.
- Confirmed cases calculations.
- Deaths and recoveries.
- Active cases calculations.
- Cumulative line chart rendering.
- New confirmed cases calculations.
- Bar chart rendering.
- Switching between countries.
- Empty country selection.
- Chart destruction and recreation.
- Responsive layouts.
- Browser console error checks.

### Date Filter Testing

The following date filtering scenarios were tested:

| Test Scenario | Expected Result |
|---------------|-----------------|
| Valid date range | Metrics and charts update according to the selected dates |
| Start date later than end date | Validation alert is displayed |
| Missing date inputs | Alert requests both dates |
| No available observations | N/A is displayed and charts are cleared |
| Single observation | Cumulative chart displays one observation |
| Insufficient bar chart data | Message explains that two observations are required |
| Dynamic date boundaries | Cumulative chart adjusts to the selected period |
| Reset Filter | Original reporting period is restored |
| Browser console | No JavaScript errors during normal operation |

The date filter validation tests passed successfully during development.

### Error Handling

The application implements error handling for:

- Failed JSON data loading.
- Missing date inputs.
- Invalid date ranges.
- Dates outside the reporting period.
- Missing observations.
- Insufficient observations for bar chart calculations.

Invalid date inputs display an alert while retaining the previously rendered dashboard results.

Data loading and initialization errors are reported in the browser console.

### Final Validation

Final validation includes verifying the dashboard statistics for all five supported countries against the supplied JSON dataset and checking the application across different screen sizes.

Screenshots demonstrating dashboard functionality and responsive layouts are prepared for submission through Google Classroom.

## 15. Development Milestones

### Milestone 1: Project Setup and Data Loading

- Created the project folder structure.
- Initialized the Git repository.
- Configured the GitHub repository.
- Created the development branch.
- Added the historical JSON dataset.
- Implemented JSON data loading.
- Populated the country selection dropdown.

### Milestone 2: Charts Implementation

- Integrated the Chart.js library.
- Implemented the confirmed cases line chart.
- Configured chart axes and tooltips.
- Implemented dynamic chart updates.

### Milestone 3: All Charts and Metrics

- Implemented confirmed cases, deaths and recoveries metrics.
- Implemented active cases calculations.
- Added all three cumulative line chart datasets.
- Implemented the new confirmed cases bar chart.
- Implemented dashboard reset functionality.

### Milestone 4: Final Development and Documentation

- Improved dashboard styling.
- Implemented responsive desktop, tablet and mobile layouts.
- Refactored JavaScript code.
- Improved code readability and organization.
- Implemented the optional date range filter.
- Implemented dynamic chart date boundaries.
- Added date range validation and error handling.
- Updated project documentation.
- Prepared the application for final testing and submission.

## 16. Version Control

Git and GitHub are used to manage the application's source code and development history.

The project uses the following branches:

- `main`: Main project branch for reviewed changes.
- `development`: Active development branch.

Development changes are committed to the development branch and submitted through pull requests for facilitator review.

## 17. Future Improvements

- Integrate a complete daily COVID-19 dataset.
- Introduce simultaneous country comparisons.
- Add CSV and PDF data export functionality.
- Implement automated unit and integration testing.
- Introduce inline validation messages.
- Improve accessibility and keyboard navigation.
- Add user-facing data loading error messages.
- Implement additional statistical analysis and trend summaries.

## 18. Conclusion

The COVID-19 Early Outbreak Dashboard demonstrates the use of front-end web technologies to process, visualize and analyse historical outbreak data.

The application provides interactive country selection, date range filtering, calculated metrics, cumulative line charts and new confirmed cases bar charts.

Responsive design allows the dashboard to operate across desktop, tablet and mobile devices.

The project demonstrates fundamental software engineering practices, including modular development, separation of concerns, version control, data processing, validation, error handling and technical documentation.

The application provides a practical platform for exploring historical COVID-19 outbreak trends while acknowledging the limitations of the supplied dataset.
