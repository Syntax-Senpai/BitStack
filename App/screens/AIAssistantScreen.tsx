
import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { colors, commonStyles, buttonStyles } from '../styles/commonStyles';
import ChatBubble from '../components/ChatBubble';
import { ChatMessage } from '../types';

const suggestedQuestions = [
  "How can I reduce my energy consumption?",
  "What is BRSR compliance?",
  "Explain my energy report",
  "Tips for solar panel efficiency",
  "How to calculate carbon footprint?",
];

const mockResponses = {
  "How can I reduce my energy consumption?": "Here are some effective ways to reduce energy consumption:\n\n1. **Smart Scheduling**: Use appliances during off-peak hours (10 PM - 6 AM)\n2. **LED Lighting**: Switch to LED bulbs - they use 75% less energy\n3. **Thermostat Management**: Set AC to 24°C in summer, 20°C in winter\n4. **Unplug Devices**: Electronics consume power even when off\n5. **Energy-Efficient Appliances**: Look for 5-star rated appliances\n\nYour current efficiency is 87% - great job! Focus on peak hour usage to improve further.",
  
  "What is BRSR compliance?": "BRSR (Business Responsibility and Sustainability Reporting) is India's ESG reporting framework:\n\n**Key Requirements:**\n• Environmental impact disclosure\n• Social responsibility metrics\n• Governance practices\n• Stakeholder engagement\n\n**For Energy Monitoring:**\n• Scope 1: Direct emissions (fuel, gas)\n• Scope 2: Indirect emissions (electricity)\n• Scope 3: Value chain emissions\n\nOur Enterprise plan provides BRSR-ready reports with all required metrics and documentation.",
  
  "Explain my energy report": "Your latest energy report shows excellent progress:\n\n**Key Highlights:**\n📊 **Consumption**: 185.2 kWh (5% decrease)\n🌱 **CO₂ Saved**: 92.6 kg (12% increase)\n💰 **Cost Savings**: $23.15 (8% increase)\n⚡ **Efficiency**: 87% (3% improvement)\n\n**Energy Mix:**\n• Solar: 65% (excellent!)\n• Wind: 25%\n• Battery: 10%\n\n**Recommendations:**\n1. Add battery storage for peak hours\n2. Your solar efficiency is 12% above average\n3. Reduce 2-4 PM consumption for better savings",
  
  "Tips for solar panel efficiency": "Here are proven tips to maximize your solar panel efficiency:\n\n**Maintenance:**\n🧹 Clean panels monthly (dust reduces efficiency by 15-25%)\n🔧 Check for loose connections quarterly\n🌡️ Ensure proper ventilation around panels\n\n**Optimization:**\n📐 Optimal tilt: 30-45° (varies by location)\n🧭 Face panels south for maximum sun exposure\n☁️ Trim nearby trees to avoid shading\n\n**Monitoring:**\n📱 Use smart inverters for real-time monitoring\n📊 Track daily/monthly output patterns\n⚠️ Set up alerts for performance drops\n\nYour current solar efficiency is 12% above average - keep it up!",
  
  "How to calculate carbon footprint?": "Carbon footprint calculation involves three main scopes:\n\n**Scope 1 (Direct Emissions):**\n• Company vehicles: fuel consumption × emission factor\n• On-site fuel burning: gas, oil, coal usage\n• Refrigerants: AC/cooling system leaks\n\n**Scope 2 (Indirect - Energy):**\n• Electricity: kWh × grid emission factor\n• Heating/cooling: energy source dependent\n\n**Scope 3 (Value Chain):**\n• Business travel, employee commuting\n• Supply chain emissions\n• Waste disposal\n\n**Formula Example:**\nElectricity: 1000 kWh × 0.82 kg CO₂/kWh = 820 kg CO₂\n\nOur app automatically calculates Scope 1 & 2. Enterprise plan includes Scope 3 tracking for complete BRSR compliance."
};

export default function AIAssistantScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: "Hi! I'm your AI sustainability assistant. I can help you understand your energy reports, provide tips for reducing consumption, explain BRSR compliance, and answer any questions about sustainable energy practices. How can I help you today?",
      isUser: false,
      timestamp: new Date().toISOString(),
    }
  ]);
  const [inputText, setInputText] = useState('');

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: text.trim(),
      isUser: true,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const response = mockResponses[text as keyof typeof mockResponses] || 
        "I understand you're asking about sustainability and energy efficiency. While I don't have a specific answer for that question, I can help you with:\n\n• Energy consumption optimization\n• BRSR compliance requirements\n• Solar panel efficiency tips\n• Carbon footprint calculations\n• Understanding your energy reports\n\nPlease try asking about one of these topics, or rephrase your question!";

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: response,
        isUser: false,
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, aiMessage]);
    }, 1000);

    setInputText('');
  };

  const handleSuggestedQuestion = (question: string) => {
    sendMessage(question);
  };

  return (
    <KeyboardAvoidingView 
      style={commonStyles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Text style={commonStyles.title}>AI Assistant</Text>
        <Text style={commonStyles.textSecondary}>
          Get personalized sustainability insights and tips
        </Text>
      </View>

      {/* Suggested Questions */}
      {messages.length <= 1 && (
        <View style={styles.suggestionsContainer}>
          <Text style={styles.suggestionsTitle}>Popular Questions:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {suggestedQuestions.map((question, index) => (
              <TouchableOpacity
                key={index}
                style={styles.suggestionChip}
                onPress={() => handleSuggestedQuestion(question)}
              >
                <Text style={styles.suggestionText}>{question}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Chat Messages */}
      <ScrollView 
        style={styles.messagesContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.messagesContent}
      >
        {messages.map((message) => (
          <ChatBubble key={message.id} message={message} />
        ))}
      </ScrollView>

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ask about energy efficiency, BRSR compliance..."
            placeholderTextColor={colors.textLight}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[
              styles.sendButton,
              !inputText.trim() && styles.sendButtonDisabled
            ]}
            onPress={() => sendMessage(inputText)}
            disabled={!inputText.trim()}
          >
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  suggestionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  suggestionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  suggestionChip: {
    backgroundColor: colors.backgroundAlt,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  suggestionText: {
    fontSize: 14,
    color: colors.text,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  messagesContent: {
    paddingBottom: 20,
  },
  inputContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.background,
    maxHeight: 100,
    marginRight: 12,
  },
  sendButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: colors.border,
  },
  sendButtonText: {
    color: colors.background,
    fontSize: 14,
    fontWeight: '600',
  },
});
