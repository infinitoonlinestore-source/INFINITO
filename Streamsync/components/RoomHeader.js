import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Users, Crown, LogOut, Check, Share2 } from 'lucide-react';

const RoomHeader = ({ 
  roomCode, 
  roomName, 
  participantCount, 
  isHost, 
  onLeaveRoom 
}) => {
  const [copied, setCopied] = useState(false);

  const copyRoomCode = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  };

  return (
    <motion.div 
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 mb-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <motion.div 
            className="w-12 h-12 bg-gradient-to-r from-pink-500 to-violet-500 rounded-xl flex items-center justify-center"
            whileHover={{ scale: 1.05, rotate: 5 }}
          >
            <Share2 className="w-6 h-6 text-white" />
          </motion.div>
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              {roomName}
              {isHost && <Crown className="w-5 h-5 text-yellow-400" />}
            </h1>
            <div className="flex items-center gap-4 text-white/60">
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span className="text-sm">{participantCount} participantes</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-sm">En vivo</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.div 
            className="bg-white/20 border border-white/30 rounded-xl px-4 py-2 flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
          >
            <div className="text-center">
              <div className="text-white/60 text-xs font-medium">Código de sala</div>
              <div className="text-white font-bold text-lg">{roomCode}</div>
            </div>
            <motion.button
              onClick={copyRoomCode}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center text-white transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </motion.button>
          </motion.div>

          <motion.button
            onClick={onLeaveRoom}
            className="px-4 py-2 bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl font-medium hover:bg-red-500/30 transition-all duration-300 flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LogOut className="w-4 h-4" />
            Salir
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default RoomHeader;