import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MessageCircle, Users, Smile, Bot } from 'lucide-react';
import { getOpenAIResponse } from '../utils/openai';

const ChatPanel = ({ 
  messages = [], 
  participants = [], 
  currentUser = {}, 
  onSendMessage,
  isCollapsed,
  onToggleCollapse 
}) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const userMessage = newMessage.trim();
      onSendMessage(userMessage); // Enviar mensaje del usuario

      // Si el mensaje empieza con "IA:", enviar a OpenAI
      if (userMessage.toLowerCase().startsWith('ia:')) {
        const prompt = userMessage.substring(3).trim();
        const aiResponse = await getOpenAIResponse(prompt);
        onSendMessage(aiResponse, true); // Enviar respuesta de la IA
      }
      setNewMessage('');
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (isCollapsed) {
    return (
      <motion.div 
        className="fixed bottom-4 right-4 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <motion.button
          onClick={onToggleCollapse}
          className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <MessageCircle className="w-6 h-6" />
          {messages.length > 0 && (
            <motion.div 
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500 }}
            >
              {messages.length > 99 ? '99+' : messages.length}
            </motion.div>
          )}
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex flex-col h-full"
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="p-4 border-b border-white/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
            <MessageCircle className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold">Chat</h3>
            <p className="text-white/60 text-xs">{participants.length} participantes</p>
          </div>
        </div>
        <motion.button
          onClick={onToggleCollapse}
          className="w-8 h-8 text-white/60 hover:text-white hover:bg-white/10 rounded-lg flex items-center justify-center transition-all duration-200"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          ×
        </motion.button>
      </div>

      {/* Participants */}
      <div className="p-4 border-b border-white/20">
        <div className="flex items-center gap-2 mb-2">
          <Users className="w-4 h-4 text-white/60" />
          <span className="text-white/60 text-sm font-medium">En línea</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {participants.map((participant) => (
            <motion.div
              key={participant.id}
              className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2 ${
                participant.isHost 
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' 
                  : 'bg-white/20 text-white'
              }`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              {participant.name}
              {participant.isHost && ' 👑'}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              className={`flex ${message.userId === currentUser.id ? 'justify-end' : 'justify-start'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`max-w-[80%] ${
                message.userId === currentUser.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : message.userId === 'ai'
                    ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white'
                    : 'bg-white/20 text-white'
              } rounded-2xl px-4 py-2`}>
                {message.userId !== currentUser.id && (
                  <div className="text-xs font-medium mb-1 opacity-80 flex items-center gap-1">
                    {message.userId === 'ai' && <Bot className="w-3 h-3" />}
                    {message.userName}
                  </div>
                )}
                <div className="text-sm">{message.message}</div>
                <div className="text-xs opacity-60 mt-1">
                  {formatTime(message.timestamp)}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="p-4 border-t border-white/20">
        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Escribe un mensaje (ej: IA: ¿Qué es React?)"
            className="flex-1 px-4 py-2 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            maxLength={500}
          />
          <motion.button
            type="submit"
            disabled={!newMessage.trim()}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
              newMessage.trim()
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg'
                : 'bg-gray-500/50 text-gray-300 cursor-not-allowed'
            }`}
            whileHover={newMessage.trim() ? { scale: 1.1 } : {}}
            whileTap={newMessage.trim() ? { scale: 0.9 } : {}}
          >
            <Send className="w-4 h-4" />
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default ChatPanel;