let confirmedChart = null;

function renderConfirmedChart(country) {

    const chartData = country.data.map(function(record) {
        return {
            x: Date.parse(record.date),
            y: record.confirmed
        };
    });

    const canvas = document.getElementById("confirmed-chart");

    clearConfirmedChart();

    confirmedChart = new Chart(canvas, {
        type: "line",

        data: {
            datasets: [{
                label: country.country + " - Confirmed Cases",
                data: chartData,
                borderColor: "blue",
                borderWidth: 2,
                fill: false
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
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
                            return new Date(value).toISOString().slice(0, 10);
                        }
                    }
                },

                y: {
                    beginAtZero: true,

                    title: {
                        display: true,
                        text: "Confirmed Cases"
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