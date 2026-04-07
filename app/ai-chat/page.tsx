'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Brain, Send, Heart, ArrowLeft, Bot, User } from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I\'m Dr. Flex AI, your virtual physiotherapy assistant. I can help answer questions about chronic pain, injuries, exercises, and general health concerns. How can I assist you today?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = async (userMessage: string): Promise<string> => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('back pain') || lowerMessage.includes('backache')) {
      return 'Back pain is one of the most common issues we treat. It can be caused by poor posture, muscle strain, or spinal issues. I recommend:\n\n1. Gentle stretching exercises\n2. Core strengthening\n3. Maintaining good posture\n4. Avoiding prolonged sitting\n\nWould you like to book a consultation with one of our physiotherapists for a personalized assessment?';
    } else if (lowerMessage.includes('knee pain') || lowerMessage.includes('knee')) {
      return 'Knee pain can result from various factors including overuse, injury, or arthritis. Here are some initial steps:\n\n1. Rest and avoid high-impact activities\n2. Apply ice for 15-20 minutes\n3. Gentle range of motion exercises\n4. Strengthening quadriceps and hamstrings\n\nFor a proper diagnosis and treatment plan, I recommend booking an appointment with our specialists.';
    } else if (lowerMessage.includes('neck pain') || lowerMessage.includes('neck')) {
      return 'Neck pain is often caused by poor ergonomics, stress, or muscle tension. Try these tips:\n\n1. Adjust your workspace ergonomics\n2. Practice neck stretches every hour\n3. Use a supportive pillow\n4. Take regular breaks from screen time\n\nOur physiotherapists can provide hands-on treatment and personalized exercises.';
    } else if (lowerMessage.includes('shoulder pain') || lowerMessage.includes('shoulder')) {
      return 'Shoulder pain can be complex due to the joint\'s wide range of motion. Common causes include rotator cuff issues, tendonitis, or frozen shoulder. Initial care:\n\n1. Gentle pendulum exercises\n2. Avoid overhead activities temporarily\n3. Apply ice for acute pain\n4. Gradual strengthening exercises\n\nA professional assessment can identify the exact cause and treatment approach.';
    } else if (lowerMessage.includes('exercise') || lowerMessage.includes('workout')) {
      return 'Exercise is crucial for recovery and prevention! The key is to:\n\n1. Start slowly and progress gradually\n2. Focus on proper form\n3. Include both stretching and strengthening\n4. Listen to your body\n\nOur physiotherapists can design a customized exercise program based on your specific condition and goals.';
    } else if (lowerMessage.includes('appointment') || lowerMessage.includes('book') || lowerMessage.includes('schedule')) {
      return 'I\'d be happy to help you book an appointment! You can:\n\n1. Click the "Book Appointment" button on our homepage\n2. Sign in to your account\n3. Choose a doctor and time slot\n4. Provide your symptoms\n\nOur team will confirm your appointment shortly. We typically have availability within 24-48 hours.';
    } else if (lowerMessage.includes('cost') || lowerMessage.includes('price') || lowerMessage.includes('fee')) {
      return 'Our consultation fees vary by doctor and specialization, typically ranging from $50-$100 per session. We offer:\n\n1. Initial assessment and treatment plan\n2. Follow-up sessions\n3. Home exercise programs\n4. Progress monitoring\n\nMany insurance plans cover physiotherapy. Please check with your provider for coverage details.';
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return 'Hello! How can I help you today? I can answer questions about:\n\n- Pain management (back, neck, knee, shoulder)\n- Exercise and rehabilitation\n- Injury prevention\n- Booking appointments\n- Our services and treatments\n\nWhat would you like to know?';
    } else {
      return 'Thank you for your question. While I can provide general information, I recommend consulting with one of our qualified physiotherapists for personalized advice. They can:\n\n1. Perform a thorough assessment\n2. Diagnose your specific condition\n3. Create a customized treatment plan\n4. Monitor your progress\n\nWould you like to book a consultation?';
    }
  };

  const saveToHistory = async (userMessage: string, aiResponse: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('ai_chat_history').insert({
        user_id: user.id,
        message: userMessage,
        response: aiResponse,
      });
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    const aiResponse = await getAIResponse(input);

    await saveToHistory(input, aiResponse);

    setTimeout(() => {
      const assistantMessage: Message = {
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Heart className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold text-purple-900">HealingMonk</span>
          </Link>
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 bg-purple-100 px-4 py-2 rounded-full mb-4">
            <Brain className="w-5 h-5 text-purple-600" />
            <span className="text-purple-900 font-semibold">DR.FLEX AI Assistant</span>
          </div>
          <h1 className="text-3xl font-bold text-purple-900 mb-2">AI-Powered Medical Support</h1>
          <p className="text-gray-600">Get instant answers to your health and physiotherapy questions</p>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <CardTitle className="flex items-center space-x-2">
              <Bot className="w-6 h-6" />
              <span>Chat with Dr. Flex AI</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-[500px] overflow-y-auto p-6 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex items-start space-x-3 ${
                    message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.role === 'user'
                        ? 'bg-purple-600'
                        : 'bg-gradient-to-br from-purple-500 to-pink-500'
                    }`}
                  >
                    {message.role === 'user' ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <Bot className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div
                    className={`flex-1 rounded-lg p-4 ${
                      message.role === 'user'
                        ? 'bg-purple-100 text-purple-900'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="whitespace-pre-line">{message.content}</p>
                    <p className="text-xs mt-2 opacity-60">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 rounded-lg p-4 bg-gray-100">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className="border-t p-4 bg-white">
              <div className="flex space-x-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your question here..."
                  className="flex-1"
                  disabled={loading}
                />
                <Button
                  onClick={handleSend}
                  className="bg-purple-600 hover:bg-purple-700"
                  disabled={loading || !input.trim()}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Note: This AI assistant provides general information only. Always consult with a healthcare professional for medical advice.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">Ready for a professional consultation?</p>
          <Link href="/dashboard/user/book-appointment">
            <Button className="bg-purple-600 hover:bg-purple-700">
              Book Appointment with Real Doctor
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
