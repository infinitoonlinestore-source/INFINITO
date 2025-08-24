import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize, Link } from 'lucide-react';
import { extractVideoId, getVideoType } from '../utils/videoUtils';

const VideoPlayer = ({ 
  videoUrl, 
  isPlaying, 
  currentTime, 
  isHost, 
  onPlayPause, 
  onTimeUpdate,
  onVideoChange,
  duration // Nueva prop para la duración total del video
}) => {
  const [videoId, setVideoId] = useState('');
  const [videoType, setVideoType] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [volume, setVolume] = useState(50);
  const [isMuted, setIsMuted] = useState(false);
  const iframeRef = useRef(null);
  const [localCurrentTime, setLocalCurrentTime] = useState(currentTime);
  const [isSeeking, setIsSeeking] = useState(false);

  useEffect(() => {
    if (videoUrl) {
      const id = extractVideoId(videoUrl);
      const type = getVideoType(videoUrl);
      setVideoId(id);
      setVideoType(type);
    }
  }, [videoUrl]);

  useEffect(() => {
    // Sincronizar el estado de reproducción y tiempo si no es el host
    // Esto es una simulación, en un entorno real se usaría WebSockets
    if (!isHost && iframeRef.current && videoId && !isSeeking) {
      setLocalCurrentTime(currentTime);
      const iframe = iframeRef.current;
      const currentSrc = iframe.src;
      const newSrc = getEmbedUrl();
      if (currentSrc !== newSrc) {
        iframe.src = newSrc;
      }
    }
  }, [isPlaying, currentTime, isHost, videoId, isSeeking]);

  // Actualizar el tiempo localmente para la barra de progreso
  useEffect(() => {
    let interval;
    if (isPlaying && !isSeeking) {
      interval = setInterval(() => {
        setLocalCurrentTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isSeeking]);

  const handleUrlSubmit = () => {
    if (newUrl.trim() && isHost) {
      onVideoChange(newUrl.trim());
      setNewUrl('');
      setShowUrlInput(false);
    }
  };

  const getEmbedUrl = () => {
    if (!videoId) return '';
    
    const autoplay = isPlaying ? 1 : 0;
    const start = Math.floor(localCurrentTime); // Usar localCurrentTime para la URL

    switch (videoType) {
      case 'youtube':
        return `https://www.youtube.com/embed/${videoId}?autoplay=${autoplay}&start=${start}&controls=0&modestbranding=1&rel=0&enablejsapi=1`;
      case 'vimeo':
        return `https://player.vimeo.com/video/${videoId}?autoplay=${autoplay}&t=${start}s`;
      case 'dailymotion':
        return `https://www.dailymotion.com/embed/video/${videoId}?autoplay=${autoplay}&start=${start}&controls=0`;
      default:
        return '';
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e) => {
    if (isHost) {
      const newTime = parseFloat(e.target.value);
      setLocalCurrentTime(newTime);
      onTimeUpdate(newTime); // Notificar al padre (y simular sincronización)
    }
  };

  if (!videoUrl) {
    return (
      <motion.div 
        className="bg-gray-900 rounded-2xl aspect-video flex flex-col items-center justify-center p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div 
          className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-6"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Play className="w-10 h-10 text-white ml-1" />
        </motion.div>
        <h3 className="text-white text-xl font-bold mb-2">No hay video seleccionado</h3>
        <p className="text-gray-400 text-center mb-6">
          {isHost ? 'Pega una URL de video para comenzar' : 'Esperando que el host seleccione un video'}
        </p>
        
        {isHost && (
          <motion.button
            onClick={() => setShowUrlInput(true)}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link className="w-4 h-4" />
            Agregar Video
          </motion.button>
        )}
        {showUrlInput && isHost && (
          <motion.div 
            className="mt-4 w-full flex gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <input
              type="text"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="Pega la URL del video (YouTube, Vimeo, Dailymotion)"
              className="flex-1 px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <motion.button
              onClick={handleUrlSubmit}
              disabled={!newUrl.trim()}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                newUrl.trim()
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg'
                  : 'bg-gray-500/50 text-gray-300 cursor-not-allowed'
              }`}
              whileHover={newUrl.trim() ? { scale: 1.05 } : {}}
              whileTap={newUrl.trim() ? { scale: 0.95 } : {}}
            >
              Cargar
            </motion.button>
          </motion.div>
        )}
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      {isHost && (
        <motion.div 
          className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex gap-2">
            <input
              type="text"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="Pega la URL del video (YouTube, Vimeo, Dailymotion)"
              className="flex-1 px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <motion.button
              onClick={handleUrlSubmit}
              disabled={!newUrl.trim()}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                newUrl.trim()
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg'
                  : 'bg-gray-500/50 text-gray-300 cursor-not-allowed'
              }`}
              whileHover={newUrl.trim() ? { scale: 1.05 } : {}}
              whileTap={newUrl.trim() ? { scale: 0.95 } : {}}
            >
              Cambiar
            </motion.button>
          </div>
        </motion.div>
      )}

      <motion.div 
        className="relative bg-black rounded-2xl overflow-hidden aspect-video"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {videoId && (
          <iframe
            ref={iframeRef}
            src={getEmbedUrl()}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
        
        <motion.div 
          className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-xl p-4 flex flex-col gap-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-4">
            {isHost && (
              <motion.button
                onClick={onPlayPause}
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </motion.button>
            )}
            
            <div className="flex-1 flex items-center gap-3">
              <span className="text-white text-sm font-medium">
                {formatTime(localCurrentTime)}
              </span>
              <input
                type="range"
                min="0"
                max={duration || 600} // Usar la duración real si está disponible, sino un valor por defecto
                value={localCurrentTime}
                onChange={handleSeek}
                onMouseDown={() => setIsSeeking(true)}
                onMouseUp={() => setIsSeeking(false)}
                className={`flex-1 h-1 bg-white/20 rounded-full appearance-none slider ${isHost ? 'cursor-pointer' : 'cursor-default'}`}
                disabled={!isHost}
              />
              <span className="text-white text-sm font-medium">
                {formatTime(duration || 0)}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <motion.button
                onClick={() => setIsMuted(!isMuted)}
                className="w-8 h-8 text-white hover:text-blue-400 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </motion.button>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(e.target.value)}
                className="w-16 h-1 bg-white/20 rounded-full appearance-none slider"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default VideoPlayer;