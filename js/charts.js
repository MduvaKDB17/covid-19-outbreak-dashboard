let confirmedChart = null;
let newCasesChart = null;

function renderConfirmedChart(country) {

    const confirmedData = country.data.map(function(record) {
        return {
            x: Date.parse(record.date),
            y: record.confirmed
        };
    });

    const deathsData = country.data.map(function(record) {
        return {
            x: Date.parse(record.date),
            y: record.deaths
        };
    });

    const recoveredData = country.data.map(function(record) {
        return {
            x: Date.parse(record.date),
            y: record.recovered
        };
    });

    const canvas = document.getElementById("confirmed-chart");

    clearConfirmedChart();

    confirmedChart = new Chart(canvas, {
        type: "line",

        data: {
            datasets: [
                {
                    label: "Confirmed Cases",
                    data: confirmedData,
                    borderColor: "blue",
                    borderWidth: 2,
                    fill: false
                },
                {
                    label: "Deaths",
                    data: deathsData,
                    borderColor: "red",
                    borderWidth: 2,
                    fill: false
                },
                {
                    label: "Recoveries",
                    data: recoveredData,
                    borderColor: "green",
                    borderWidth: 2,
                    fill: false
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                title: {
                    display: true,
                    text: country.country + " - Cumulative Statistics"
                },

                tooltip: {
                    callbacks: {
                        title: function(items) {
                            return new Date(items[0].parsed.x)
                                .toISOString().slice(0, 10);
                        }
                    }
                }
            },

            scales: {
                x: {
                    type: "linear",
                    min: Date.parse("2020-02-01"),
                    max: Date.parse("2020-03-31"),

                    title: {
                        display: true,
                        text: "Date"
                    },

                    ticks: {
                        callback: function(value) {
                            return new Date(value)
                                .toISOString().slice(0, 10);
                        }
                    }
                },

                y: {
                    beginAtZero: true,

                    title: {
                        display: true,
                        text: "Cumulative Cases"
                    }
                }
            }
        }
    });
}

function clearConfirmedChart() {
    if (confirmedChart !== null) {
        confirmedChart.destroy();
        confirmedChart = null;
    }
}

function renderNewCasesChart(country) {

    const labels = [];
    const newCasesData = [];

    for (let i = 1; i < country.data.length; i++) {

        const currentRecord = country.data[i];
        const previousRecord = country.data[i - 1];

        const newCases = currentRecord.confirmed -
                         previousRecord.confirmed;

        labels.push(
            previousRecord.date + " to " + currentRecord.date
        );

        newCasesData.push(newCases);
    }

    const canvas = document.getElementById("new-cases-chart");

    clearNewCasesChart();

    newCasesChart = new Chart(canvas, {
        type: "bar",

        data: {
            labels: labels,

            datasets: [{
                label: "New Confirmed Cases",
                data: newCasesData,
                backgroundColor: "rgba(54, 162, 235, 0.6)",
                borderColor: "rgb(54, 162, 235)",
                borderWidth: 1
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                title: {
                    display: true,
                    text: country.country + " - New Confirmed Cases"
                }
            },

            scales: {
                x: {
                    title: {
                        display: true,
                        text: "Reporting Period"
                    }
                },

                y: {
                    beginAtZero: true,

                    title: {
                        display: true,
                        text: "New Confirmed Cases"
                    }
                }
            }
        }
    });
}

function clearNewCasesChart() {
    if (newCasesChart !== null) {
        newCasesChart.destroy();
        newCasesChart = null;
    }
}