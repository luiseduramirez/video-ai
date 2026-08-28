'use client';

import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';

let globalSocket: Socket | null = null;

export function useSocket(): Socket | null {
  const [socket, setSocket] = useState<Socket | null>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    try {
      const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';

      if (globalSocket) {
        setSocket(globalSocket);
        return;
      }

      globalSocket = io(socketUrl, {
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        reconnectionAttempts: 5,
      });

      globalSocket.on('connect', () => {
        console.log('Socket.io connected');
        setSocket(globalSocket);
      });

      globalSocket.on('connect_error', (error) => {
        console.warn('Socket.io connection error:', error);
      });

      globalSocket.on('disconnect', () => {
        console.log('Socket.io disconnected');
      });
    } catch (error) {
      console.error('Failed to initialize Socket.io:', error);
    }

    return () => {
      // Don't disconnect on unmount to keep connection alive for other components
    };
  }, []);

  return socket;
}
