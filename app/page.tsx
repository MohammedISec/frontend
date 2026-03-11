"use client";
import { useEffect, useState } from "react";
import setupLocatorUI from "@locator/runtime";

if (process.env.NODE_ENV === "development") {
  setupLocatorUI();
}

interface Message {
  id: number;
  text: string;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState<string>("");
  const [editMessageId, setEditMessageId] = useState<number | null>(null);
  const [editMessageText, setEditMessageText] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const API_URL = "http://localhost:8000/api/messages/";

  const fetchMessages = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleAdd = () => {
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newMessage }),
    })
      .then((res) => res.json())
      .then(() => {
        setNewMessage("");
        fetchMessages();
      });
  };

  const handleDelete = (id: number) => {
    fetch(`${API_URL}${id}/`, { method: "DELETE" }).then(() => fetchMessages());
  };

  const startEdit = (id: number, text: string) => {
    setEditMessageId(id);
    setEditMessageText(text);
  };

  const handleUpdate = () => {
    fetch(`${API_URL}${editMessageId}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: editMessageText }),
    }).then(() => {
      setEditMessageId(null);
      setEditMessageText("");
      fetchMessages();
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow p-8 border border-gray-200">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Messages</h1>

          <div className="flex justify-between items-center mb-6">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 bg-white text-gray-700 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAdd}
              className="ml-4 px-5 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition"
            >
              ADD
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left bg-white rounded-lg overflow-hidden">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-gray-600">#</th>
                  <th className="px-4 py-2 text-gray-600">Message</th>
                  <th className="px-4 py-2 text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages
                  .filter((m) =>
                    m.text.toLowerCase().includes(searchTerm.toLowerCase()),
                  )
                  .map((msg, index) => (
                    <tr
                      key={msg.id}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className="px-4 py-2 text-gray-800">{index + 1}</td>
                      <td className="px-4 py-2 text-gray-800">{msg.text}</td>
                      <td className="px-4 py-2">
                        {editMessageId === msg.id ? (
                          <div className="flex gap-2">
                            <input
                              value={editMessageText}
                              onChange={(e) =>
                                setEditMessageText(e.target.value)
                              }
                              className="flex-1 px-3 py-2 bg-white text-gray-800 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                              onClick={handleUpdate}
                              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded transition"
                            >
                              Save
                            </button>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <button
                              onClick={() => startEdit(msg.id, msg.text)}
                              className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white text-sm rounded transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(msg.id)}
                              className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded transition"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
