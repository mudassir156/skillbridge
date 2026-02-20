// src/app/dashboard/messages/page.tsx
"use client";

import { Card } from "@/src/components/ui/Card";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";
import { useAuth } from "@/src/hooks/useAuth";
import { apiClient } from "@/src/lib/api/client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function MessagesPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedConversation, setSelectedConversation] = useState(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await apiClient.get("/messages/my_messages/");
        const data = Array.isArray(response.data) ? response.data : response.data.messages || [];
        setMessages(data);
      } catch (error) {
        console.error("Failed to fetch messages", error);
        setMessages([]);
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, []);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      // This would need proper implementation with conversation selection
      // For now, this is a placeholder
      setNewMessage("");
    } catch (error) {
      console.error("Failed to send message", error);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading messages...</div>;
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-900">Messages</h2>
        <p className="text-gray-600 mt-2">Communicate with project owners and applicants.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 h-96 overflow-y-auto">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Conversations</h3>
          {messages.length === 0 ? (
            <p className="text-gray-600 text-sm">No conversations yet</p>
          ) : (
            <div className="space-y-2">
              {/* Group messages by conversation */}
              {messages.map((msg: any, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 4 }}
                  onClick={() => setSelectedConversation(msg)}
                  className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                >
                  <p className="text-sm font-medium text-gray-900">
                    {msg.sender?.id === user?.id ? msg.recipient?.firstName : msg.sender?.firstName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{msg.content}</p>
                </motion.div>
              ))}
            </div>
          )}
        </Card>

        <Card className="lg:col-span-2 h-96 flex flex-col">
          {selectedConversation ? (
            <>
              <div className="pb-4 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900">
                  {(selectedConversation as any).sender?.id === user?.id
                    ? (selectedConversation as any).recipient?.firstName
                    : (selectedConversation as any).sender?.firstName}
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto py-4">
                {/* Messages would be rendered here */}
                <div className="text-center text-gray-500 py-8">
                  <p>Start a conversation</p>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />
                  <Button variant="primary" onClick={handleSendMessage}>
                    Send
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-gray-500">Select a conversation to start messaging</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
