// App logic for wellness platform

// Recommendations based on sentiment and mood
const recommendations = {
    positive: [
        "Keep up the great work! Continue practicing gratitude.",
        "Share your positive energy with friends or family.",
        "Maintain a healthy routine to sustain this mood."
    ],
    neutral: [
        "Try a short walk or meditation to boost your mood.",
        "Reflect on what could make your day better.",
        "Connect with a friend for some conversation."
    ],
    negative: [
        "Take deep breaths and consider talking to someone you trust.",
        "Engage in a relaxing activity like reading or listening to music.",
        "Remember that it's okay to have off days; seek support if needed."
    ]
};

function getRandomRecommendation(sentiment) {
    const recs = recommendations[sentiment];
    return recs[Math.floor(Math.random() * recs.length)];
}

// Store check-in data
function saveCheckIn(mood, text, sentiment) {
    const data = JSON.parse(localStorage.getItem('wellnessData') || '[]');
    data.push({
        date: new Date().toISOString().split('T')[0],
        mood: parseInt(mood),
        text: text,
        sentiment: sentiment
    });
    localStorage.setItem('wellnessData', JSON.stringify(data));
}

// Handle form submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('checkin-form');
    if (form) {
        const slider = document.getElementById('mood-slider');
        const moodValue = document.getElementById('mood-value');
        slider.addEventListener('input', function() {
            moodValue.textContent = this.value;
        });

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const mood = slider.value;
            const text = document.getElementById('feelings-text').value;
            const sentiment = analyzeSentiment(text);
            const recommendation = getRandomRecommendation(sentiment);

            saveCheckIn(mood, text, sentiment);

            document.getElementById('sentiment').textContent = sentiment.charAt(0).toUpperCase() + sentiment.slice(1);
            document.getElementById('recommendation').textContent = recommendation;
            document.getElementById('result').style.display = 'block';

            // Clear form
            form.reset();
            moodValue.textContent = '5';
        });
    }

    // Load dashboard
    const chartCanvas = document.getElementById('moodChart');
    if (chartCanvas) {
        const data = JSON.parse(localStorage.getItem('wellnessData') || '[]');
        const labels = data.map(entry => entry.date);
        const moodData = data.map(entry => entry.mood);

        if (labels.length > 0) {
            new Chart(chartCanvas, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Mood Score',
                        data: moodData,
                        borderColor: 'rgba(75, 192, 192, 1)',
                        backgroundColor: 'rgba(75, 192, 192, 0.2)',
                        tension: 0.1
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 10
                        }
                    }
                }
            });
        } else {
            const ctx = chartCanvas.getContext('2d');
            ctx.font = '16px Arial';
            ctx.fillText('No data available. Please submit a check-in first.', 10, 50);
        }
    }
});
