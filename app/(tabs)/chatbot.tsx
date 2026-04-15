import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLanguage } from '../../lib/i18n/language-context';
import { useSidebar } from '../../lib/sidebar-context';
import { MessageCircleIcon, SendIcon, ArrowLeftIcon, MenuIcon, BotIcon } from 'lucide-react-native';
import { getBotResponse, getQuickQuestions, ChatMessage } from '../../lib/chatbot/knowledge-base';
import { useRouter } from 'expo-router';

export default function ChatbotScreen() {
  const { t, language } = useLanguage();
  const { open: openSidebar } = useSidebar();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scrollViewRef = useRef<ScrollView>(null);
  const inputRef = useRef<TextInput>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Initialize with welcome message
  useEffect(() => {
    const welcomeMessage: ChatMessage = {
      id: '1',
      text: t.welcomeMessage,
      sender: 'bot',
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  }, [t.welcomeMessage]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot thinking delay
    setTimeout(() => {
      const botResponseText = getBotResponse(text, language);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);

      // Scroll to bottom
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }, 800);
  };

  const handleQuickQuestion = (question: string) => {
    handleSend(question);
  };

  const quickQuestions = getQuickQuestions(language);

  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* Header */}
        <View
          style={{
            backgroundColor: '#16a34a',
            paddingTop: insets.top + 12,
            paddingBottom: 16,
            paddingHorizontal: 16,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <TouchableOpacity
              onPress={() => router.back()}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: 'rgba(255,255,255,0.18)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowLeftIcon size={20} color="#ffffff" />
            </TouchableOpacity>

            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <BotIcon size={20} color="#ffffff" />
                <Text style={{ color: '#ffffff', fontSize: 18, fontWeight: 'bold' }}>
                  {t.chatbotTitle}
                </Text>
              </View>
              <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 }}>
                {t.chatbotSubtitle}
              </Text>
            </View>
          </View>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: 8 }}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map((message) => (
            <View
              key={message.id}
              style={{
                marginBottom: 12,
                alignItems: message.sender === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              <View
                style={{
                  maxWidth: '85%',
                  padding: 12,
                  borderRadius: 16,
                  borderBottomRightRadius: message.sender === 'user' ? 4 : 16,
                  borderBottomLeftRadius: message.sender === 'bot' ? 4 : 16,
                  backgroundColor: message.sender === 'user' ? '#16a34a' : '#ffffff',
                  borderWidth: message.sender === 'bot' ? 1 : 0,
                  borderColor: '#e5e7eb',
                }}
              >
                <Text
                  style={{
                    color: message.sender === 'user' ? '#ffffff' : '#374151',
                    fontSize: 14,
                    lineHeight: 20,
                  }}
                >
                  {message.text}
                </Text>
                <Text
                  style={{
                    color: message.sender === 'user' ? 'rgba(255,255,255,0.7)' : '#9ca3af',
                    fontSize: 10,
                    marginTop: 4,
                    textAlign: 'right',
                  }}
                >
                  {message.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Text>
              </View>
            </View>
          ))}

          {isTyping && (
            <View style={{ marginBottom: 12, alignItems: 'flex-start' }}>
              <View
                style={{
                  backgroundColor: '#ffffff',
                  borderWidth: 1,
                  borderColor: '#e5e7eb',
                  borderRadius: 16,
                  borderBottomLeftRadius: 4,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                }}
              >
                <Text style={{ color: '#9ca3af', fontSize: 14 }}>{t.typingIndicator}</Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Quick Questions */}
        {messages.length <= 2 && (
          <View style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#6b7280', marginBottom: 8 }}>
              {t.quickQuestions}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {quickQuestions.slice(0, 4).map((question, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleQuickQuestion(question)}
                  style={{
                    backgroundColor: '#ffffff',
                    borderWidth: 1,
                    borderColor: '#16a34a',
                    borderRadius: 20,
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                  }}
                >
                  <Text style={{ color: '#16a34a', fontSize: 12, fontWeight: '500' }}>
                    {question}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Input Area */}
        <View
          style={{
            backgroundColor: '#ffffff',
            borderTopWidth: 1,
            borderTopColor: '#e5e7eb',
            paddingHorizontal: 12,
            paddingVertical: 8,
            paddingBottom: insets.bottom + 8,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <TextInput
              ref={inputRef}
              value={inputText}
              onChangeText={setInputText}
              placeholder={t.chatbotPlaceholder}
              placeholderTextColor="#9ca3af"
              multiline
              maxLength={500}
              style={{
                flex: 1,
                backgroundColor: '#f9fafb',
                borderRadius: 20,
                paddingHorizontal: 16,
                paddingVertical: 10,
                fontSize: 14,
                maxHeight: 100,
                borderWidth: 1,
                borderColor: '#e5e7eb',
              }}
              onSubmitEditing={() => handleSend(inputText)}
            />
            <TouchableOpacity
              onPress={() => handleSend(inputText)}
              disabled={!inputText.trim()}
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: inputText.trim() ? '#16a34a' : '#e5e7eb',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SendIcon size={20} color={inputText.trim() ? '#ffffff' : '#9ca3af'} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
