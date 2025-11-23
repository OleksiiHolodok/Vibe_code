import React from "react";
import { maskProfanity } from "../utils/wooLanguage.js";

/**
 * Individual message item component displaying original and woo-converted text
 */
const MessageItem = ({ message }) => (
  <div
    className={`p-3 rounded-lg whitespace-pre-line break-words ${
      message.user === "A" ? "bg-amber-50" : "bg-sky-50"
    }`}
  >
    <div className="text-xs text-gray-600 mb-1">
      User {message.user} → {message.persona} @ {message.time}
    </div>
    <div className="font-medium text-gray-800">{message.rewritten}</div>
    <div className="text-[10px] text-gray-400 mt-1">
      (original: {maskProfanity(message.original)})
    </div>
  </div>
);

export default MessageItem;
