import { Socket } from "socket.io-client";

export interface UseSocketReturn {
    socket: Socket | null;
    isConnected: boolean;
}