import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
};

const AIAssistantScreen: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', text: 'Hello! I am your MediQR AI Assistant. How can I help you today?' },
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Define styles inside component to ensure StyleSheet is initialized
  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa' },
    inner: { flex: 1 },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 15,
      paddingTop: Platform.OS === 'ios' ? 50 : 15,
      backgroundColor: '#fff',
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
    },
    aiIcon: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: '#3b53ff',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 10,
    },
    aiIconText: { color: '#fff', fontSize: 12, fontWeight: '700' },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#2c3e50' },
    messageList: { padding: 15, paddingBottom: 20 },
    messageBubble: {
      padding: 12,
      borderRadius: 15,
      marginBottom: 10,
      maxWidth: '85%',
    },
    userBubble: {
      backgroundColor: '#eaf3ff',
      alignSelf: 'flex-end',
      borderBottomRightRadius: 2,
    },
    assistantBubble: {
      backgroundColor: '#fff',
      alignSelf: 'flex-start',
      borderBottomLeftRadius: 2,
      borderWidth: 1,
      borderBottomColor: '#eee',
    },
    messageText: { fontSize: 15, lineHeight: 20 },
    userText: { color: '#2c3e50' },
    assistantText: { color: '#2c3e50' },
    loadingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 20,
      marginBottom: 10,
    },
    loadingText: { marginLeft: 10, fontSize: 12, color: '#666' },
    inputContainer: {
      flexDirection: 'row',
      padding: 10,
      backgroundColor: '#fff',
      borderTopWidth: 1,
      borderTopColor: '#eee',
      alignItems: 'center',
    },
    input: {
      flex: 1,
      backgroundColor: '#f0f2f5',
      borderRadius: 20,
      paddingHorizontal: 15,
      paddingVertical: 8,
      marginRight: 10,
      fontSize: 15,
      maxHeight: 100,
    },
    sendButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: '#000',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    // Mock AI logic matching Medi-Qr-main "coming soon" feel
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: "I'm currently in preview mode. Soon I'll be able to analyze your medical reports and provide health insights!",
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setLoading(false);
    }, 1000);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <Animated.View style={[styles.inner, { opacity: fadeAnim }]}>
        <View style={styles.header}>
          <View style={styles.aiIcon}>
            <Text style={styles.aiIconText}>AI</Text>
          </View>
          <Text style={styles.headerTitle}>MediQR Assistant</Text>
        </View>

        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messageList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
          renderItem={({ item }) => (
            <View
              style={[
                styles.messageBubble,
                item.role === 'user' ? styles.userBubble : styles.assistantBubble,
              ]}
            >
              <Text style={[
                styles.messageText,
                item.role === 'user' ? styles.userText : styles.assistantText
              ]}>
                {item.text}
              </Text>
            </View>
          )}
        />

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color="#3b53ff" />
            <Text style={styles.loadingText}>AI is thinking...</Text>
          </View>
        )}

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Ask anything..."
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Ionicons name="send" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
};

export default AIAssistantScreen;
