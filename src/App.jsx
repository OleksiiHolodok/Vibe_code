import React, { useState, useCallback } from "react";
import UserInputPanel from "./components/UserInputPanel.jsx";
import ChatDisplay from "./components/ChatDisplay.jsx";
import { INITIAL_USER_STATE } from "./utils/constants.js";
import { finalRewrite } from "./utils/wooLanguage.js";

/**
 * Main Woo-Woo Chat Application
 *
 * Features:
 * - Two users (A, B)
 * - Personas: Yoda or Trump (labels only — do NOT change speech)
 * - Woo-language rewriting rules:
 *   1. Every word → count vowels → repeat base syllable
 *   2. Short words (<6 letters) use "woo"; long words use "waa"
 *   3. If zero vowels → one syllable
 *   4. Add random caveman grunt at end of message
 * - Profanity masking
 * - Refresh button clears chat
 */
export default function WooWooChat() {
  const [messages, setMessages] = useState([]);
  const [userState, setUserState] = useState(INITIAL_USER_STATE);

  /**
   * Handle persona selection change
   */
  const handlePersonaChange = useCallback((userId, persona) => {
    setUserState((prev) => ({
      ...prev,
      [userId]: { ...prev[userId], persona },
    }));
  }, []);

  /**
   * Handle message input change
   */
  const handleInputChange = useCallback((userId, input) => {
    setUserState((prev) => ({
      ...prev,
      [userId]: { ...prev[userId], input },
    }));
  }, []);

  /**
   * Handle message send
   */
  const handleSendMessage = useCallback(
    (userId) => {
      const input = userState[userId].input.trim();
      if (!input) return;

      const persona = userState[userId].persona;
      const rewritten = finalRewrite(input);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          user: userId,
          persona,
          original: input,
          rewritten,
          time: new Date().toLocaleTimeString(),
        },
      ]);

      setUserState((prev) => ({
        ...prev,
        [userId]: { ...prev[userId], input: "" },
      }));
    },
    [userState]
  );

  /**
   * Clear all messages
   */
  const handleClearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Woo-Woo Chat – Final MVP</h1>
      <div className="grid grid-cols-3 gap-4">
        <UserInputPanel
          userId="A"
          userState={userState}
          onPersonaChange={handlePersonaChange}
          onInputChange={handleInputChange}
          onSend={handleSendMessage}
        />
        <UserInputPanel
          userId="B"
          userState={userState}
          onPersonaChange={handlePersonaChange}
          onInputChange={handleInputChange}
          onSend={handleSendMessage}
        />
        <ChatDisplay messages={messages} onClearMessages={handleClearMessages} />
      </div>
    </div>
  );
}
