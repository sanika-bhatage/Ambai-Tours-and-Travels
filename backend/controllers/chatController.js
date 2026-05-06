const axios = require('axios');

// @route   POST /api/chat
// @desc    Chat with AI assistant
// @access  Public
exports.chat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Please provide a message' });
    }

    // Using free alternative (you can replace with OpenAI API)
    // For production, use: process.env.OPENAI_API_KEY
    
    // Mock response - replace with real API call
    const response = await getChatResponse(message);

    res.status(200).json({
      success: true,
      reply: response,
      message: 'Chat response generated',
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ message: 'Error generating chat response', error: error.message });
  }
};

// Mock chat response function
const getChatResponse = async (userMessage) => {
  // This is a mock implementation
  // For production, integrate with OpenAI API or another AI service
  
  const responses = {
    greeting: "Hello! Welcome to Ambai Travel. How can I help you today?",
    packages: "We offer various travel packages to destinations across India and internationally. Would you like to know about specific destinations?",
    booking: "To make a booking, please search for a package, select your preferred dates and number of travelers, and follow the booking process.",
    payment: "We accept payments via credit card, debit card, and online wallets through Razorpay. Your payment is secure and encrypted.",
    default: "Thank you for your question. For more specific information, please contact our support team at support@ambaitravel.com",
  };

  const lowerMessage = userMessage.toLowerCase();

  if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
    return responses.greeting;
  } else if (lowerMessage.includes('package') || lowerMessage.includes('destination')) {
    return responses.packages;
  } else if (lowerMessage.includes('book') || lowerMessage.includes('booking')) {
    return responses.booking;
  } else if (lowerMessage.includes('payment') || lowerMessage.includes('pay')) {
    return responses.payment;
  } else {
    return responses.default;
  }
};

// Optional: Real OpenAI integration (uncomment and configure when ready)
/*
const getOpenAIChatResponse = async (userMessage) => {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful travel assistant for Ambai Travel Platform. Help users with travel packages, bookings, and travel-related questions.',
          },
          {
            role: 'user',
            content: userMessage,
          },
        ],
        max_tokens: 150,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI error:', error);
    return 'Sorry, I encountered an error. Please try again later.';
  }
};
*/
