import React, { createContext, useContext, useState, useEffect } from 'react';
import { Message, Conversation, MessageContextType, ConversationParticipant } from '../types';
import { useAuth } from './AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from './ToastContext';

const MessageContext = createContext<MessageContextType | undefined>(undefined);

export const useMessages = () => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error('useMessages must be used within a MessageProvider');
  }
  return context;
};

// Mock support agents
const supportAgents: ConversationParticipant[] = [
  {
    id: 'support-1',
    name: 'Sarah Johnson',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
    role: 'support',
    isOnline: true
  },
  {
    id: 'support-2',
    name: 'Mike Chen',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
    role: 'support',
    isOnline: true
  },
  {
    id: 'support-3',
    name: 'Emma Davis',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
    role: 'support',
    isOnline: false,
    lastSeen: new Date(Date.now() - 30 * 60 * 1000).toISOString()
  }
];

export const MessageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const [conversations, setConversations] = useLocalStorage<Conversation[]>('conversations', []);
  const [messages, setMessages] = useLocalStorage<{ [conversationId: string]: Message[] }>('messages', {});
  const [activeConversation, setActiveConversation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Calculate total unread count
  const unreadCount = conversations.reduce((total, conv) => total + conv.unreadCount, 0);

  // Auto-reply system for demo purposes
  const autoReplyMessages = [
    "Thank you for contacting us! How can I help you today?",
    "I understand your concern. Let me look into this for you.",
    "That's a great question! Here's what I can tell you...",
    "I'll be happy to assist you with that. Give me just a moment.",
    "Thanks for your patience. I've found some information that might help.",
    "Is there anything else I can help you with today?",
    "I hope this information is helpful. Please let me know if you need anything else!",
    "Thank you for choosing EliteStore. We appreciate your business!"
  ];

  const getRandomSupportAgent = () => {
    return supportAgents[Math.floor(Math.random() * supportAgents.length)];
  };

  const sendMessage = async (conversationId: string, content: string, type: Message['type'] = 'text') => {
    if (!user || !content.trim()) return;

    setIsLoading(true);

    const newMessage: Message = {
      id: Date.now().toString(),
      conversationId,
      senderId: user.id,
      senderName: `${user.firstName} ${user.lastName}`,
      content: content.trim(),
      timestamp: new Date().toISOString(),
      type,
      isRead: true,
      attachments: []
    };

    // Add user message
    setMessages(prev => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), newMessage]
    }));

    // Update conversation
    setConversations(prev => prev.map(conv => 
      conv.id === conversationId 
        ? { 
            ...conv, 
            lastMessage: newMessage, 
            updatedAt: new Date().toISOString() 
          }
        : conv
    ));
    
    // Show message sent toast
    addToast({
      type: 'success',
      title: 'Message Sent!',
      message: 'Your message has been delivered successfully.',
      duration: 3000
    });

    // Simulate auto-reply after a delay (for demo purposes)
    setTimeout(() => {
      const supportAgent = getRandomSupportAgent();
      const autoReply: Message = {
        id: (Date.now() + 1).toString(),
        conversationId,
        senderId: supportAgent.id,
        senderName: supportAgent.name,
        senderAvatar: supportAgent.avatar,
        content: autoReplyMessages[Math.floor(Math.random() * autoReplyMessages.length)],
        timestamp: new Date().toISOString(),
        type: 'text',
        isRead: false,
        attachments: []
      };

      setMessages(prev => ({
        ...prev,
        [conversationId]: [...(prev[conversationId] || []), autoReply]
      }));

      // Update conversation with auto-reply
      setConversations(prev => prev.map(conv => 
        conv.id === conversationId 
          ? { 
              ...conv, 
              lastMessage: autoReply, 
              updatedAt: new Date().toISOString(),
              unreadCount: activeConversation === conversationId ? 0 : conv.unreadCount + 1
            }
          : conv
      ));

      setIsLoading(false);
    }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
  };

  const markAsRead = (conversationId: string, messageId?: string) => {
    if (messageId) {
      // Mark specific message as read
      setMessages(prev => ({
        ...prev,
        [conversationId]: prev[conversationId]?.map(msg => 
          msg.id === messageId ? { ...msg, isRead: true } : msg
        ) || []
      }));
    } else {
      // Mark all messages in conversation as read
      setMessages(prev => ({
        ...prev,
        [conversationId]: prev[conversationId]?.map(msg => ({ ...msg, isRead: true })) || []
      }));
    }

    // Reset unread count for conversation
    setConversations(prev => prev.map(conv => 
      conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv
    ));
  };

  const createConversation = async (type: Conversation['type'], title?: string): Promise<string> => {
    if (!user) throw new Error('User must be authenticated');

    const supportAgent = getRandomSupportAgent();
    const conversationId = Date.now().toString();

    const newConversation: Conversation = {
      id: conversationId,
      participants: [
        {
          id: user.id,
          name: `${user.firstName} ${user.lastName}`,
          role: 'customer',
          isOnline: true
        },
        supportAgent
      ],
      unreadCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      type,
      title: title || `${type.charAt(0).toUpperCase() + type.slice(1)} Chat`,
      status: 'active'
    };

    setConversations(prev => [newConversation, ...prev]);

    // Send welcome message
    const welcomeMessage: Message = {
      id: (Date.now() + 1).toString(),
      conversationId,
      senderId: supportAgent.id,
      senderName: supportAgent.name,
      senderAvatar: supportAgent.avatar,
      content: `Hi ${user.firstName}! Welcome to EliteStore support. How can I help you today?`,
      timestamp: new Date().toISOString(),
      type: 'system',
      isRead: false,
      attachments: []
    };

    setMessages(prev => ({
      ...prev,
      [conversationId]: [welcomeMessage]
    }));

    // Update conversation with welcome message
    setConversations(prev => prev.map(conv => 
      conv.id === conversationId 
        ? { ...conv, lastMessage: welcomeMessage, unreadCount: 1 }
        : conv
    ));

    return conversationId;
  };

  const deleteConversation = (conversationId: string) => {
    setConversations(prev => prev.filter(conv => conv.id !== conversationId));
    setMessages(prev => {
      const newMessages = { ...prev };
      delete newMessages[conversationId];
      return newMessages;
    });
    if (activeConversation === conversationId) {
      setActiveConversation(null);
    }
  };

  const closeConversation = (conversationId: string) => {
    setConversations(prev => prev.map(conv => 
      conv.id === conversationId ? { ...conv, status: 'closed' } : conv
    ));
  };

  // Mark messages as read when conversation becomes active
  useEffect(() => {
    if (activeConversation) {
      markAsRead(activeConversation);
    }
  }, [activeConversation]);

  return (
    <MessageContext.Provider value={{
      conversations,
      messages,
      activeConversation,
      unreadCount,
      isLoading,
      sendMessage,
      markAsRead,
      createConversation,
      setActiveConversation,
      deleteConversation,
      closeConversation
    }}>
      {children}
    </MessageContext.Provider>
  );
};