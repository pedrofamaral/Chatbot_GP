import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Admin: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [documents, setDocuments] = useState<string[]>([]);

  const fetchDocuments = async () => {
    try {
      const token = localStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const response = await axios.get(`${API_URL}/documents/list`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDocuments(response.data.documents);
    } catch (error) {
      console.error("Failed to fetch documents");
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = localStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      await axios.post(`${API_URL}/documents/upload`, formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      setMessage('Upload successful!');
      setFile(null);
      fetchDocuments();
    } catch (error) {
      setMessage('Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Document Management</h1>

      <div className="bg-white p-6 rounded shadow-sm mb-8">
        <h2 className="text-xl font-semibold mb-4">Upload New Manual/Guide</h2>
        <div className="flex gap-4 items-center">
          <input
            type="file"
            accept=".pdf,.txt"
            onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
            className="border p-2 rounded flex-1"
          />
          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition disabled:bg-gray-400"
          >
            {uploading ? 'Uploading...' : 'Upload'}
          </button>
        </div>
        {message && <p className="mt-2 text-sm text-gray-600">{message}</p>}
      </div>

      <div className="bg-white p-6 rounded shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Ingested Documents</h2>
        {documents.length === 0 ? (
          <p className="text-gray-500">No documents found.</p>
        ) : (
          <ul className="divide-y">
            {documents.map((doc, idx) => (
              <li key={idx} className="py-3 flex justify-between items-center">
                <span>{doc}</span>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Ingested</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Admin;
