// Simple sentiment analysis based on keyword matching
const positiveWords = ['happy', 'good', 'great', 'excellent', 'joy', 'love', 'excited', 'positive', 'well', 'fine', 'awesome', 'fantastic', 'amazing', 'wonderful', 'cheerful'];
const negativeWords = ['sad', 'bad', 'terrible', 'angry', 'hate', 'upset', 'depressed', 'anxious', 'worried', 'stressed', 'frustrated', 'tired', 'exhausted', 'overwhelmed', 'lonely'];

function analyzeSentiment(text) {
    const words = text.toLowerCase().split(/\s+/);
    let positiveCount = 0;
    let negativeCount = 0;

    words.forEach(word => {
        if (positiveWords.includes(word)) positiveCount++;
        if (negativeWords.includes(word)) negativeCount++;
    });

    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
}
