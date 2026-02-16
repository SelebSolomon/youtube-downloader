import { useState } from 'react';
import axios from 'axios';

export default function App() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (!url) {
      setStatus('Please enter a YouTube URL');
      return;
    }

    try {
      setLoading(true);
      setStatus('Starting download...');

      const res = await axios.post('http://localhost:3000/download', {
        url,
      });

      setStatus(`✅ Download started (Job ID: ${res.data.jobId})`);
    } catch (err) {
      setStatus(err.response?.data?.message || '❌ Download failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center px-4">
      <div className="bg-gray-900 text-white w-full max-w-lg rounded-2xl shadow-2xl p-8 border border-gray-700">
        <h1 className="text-3xl font-bold text-center mb-2">
          YouTube Downloader
        </h1>
        <p className="text-gray-400 text-center mb-6">
          Paste a YouTube link to download videos
        </p>

        <input
          type="text"
          placeholder="https://youtube.com/watch?v=..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 placeholder-gray-500"
        />

        <button
          onClick={handleDownload}
          disabled={loading}
          className={`w-full mt-5 py-3 rounded-xl font-semibold transition-all ${
            loading
              ? 'bg-gray-600 cursor-not-allowed'
              : 'bg-red-600 hover:bg-red-700 active:scale-95'
          }`}
        >
          {loading ? 'Downloading...' : 'Download Video'}
        </button>

        {status && (
          <div className="mt-5 text-center text-sm text-gray-300">{status}</div>
        )}
      </div>
    </div>
  );
}
