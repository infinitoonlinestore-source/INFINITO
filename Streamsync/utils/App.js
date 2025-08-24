import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import HomePage from './components/HomePage';
import RoomPage from './components/RoomPage';
import { generateRoomCode, generateUserId } from './utils/videoUtils';
// Importamos mockRooms para inicializar, pero luego lo manejamos internamente
import { mockRooms as initialMockRooms } from './mock/roomData';

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentRoom, setCurrentRoom] = useState(null);
  // Usamos un estado para las salas para que se puedan añadir y eliminar dinámicamente
  const [rooms, setRooms] = useState(initialMockRooms);

  const handleCreateRoom = (userName) => {
    const roomCode = generateRoomCode();
    const userId = generateUserId();
    
    const user = {
      id: userId,
      name: userName
    };

    const newRoom = {
      id: roomCode,
      name: `Sala de ${userName}`,
      host: userId,
      currentVideo: null,
      participants: [
        { id: userId, name: userName, isHost: true }
      ],
      messages: [
        {
          id: '1',
          userId: 'system',
          userName: 'Sistema',
          message: `¡Bienvenido a la sala ${roomCode}! Comparte el código con tus amigos.`,
          timestamp: new Date()
        }
      ]
    };

    // Actualizamos el estado de las salas
    setRooms(prev => ({ ...prev, [roomCode]: newRoom }));
    setCurrentUser(user);
    setCurrentRoom(newRoom);
  };

  const handleJoinRoom = (roomCode, userName) => {
    // Asegurarse de que el código de la sala sea en mayúsculas para la búsqueda
    const upperCaseRoomCode = roomCode.toUpperCase();
    const room = rooms[upperCaseRoomCode]; // Buscamos la sala en el estado actual de `rooms`
    
    if (!room) {
      alert('Sala no encontrada. Verifica el código e inténtalo de nuevo.');
      return;
    }

    if (room.participants.length >= 8) {
      alert('La sala está llena (máximo 8 participantes)');
      return;
    }

    const userId = generateUserId();
    const user = {
      id: userId,
      name: userName
    };

    // Actualizar la sala existente con el nuevo participante
    const updatedRoom = {
      ...room,
      participants: [
        ...room.participants,
        { id: userId, name: userName, isHost: false }
      ],
      messages: [
        ...room.messages,
        {
          id: generateUserId(),
          userId: 'system',
          userName: 'Sistema',
          message: `${userName} se unió a la sala`,
          timestamp: new Date()
        }
      ]
    };

    setRooms(prev => ({ ...prev, [upperCaseRoomCode]: updatedRoom }));
    setCurrentUser(user);
    setCurrentRoom(updatedRoom);
  };

  const handleLeaveRoom = () => {
    // Cuando un usuario sale, necesitamos actualizar la sala para eliminarlo
    if (currentRoom && currentUser) {
      const updatedParticipants = currentRoom.participants.filter(
        (p) => p.id !== currentUser.id
      );

      const updatedRoom = {
        ...currentRoom,
        participants: updatedParticipants,
        messages: [
          ...currentRoom.messages,
          {
            id: generateUserId(),
            userId: 'system',
            userName: 'Sistema',
            message: `${currentUser.name} ha salido de la sala.`,
            timestamp: new Date(),
          },
        ],
      };

      // Si no quedan participantes, o si el host se va, podemos "cerrar" la sala
      if (updatedParticipants.length === 0 || currentUser.id === currentRoom.host) {
        const newRooms = { ...rooms };
        delete newRooms[currentRoom.id];
        setRooms(newRooms);
      } else {
        setRooms((prev) => ({ ...prev, [currentRoom.id]: updatedRoom }));
      }
    }
    setCurrentUser(null);
    setCurrentRoom(null);
  };

  return (
    <Router>
      <div className="min-h-screen">
        <AnimatePresence mode="wait">
          {!currentRoom ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <HomePage
                onCreateRoom={handleCreateRoom}
                onJoinRoom={handleJoinRoom}
              />
            </motion.div>
          ) : (
            <motion.div
              key="room"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <RoomPage
                roomData={currentRoom}
                currentUser={currentUser}
                onLeaveRoom={handleLeaveRoom}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
};

export default App;