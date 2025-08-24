import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import RoomHeader from './RoomHeader';
import VideoPlayer from './VideoPlayer';
import ChatPanel from './ChatPanel';
import { generateUserId } from '../utils/videoUtils';

const RoomPage = ({ 
  roomData, 
  currentUser, 
  onLeaveRoom 
}) => {
  const [room, setRoom] = useState(roomData);
  const [isChatCollapsed, setIsChatCollapsed] = useState(false);
  const [messages, setMessages] = useState(roomData.messages || []);

  const isHost = currentUser.id === room.host;

  const handlePlayPause = () => {
    if (isHost) {
      setRoom(prev => ({
        ...prev,
        currentVideo: {
          ...prev.currentVideo,
          isPlaying: !prev.currentVideo.isPlaying
        }
      }));
    }
  };

  const handleVideoChange = (newUrl) => {
    if (isHost) {
      setRoom(prev => ({
        ...prev,
        currentVideo: {
          url: newUrl,
          title: 'Nuevo Video',
          isPlaying: false,
          currentTime: 0,
          duration: 600 // Valor por defecto, en un caso real se obtendría la duración real
        }
      }));
    }
  };

  const handleSendMessage = (messageText, isAI = false) => {
    const newMessage = {
      id: generateUserId(),
      userId: isAI ? 'ai' : currentUser.id,
      userName: isAI ? 'StreamSync AI' : currentUser.name,
      message: messageText,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleTimeUpdate = (time) => {
    if (isHost) {
      setRoom(prev => ({
        ...prev,
        currentVideo: {
          ...prev.currentVideo,
          currentTime: time
        }
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-7xl mx-auto">
        <RoomHeader
          roomCode={room.id}
          roomName={room.name}
          participantCount={room.participants.length}
          isHost={isHost}
          onLeaveRoom={onLeaveRoom}
        />

        <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-200px)]">
          {/* Video Section - Siempre arriba en móvil, a la izquierda en desktop */}
          <motion.div 
            className={`flex-1 transition-all duration-300 ${
              isChatCollapsed ? 'lg:flex-1' : 'lg:flex-1 lg:max-w-4xl'
            }`}
            layout
          >
            <VideoPlayer
              videoUrl={room.currentVideo?.url}
              isPlaying={room.currentVideo?.isPlaying}
              currentTime={room.currentVideo?.currentTime || 0}
              duration={room.currentVideo?.duration || 0}
              isHost={isHost}
              onPlayPause={handlePlayPause}
              onTimeUpdate={handleTimeUpdate}
              onVideoChange={handleVideoChange}
            />
          </motion.div>

          {/* Chat Section - Abajo en móvil, a la derecha en desktop */}
          <div className="lg:w-80 w-full h-full lg:h-auto">
            <ChatPanel
              messages={messages}
              participants={room.participants}
              currentUser={currentUser}
              onSendMessage={handleSendMessage}
              isCollapsed={isChatCollapsed}
              onToggleCollapse={() => setIsChatCollapsed(!isChatCollapsed)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomPage;