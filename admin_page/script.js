document.addEventListener('DOMContentLoaded', function () {
    // Set current date in header
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = today.toLocaleDateString('en-US', options);
    }

    // ECharts Initialization for Delivery Trends
    const deliveryTrendsChartEl = document.getElementById('deliveryTrendsChart');
    if (deliveryTrendsChartEl) {
        const deliveryTrendsChart = echarts.init(deliveryTrendsChartEl);
        const deliveryTrendsOption = {
            grid: { top: 40, right: 20, bottom: 30, left: 60 },
            tooltip: {
                trigger: 'axis',
                backgroundColor: '#2A2A2A',
                borderColor: '#FFD700',
                borderWidth: 1,
                textStyle: { color: '#FFFFFF' }
            },
            xAxis: {
                type: 'category',
                data: ['1 Jun', '5 Jun', '10 Jun', '15 Jun', '20 Jun', '25 Jun', '30 Jun'],
                axisLine: { lineStyle: { color: '#3A3A3A' } },
                axisLabel: { color: '#888888' }
            },
            yAxis: {
                type: 'value',
                axisLine: { lineStyle: { color: '#3A3A3A' } },
                splitLine: { lineStyle: { color: '#3A3A3A' } },
                axisLabel: { color: '#888888' }
            },
            series: [
                {
                    name: 'Food Delivered (kg)', type: 'line', smooth: true, symbol: 'none',
                    lineStyle: { width: 3, color: 'rgba(255, 215, 0, 1)' },
                    areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(255, 215, 0, 0.2)' }, { offset: 1, color: 'rgba(255, 215, 0, 0.0)' }]) },
                    data: [1800, 2100, 1950, 2475, 2300, 2600, 2800]
                },
                {
                    name: 'People Benefitted', type: 'line', smooth: true, symbol: 'none',
                    lineStyle: { width: 3, color: 'rgba(74, 222, 128, 1)' },
                    areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(74, 222, 128, 0.2)' }, { offset: 1, color: 'rgba(74, 222, 128, 0.0)' }]) },
                    data: [950, 1050, 980, 1284, 1150, 1300, 1400]
                }
            ]
        };
        deliveryTrendsChart.setOption(deliveryTrendsOption);
        window.addEventListener('resize', () => deliveryTrendsChart.resize());
    }

    // ECharts Initialization for Donation Distribution
    const donationDistributionChartEl = document.getElementById('donationDistributionChart');
    if (donationDistributionChartEl) {
        const donationDistributionChart = echarts.init(donationDistributionChartEl);
        const donationDistributionOption = {
            tooltip: {
                trigger: 'item',
                backgroundColor: '#2A2A2A',
                borderColor: '#FFD700',
                borderWidth: 1,
                textStyle: { color: '#FFFFFF' }
            },
            legend: {
                orient: 'vertical',
                right: '5%',
                top: 'center',
                textStyle: { color: '#FFFFFF' },
                itemGap: 15,
                formatter: function (name) {
                    // Shorten long names if necessary
                    return name.replace(' Donations', '');
                }
            },
            series: [{
                name: 'Donation Type',
                type: 'pie',
                radius: ['50%', '75%'],
                center: ['40%', '50%'], // Moved chart to the left to make space for legend
                avoidLabelOverlap: false,
                itemStyle: { borderRadius: 8, borderColor: '#1A1A1A', borderWidth: 4 },
                label: { show: false },
                labelLine: { show: false },
                data: [
                    { value: 120000, name: 'Individual Donations', itemStyle: { color: '#FFD700' } },
                    { value: 80000, name: 'Corporate Donations', itemStyle: { color: '#4ADE80' } },
                    { value: 60000, name: 'Food Donations', itemStyle: { color: '#60A5FA' } },
                    { value: 40000, name: 'Volunteer Services', itemStyle: { color: '#F87171' } }
                ]
            }]
        };
        donationDistributionChart.setOption(donationDistributionOption);
        window.addEventListener('resize', () => donationDistributionChart.resize());
    }

    // Leaflet Map Initialization
    const mapElement = document.getElementById('map');
    if (mapElement) {
        const map = L.map('map').setView([13.0827, 80.2707], 12);
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(map);
        const drivers = [
            { name: "Vikram Singh", location: [13.047, 80.269], status: "On Delivery" },
            { name: "Anand Kumar", location: [13.041, 80.243], status: "Returning" },
            { name: "Priya Venkatesh", location: [13.007, 80.255], status: "On Break" },
            { name: "Mohammed Rafiq", location: [12.991, 80.222], status: "On Delivery" },
            { name: "Lakshmi Narayanan", location: [13.037, 80.170], status: "At Hub" }
        ];
        drivers.forEach(driver => {
            const marker = L.marker(driver.location).addTo(map);
            marker.bindPopup(`<b>${driver.name}</b><br>${driver.status}`);
        });
    }
});

