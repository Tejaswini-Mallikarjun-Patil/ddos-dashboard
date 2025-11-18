// Metrics data
const metrics = [
    { id: 'total-requests', title: 'Total Requests', value: '0', change: '+0%', icon: '📊' },
    { id: 'blocked-requests', title: 'Blocked Requests', value: '0', change: '+0%', icon: '🛡️' },
    { id: 'avg-response', title: 'Avg. Response Time', value: '0ms', change: '+0%', icon: '⏱️' },
    { id: 'server-load', title: 'Server Load', value: '0%', change: '+0%', icon: '💻' }
];

// Alert types and messages
const alertTypes = ['high', 'medium', 'low'];
const alertMessages = [
    'High volume of requests detected from 192.168.1.1',
    'Suspicious user agent detected',
    'Possible SQL injection attempt',
    'Rate limit exceeded for 192.168.1.2',
    'Unusual traffic pattern detected'
];

// Initialize charts
let trafficChart, requestsChart;

// DOM Elements
const metricsContainer = document.getElementById('metrics-container');
const alertsContainer = document.getElementById('alerts-container');
const logsContainer = document.getElementById('logs-container');
const clearAlertsBtn = document.getElementById('clear-alerts');
const simulateRequestBtn = document.getElementById('simulate-request');
const simulateAttackBtn = document.getElementById('simulate-attack');
const clearLogsBtn = document.getElementById('clear-logs');

// Initialize the dashboard
function initDashboard() {
    renderMetrics();
    initCharts();
    setupEventListeners();
    startSimulation();
}

// Render metrics cards
function renderMetrics() {
    metricsContainer.innerHTML = metrics.map(metric => `
        <div class="bg-white p-4 rounded-lg shadow flex items-center">
            <div class="text-3xl mr-4">${metric.icon}</div>
            <div>
                <p class="text-sm text-gray-500">${metric.title}</p>
                <div class="flex items-baseline">
                    <p class="text-2xl font-bold mr-2" id="${metric.id}-value">${metric.value}</p>
                    <span class="text-sm text-green-500" id="${metric.id}-change">${metric.change}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize charts
function initCharts() {
    // Traffic Chart
    const trafficOptions = {
        chart: {
            type: 'area',
            height: '100%',
            animations: {
                enabled: false
            },
            toolbar: {
                show: false
            }
        },
        dataLabels: {
            enabled: false
        },
        stroke: {
            curve: 'smooth'
        },
        xaxis: {
            categories: Array(30).fill('').map((_, i) => {
                const d = new Date();
                d.setSeconds(d.getSeconds() - (29 - i));
                return d.toLocaleTimeString();
            })
        },
        yaxis: {
            min: 0
        },
        colors: ['#4f46e5', '#ef4444'],
        series: [{
            name: 'Legitimate',
            data: Array(30).fill(0).map(() => Math.floor(Math.random() * 100) + 20)
        }, {
            name: 'Suspicious',
            data: Array(30).fill(0).map(() => Math.random() > 0.7 ? Math.floor(Math.random() * 50) : 0)
        }]
    };

    trafficChart = new ApexCharts(document.getElementById('traffic-chart'), {
        ...trafficOptions,
        title: {
            text: 'Real-time Traffic',
            align: 'left'
        }
    });
    trafficChart.render();

    // Requests Chart
    requestsChart = new ApexCharts(document.getElementById('requests-chart'), {
        chart: {
            type: 'donut',
            height: '100%'
        },
        series: [75, 15, 10],
        labels: ['Legitimate', 'Suspicious', 'Blocked'],
        colors: ['#4f46e5', '#f59e0b', '#ef4444'],
        legend: {
            position: 'bottom'
        },
        title: {
            text: 'Request Distribution',
            align: 'left'
        }
    });
    requestsChart.render();
}

// Add a new alert
function addAlert(type, message) {
    const alertElement = document.createElement('div');
    alertElement.className = `alert alert-${type}`;
    alertElement.innerHTML = `
        <div class="alert-icon">${type === 'high' ? '⚠️' : type === 'medium' ? 'ℹ️' : '🔔'}</div>
        <div>
            <p class="text-sm font-medium">${message}</p>
            <p class="text-xs text-gray-500 mt-1">${new Date().toLocaleString()}</p>
        </div>
        <button class="ml-auto text-gray-400 hover:text-gray-600" onclick="this.parentElement.remove()">
            ✕
        </button>
    `;
    alertsContainer.prepend(alertElement);
}

// Add a log entry
function addLog(message, isBlocked = false) {
    const logElement = document.createElement('div');
    logElement.className = `log-entry ${isBlocked ? 'log-blocked' : 'log-allowed'}`;
    logElement.innerHTML = `
        <span class="text-gray-500">[${new Date().toLocaleTimeString()}]</span> ${message}
    `;
    logsContainer.prepend(logElement);
}

// Simulate a request
function simulateRequest(isAttack = false) {
    const count = isAttack ? Math.floor(Math.random() * 50) + 10 : 1;
    
    for (let i = 0; i < count; i++) {
        const isBlocked = Math.random() > 0.7;
        const ip = `192.168.1.${Math.floor(Math.random() * 255)}`;
        
        setTimeout(() => {
            addLog(`Request from ${ip} ${isBlocked ? 'blocked' : 'allowed'}`, isBlocked);
            
            // Update metrics
            if (isBlocked) {
                updateMetric('blocked-requests', 1);
            }
            updateMetric('total-requests', 1);
            
            // Randomly add an alert
            if (Math.random() > 0.9) {
                const type = alertTypes[Math.floor(Math.random() * alertTypes.length)];
                const message = alertMessages[Math.floor(Math.random() * alertMessages.length)];
                addAlert(type, message);
            }
        }, i * 100);
    }
}

// Update a metric
function updateMetric(metricId, increment) {
    const metric = metrics.find(m => m.id === metricId);
    if (!metric) return;
    
    // Update value
    const currentValue = parseInt(metric.value.replace(/,/g, '')) || 0;
    const newValue = currentValue + increment;
    metric.value = newValue.toLocaleString();
    
    // Random change for demo purposes
    const change = Math.random() > 0.5 ? 1 + Math.random() * 5 : -1 - Math.random() * 3;
    metric.change = (change > 0 ? '+' : '') + change.toFixed(0) + '%';
    
    // Update UI
    document.getElementById(`${metricId}-value`).textContent = metric.value;
    const changeElement = document.getElementById(`${metricId}-change`);
    changeElement.textContent = metric.change;
    changeElement.className = `text-sm ${metric.change.startsWith('+') ? 'text-red-500' : 'text-green-500'}`;
}

// Start simulation
function startSimulation() {
    // Initial metrics
    updateMetric('total-requests', Math.floor(Math.random() * 1000));
    updateMetric('blocked-requests', Math.floor(Math.random() * 50));
    updateMetric('avg-response', 0);
    updateMetric('server-load', 0);
    
    // Simulate traffic
    setInterval(() => {
        // Update traffic chart
        const legitimate = Math.floor(Math.random() * 100) + 20;
        const suspicious = Math.random() > 0.7 ? Math.floor(Math.random() * 50) : 0;
        
        trafficChart.updateSeries([{
            data: [...trafficChart.w.globals.series[0].slice(1), legitimate]
        }, {
            data: [...trafficChart.w.globals.series[1].slice(1), suspicious]
        }]);
        
        // Update requests chart occasionally
        if (Math.random() > 0.8) {
            requestsChart.updateSeries([
                Math.floor(Math.random() * 50) + 50,  // Legitimate
                Math.floor(Math.random() * 30) + 10,  // Suspicious
                Math.floor(Math.random() * 20)        // Blocked
            ]);
        }
        
        // Update metrics
        updateMetric('avg-response', Math.floor(Math.random() * 5) - 2);
        updateMetric('server-load', Math.floor(Math.random() * 3) - 1);
    }, 2000);
}

// Set up event listeners
function setupEventListeners() {
    clearAlertsBtn.addEventListener('click', () => {
        alertsContainer.innerHTML = '';
    });
    
    simulateRequestBtn.addEventListener('click', () => {
        simulateRequest(false);
    });
    
    simulateAttackBtn.addEventListener('click', () => {
        simulateRequest(true);
    });
    
    clearLogsBtn.addEventListener('click', () => {
        logsContainer.innerHTML = '';
    });
}

// Initialize the dashboard when the DOM is loaded
document.addEventListener('DOMContentLoaded', initDashboard);