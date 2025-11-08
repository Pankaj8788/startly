import { Client } from "@stomp/stompjs";
import axios from "axios";
import SockJS from "sockjs-client";

let stompClient = null;

export const connectWebSocket = (
  ticketId,
  userId,
  onMessageReceived,
  onEmployeeConnected,
  onEmployeeDisconnected
) => {
  const API_BASE_URL = "https://testapisupport.ipaisa.co.in/supportapp";

  if (stompClient && stompClient.connected) {
    console.log("Already connected to WebSocket");
    return;
  }

  function fetchLastKnownStatus(tid) {
    if (stompClient && stompClient.connected) {
      console.log("🔄 Fetching last known status...");
      stompClient.publish({
        destination: `/app/fetchstatus/${tid}`,
      });
    } else {
      console.warn("⚠ STOMP is not connected. Skipping status fetch.");
    }
  }

  const socket = new SockJS(`${API_BASE_URL}/chat`);
  stompClient = new Client({
    webSocketFactory: () => socket,
    reconnectDelay: 2000,
    debug: (msg) => console.log(`🔍 STOMP Debug: ${msg}`), // Debugging logs

    onConnect: async () => {
      console.log("✅ WebSocket connected!");
      try {
        await axios.post(`${API_BASE_URL}/chatsession/start`, null, {
          params: { ticketId, userId },
        });
        console.log("✅ Chat session ensured.");

        // ✅ Ensure STOMP is connected before publishing
        if (stompClient && stompClient.connected) {
          console.log("📡 Publishing user connect...");
          stompClient.publish({
            destination: `/app/userconnect/${ticketId}`,
          });
        } else {
          console.warn("⚠ STOMP is not connected. Skipping publish.");
        }
      } catch (error) {
        console.error("❌ Error ensuring chat session:", error);
      }

      // ✅ Subscribe only if connected
      if (stompClient && stompClient.connected) {
        console.log("📡 Subscribing to messages...");
        stompClient.subscribe(`/supportchat/${ticketId}`, (message) => {
          const check = JSON.parse(message.body);
          console.log(check);
          if (check?.senderId !== userId && message.body) {
            onMessageReceived(check);
          }
        });

        if (stompClient && stompClient.connected) {
          // ✅ Only fetch status if connected
          fetchLastKnownStatus(ticketId);
        }

        stompClient.subscribe(`/supportchat/${ticketId}/status`, (message) => {
          const status = JSON.parse(message.body);
          console.log("📢 Status update:", status);
          status.employeeConnected
            ? onEmployeeConnected()
            : onEmployeeDisconnected();
        });
      } else {
        console.warn("⚠ STOMP is not connected. Skipping subscriptions.");
      }
    },

    onDisconnect: () => {
      console.warn("🔌 WebSocket disconnected.");
    },

    onStompError: (error) => console.error("🚨 STOMP error:", error),
  });

  stompClient.activate();
};

export const sendMessage = (ticketId, senderId, text) => {
  if (stompClient && stompClient.connected) {
    const message = { senderId, ticketId, content: text };

    // Send via WebSocket
    stompClient.publish({
      destination: `/app/sendmessage/${ticketId}`, // FIXED MISSING '/app'
      body: JSON.stringify(message),
    });
  }
};

export const disconnectWebSocket = (ticketId) => {
  if (stompClient && stompClient.connected) {
    console.log(`🔍 STOMP Disconnect: `);
    // Notify backend that the user is disconnected
    stompClient.publish({
      destination: `/app/userdisconnect/${ticketId}`,
    });
    stompClient.deactivate();
  }
};
