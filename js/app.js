// Populate the country selection dropdown
function populateCountryDropdown(countries) {

    const countrySelect = document.getElementById("country-select");

    countries.forEach(function(country) {

        const option = document.createElement("option");

        option.value = country.code;
        option.textContent = country.country;

        countrySelect.appendChild(option);

    });

}


// Display the latest statistics for the selected country
function updateMetrics(country) {

    const latestRecord = country.data[country.data.length - 1];

    const activeCases = latestRecord.confirmed -
                        latestRecord.deaths -
                        latestRecord.recovered;

    document.getElementById("confirmed-cases").textContent =
        latestRecord.confirmed.toLocaleString("en-ZA");

    document.getElementById("deaths").textContent =
        latestRecord.deaths.toLocaleString("en-ZA");

    document.getElementById("recoveries").textContent =
        latestRecord.recovered.toLocaleString("en-ZA");

    document.getElementById("active-cases").textContent =
        activeCases.toLocaleString("en-ZA");

}


// Reset all dashboard metrics
function resetMetrics(value = "0") {

    document.getElementById("confirmed-cases").textContent = value;
    document.getElementById("deaths").textContent = value;
    document.getElementById("recoveries").textContent = value;
    document.getElementById("active-cases").textContent = value;

}


// Filter country records by date range
function filterCountryData(country, startDate, endDate) {

    const filteredData = country.data.filter(function(record) {

        return record.date >= startDate &&
               record.date <= endDate;

    });

    return {
        country: country.country,
        code: country.code,
        data: filteredData
    };

}


// Update the dashboard using the selected filters
function updateDashboard(countries) {

    const selectedCode =
        document.getElementById("country-select").value;

    const startDate =
        document.getElementById("start-date").value;

    const endDate =
        document.getElementById("end-date").value;


    // Reset dashboard when no country is selected
    if (selectedCode === "") {

        clearCumulativeChart();
        clearNewCasesChart();
        resetMetrics();

        return;

    }


    // Validate the selected date range
    if (!startDate || !endDate) {

        alert("Please select both a start date and an end date.");

        return;

    }

    if (startDate < "2020-02-01" || endDate > "2020-03-31") {

        alert("Please select dates between 1 February and 31 March 2020.");

        return;

    }

    if (startDate > endDate) {

        alert("The start date cannot be later than the end date.");

        return;

    }


    // Find the selected country
    const selectedCountry = countries.find(function(country) {

        return country.code === selectedCode;

    });


    // Filter the selected country's records
    const filteredCountry = filterCountryData(
        selectedCountry,
        startDate,
        endDate
    );


    // Handle periods with no available observations
    if (filteredCountry.data.length === 0) {

        clearCumulativeChart();
        clearNewCasesChart();
        resetMetrics("N/A");

        alert("No records are available for the selected date range.");

        return;

    }


    // Update charts and metrics
    renderCumulativeChart(filteredCountry, startDate, endDate);
    renderNewCasesChart(filteredCountry);
    updateMetrics(filteredCountry);

}


// Handle country selection and date filter buttons
function handleCountrySelection(countries) {

    const countrySelect =
        document.getElementById("country-select");

    const applyFilter =
        document.getElementById("apply-filter");

    const resetFilter =
        document.getElementById("reset-filter");


    // Update dashboard when the selected country changes
    countrySelect.addEventListener("change", function() {

        updateDashboard(countries);

    });


    // Apply the selected date range
    applyFilter.addEventListener("click", function() {

        updateDashboard(countries);

    });


    // Restore the original date range
    resetFilter.addEventListener("click", function() {

        document.getElementById("start-date").value =
            "2020-02-01";

        document.getElementById("end-date").value =
            "2020-03-31";

        updateDashboard(countries);

    });

}


// Load data and initialize the dashboard
async function initializeDashboard() {

    try {

        const covidData = await loadCovidData();

        populateCountryDropdown(covidData.countries);

        handleCountrySelection(covidData.countries);

    } catch (error) {

        console.error("Dashboard initialization failed:", error);

    }

}


// Start the application
initializeDashboard();