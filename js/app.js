function populateCountryDropdown(countries) {
    const countrySelect = document.getElementById("country-select");

    countries.forEach(function(country) {
        const option = document.createElement("option");

        option.value = country.code;
        option.textContent = country.country;

        countrySelect.appendChild(option);
    });
}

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

function resetMetrics() {
    document.getElementById("confirmed-cases").textContent = "0";

    document.getElementById("deaths").textContent = "0";

    document.getElementById("recoveries").textContent = "0";

    document.getElementById("active-cases").textContent = "0";
}

function handleCountrySelection(countries) {
    const countrySelect = document.getElementById("country-select");

    countrySelect.addEventListener("change", function() {
        const selectedCode = countrySelect.value;

        if (selectedCode === "") {
            console.log("No country selected");

            clearConfirmedChart();

            clearNewCasesChart();

            resetMetrics();

            return;
        }

        const selectedCountry = countries.find(function(country) {
            return country.code === selectedCode;
        });

        console.log(selectedCountry);

        renderConfirmedChart(selectedCountry);

        renderNewCasesChart(selectedCountry);

        updateMetrics(selectedCountry);
    });
}

async function initializeDashboard() {
    try {
        const covidData = await loadCovidData();

        console.log(covidData);

        populateCountryDropdown(covidData.countries);

        handleCountrySelection(covidData.countries);

    } catch (error) {
        console.error("Dashboard initialization failed:", error);
    }
}

initializeDashboard();