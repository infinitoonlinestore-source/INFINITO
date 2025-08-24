export const mockRooms = {
  'ABC123': {
    id: 'ABC123',
    name: 'Sala de Música',
    host: 'user1',
    currentVideo: {
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Never Gonna Give You Up - Rick Astley',
      isPlaying: true,
      currentTime: 45,
      duration: 213 // Duración del video en segundos
    },
    participants: [
      { id: 'user1', name: 'Creador', isHost: true },
      { id: 'user2', name: 'Espectador1', isHost: false },
      { id: 'user3', name: 'Espectador2', isHost: false }
    ],
    messages: [
      { id: '1', userId: 'user1', userName: 'Creador', message: '¡Bienvenidos a la sala!', timestamp: new Date() },
      { id: '2', userId: 'user2', userName: 'Espectador1', message: '¡Hola! ¿Qué vamos a ver?', timestamp: new Date() },
      { id: '3', userId: 'user3', userName: 'Espectador2', message: 'Espero que sea algo bueno 😄', timestamp: new Date() }
    ]
  }
};

export const mockUser = {
  id: 'user1',
  name: 'Usuario Demo'
};