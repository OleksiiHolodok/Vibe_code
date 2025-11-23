import React from "react";
import MessageItem from "./MessageItem.jsx";

/**
 * Chat display component showing all messages with refresh button
 */
const ChatDisplay = ({ messages, onClearMessages }) => (
  <div className="bg-white p-4 rounded-lg shadow flex flex-col">
    <div className="flex justify-between items-center mb-2">
      <h2 className="font-semibold">Chat</h2>
      <button
        onClick={onClearMessages}
        className="border px-2 py-1 rounded bg-red-200 hover:bg-red-300"
      >
        Refresh
      </button>
    </div>
    <div className="overflow-auto h-96 space-y-3 pr-2">
      {messages.map((m) => (
        <MessageItem key={m.id} message={m} />
      ))}
    </div>
  </div>
);

export default ChatDisplay;
