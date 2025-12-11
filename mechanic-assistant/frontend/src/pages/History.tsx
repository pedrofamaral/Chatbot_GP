import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaComment } from 'react-icons/fa';

interface Conversation {
  id: number;
  title: string;
  created_at: string;
}

const History: React.FC = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        const response = await axios.get(`${API_URL}/chat/history`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setConversations(response.data);
      } catch (error) {
        console.error('Failed to fetch history');
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Conversation History</h1>
      <div className="bg-white rounded shadow-sm overflow-hidden">
        {conversations.length === 0 ? (
          <div className="p-6 text-gray-500">No past conversations found.</div>
        ) : (
          <div className="divide-y">
            {conversations.map((conv) => (
              <Link
                to={`/chat/${conv.id}`}
                key={conv.id}
                className="block p-4 hover:bg-gray-50 transition flex items-center gap-4"
              >
                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                  <FaComment />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{conv.title}</h3>
                  <p className="text-sm text-gray-500">{new Date(conv.created_at).toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
