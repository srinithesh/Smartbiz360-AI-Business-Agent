import { useEffect, useRef } from 'react';
import { Order, OrderStatus } from '../types';

export type WebSocketMessage = 
    | { type: 'NEW_ORDER'; payload: Order }
    | { type: 'ORDER_UPDATE'; payload: { id: string; status: OrderStatus } };

export const useWebSocket = (onMessage: (message: WebSocketMessage) => void) => {
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    // Connect to local backend WS
    const ws = new WebSocket('ws://localhost:4000');

    ws.onopen = () => {
      console.log('Connected to WebSocket');
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch (err) {
        console.error('WS Parse Error', err);
      }
    };

    wsRef.current = ws;

    return () => {
      ws.close();
    };
  }, [onMessage]);
};
