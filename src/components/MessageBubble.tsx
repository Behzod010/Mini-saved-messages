import React from 'react';

interface MessageBubbleProps {
  text: string;
  sender: string;
  timestamp: Date | null;
  isOwnMessage: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ text, sender, timestamp, isOwnMessage }) => {
  // Vaqtni formatlash
  const formatTime = (date: Date | null): string => {
    if (!date) return '';
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  // Email dan foydalanuvchi nomini olish
  const getUserName = (email: string): string => {
    return email.split('@')[0];
  };

  return (
    <div
      className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} animate-fade-in`}
    >
      <div
        className={`max-w-[80%] sm:max-w-[70%] md:max-w-[60%] ${
          isOwnMessage
            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl rounded-br-md'
            : 'bg-slate-700/80 text-white rounded-2xl rounded-bl-md'
        } px-4 py-3 shadow-lg`}
      >
        {/* Sender nomi (faqat boshqa foydalanuvchilar uchun) */}
        {!isOwnMessage && (
          <p className="text-xs text-purple-400 font-medium mb-1">
            {getUserName(sender)}
          </p>
        )}
        
        {/* Xabar matni */}
        <p className="text-sm sm:text-base break-words whitespace-pre-wrap">
          {text}
        </p>
        
        {/* Vaqt */}
        <p className={`text-xs mt-1 text-right ${
          isOwnMessage ? 'text-purple-200' : 'text-gray-400'
        }`}>
          {formatTime(timestamp)}
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;
