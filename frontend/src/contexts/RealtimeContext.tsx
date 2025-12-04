import React, { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';

interface RealtimeContextType {
    isConnected: boolean;
    lastMessage: string | null;
}

const RealtimeContext = createContext<RealtimeContextType>({
    isConnected: false,
    lastMessage: null,
});

export const useRealtime = () => useContext(RealtimeContext);

export const RealtimeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isConnected, setIsConnected] = useState(false);
    const [lastMessage, setLastMessage] = useState<string | null>(null);
    const [socket, setSocket] = useState<WebSocket | null>(null);

    useEffect(() => {
        const ws = new WebSocket('ws://localhost:8000/ws');

        ws.onopen = () => {
            console.log('Connected to WebSocket');
            setIsConnected(true);
            toast.success('Connected to realtime server');
        };

        ws.onmessage = (event) => {
            console.log('WebSocket message:', event.data);
            setLastMessage(event.data);
            toast.info(`New update: ${event.data}`);
        };

        ws.onclose = () => {
            console.log('Disconnected from WebSocket');
            setIsConnected(false);
            toast.error('Disconnected from realtime server');
        };

        setSocket(ws);

        return () => {
            ws.close();
        };
    }, []);

    return (
        <RealtimeContext.Provider value={{ isConnected, lastMessage }}>
            {children}
        </RealtimeContext.Provider>
    );
};
