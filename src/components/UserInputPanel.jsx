import React from "react";
import { PERSONAS } from "../utils/constants.js";

/**
 * User input panel component for entering messages and selecting personas
 */
const UserInputPanel = ({
  userId,
  userState,
  onPersonaChange,
  onInputChange,
  onSend,
}) => (
  <div className="bg-white p-4 rounded-lg shadow">
    <h2 className="font-semibold mb-2">User {userId}</h2>
    <select
      className="border p-2 rounded w-full"
      value={userState[userId].persona}
      onChange={(e) => onPersonaChange(userId, e.target.value)}
    >
      {PERSONAS.map((persona) => (
        <option key={persona}>{persona}</option>
      ))}
    </select>
    <textarea
      className="border p-2 rounded w-full mt-3"
      rows={4}
      value={userState[userId].input}
      onChange={(e) => onInputChange(userId, e.target.value)}
      placeholder="Type message..."
    />
    <button
      onClick={() => onSend(userId)}
      className="mt-3 bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700"
    >
      Send
    </button>
  </div>
);

export default UserInputPanel;
