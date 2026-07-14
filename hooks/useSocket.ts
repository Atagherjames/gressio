import { SOCKET_URL } from '@/constants/url';
import { useAuthStore } from '@/store/auth';
import { UseSocketReturn } from '@/types/socket';
import { useEffect, useState } from 'react';
import { Socket, io } from 'socket.io-client';

// Singleton socket instance across the entire app session
let globalSocket: Socket | null = null;

export const useSocket = (): UseSocketReturn => {
  const token = useAuthStore((state) => state.token);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [isConnected, setIsConnected] = useState(globalSocket?.connected || false);
  const [socketInstance, setSocketInstance] = useState<Socket | null>(globalSocket);

  useEffect(() => {
    if (!isAuthenticated || !token) {
      if (globalSocket) {
        globalSocket.disconnect();
        globalSocket = null;
        setSocketInstance(null);
        setIsConnected(false);
      }
      return;
    }

    if (globalSocket?.connected) {
      setSocketInstance(globalSocket);
      setIsConnected(true);
      return;
    }

    if (!globalSocket) {
      const cleanToken = token ? token.replace(/^Bearer\s+/i, '').trim() : '';
      globalSocket = io(SOCKET_URL, {
        auth: { token: cleanToken },
        transports: ['websocket'],
        reconnection: true,
        reconnectionAttempts: 10,
        reconnectionDelay: 2000,
      });

      globalSocket.on('connect', () => {
        setIsConnected(true);
      });

      globalSocket.on('disconnect', () => {
        setIsConnected(false);
      });

      globalSocket.on('connect_error', () => {
        setIsConnected(false);
      });
    }

    setSocketInstance(globalSocket);
  }, [isAuthenticated, token]);

  return {
    socket: socketInstance,
    isConnected,
  };
};

export const useSocketEvent = <T = any>(
  socket: Socket | null,
  event: string,
  handler: (data: T) => void,
) => {
  useEffect(() => {
    if (!socket) return;
    socket.on(event, handler);
    return () => {
      socket.off(event, handler);
    };
  }, [socket, event, handler]);
};
