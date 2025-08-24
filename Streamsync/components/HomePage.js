import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Users, Plus, ArrowRight, Video, Wifi } from 'lucide-react';

const HomePage = ({ onCreateRoom, onJoinRoom }) => {
  const [joinCode, setJoinCode] = useState('');
  const [userName, setUserName] = useState('');
  const [showJoinForm, setShowJoinForm] = useState(false);

  const handleCreateRoom = () => {
    if (userName.trim()) {
      onCreateRoom(userName.trim());
    } else {
      alert('Por favor, ingresa tu nombre para crear una sala.');
    }
  };

  const handleJoinRoom = () => {
    if (userName.trim() && joinCode.trim()) {
      onJoinRoom(joinCode.toUpperCase(), userName.trim());
    } else {
      alert('Por favor, ingresa tu nombre y el código de la sala.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <motion.div 
        className="max-w-md w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.div 
            className="w-20 h-20 bg-gradient-to-r from-pink-500 to-violet-500 rounded-2xl flex items-center justify-center mx-auto mb-4"
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Video className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-4xl font-bold text-white mb-2">StreamSync</h1>
          <p className="text-blue-200">Ve videos sincronizados con amigos</p>
        </motion.div>

        <motion.div 
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 space-y-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div>
            <label htmlFor="userName" className="block text-white font-medium mb-2">Tu nombre</label>
            <input
              id="userName"
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Ingresa tu nombre"
              className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
            />
          </div>

          <div className="space-y-4">
            <motion.button
              onClick={handleCreateRoom}
              disabled={!userName.trim()}
              className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3 ${
                userName.trim()
                  ? 'bg-gradient-to-r from-pink-500 to-violet-500 text-white hover:shadow-lg hover:scale-105'
                  : 'bg-gray-500/50 text-gray-300 cursor-not-allowed'
              }`}
              whileHover={userName.trim() ? { scale: 1.02 } : {}}
              whileTap={userName.trim() ? { scale: 0.98 } : {}}
            >
              <Plus className="w-5 h-5" />
              Crear Sala
            </motion.button>

            <motion.button
              onClick={() => setShowJoinForm(!showJoinForm)}
              className="w-full py-4 bg-white/20 border border-white/30 rounded-xl text-white font-semibold hover:bg-white/30 transition-all duration-300 flex items-center justify-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Users className="w-5 h-5" />
              Unirse a Sala
            </motion.button>
          </div>

          <motion.div
            initial={false}
            animate={{ 
              height: showJoinForm ? 'auto' : 0,
              opacity: showJoinForm ? 1 : 0,
              paddingTop: showJoinForm ? '1rem' : '0rem' // Añadir padding top cuando se expande
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-white/20" // Mover el borde aquí
          >
            <div className="space-y-4">
              <label htmlFor="joinCode" className="block text-white font-medium mb-2">Código de Sala</label>
              <input
                id="joinCode"
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                placeholder="Ej: ABC123"
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                maxLength={6}
              />
              <motion.button
                onClick={handleJoinRoom}
                disabled={!userName.trim() || !joinCode.trim()}
                className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                  userName.trim() && joinCode.trim()
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg'
                    : 'bg-gray-500/50 text-gray-300 cursor-not-allowed'
                }`}
                whileHover={userName.trim() && joinCode.trim() ? { scale: 1.02 } : {}}
                whileTap={userName.trim() && joinCode.trim() ? { scale: 0.98 } : {}}
              >
                <ArrowRight className="w-4 h-4" />
                Unirse
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-2 text-blue-200 text-sm">
            <Wifi className="w-4 h-4" />
            <span>Conexión en tiempo real</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HomePage;