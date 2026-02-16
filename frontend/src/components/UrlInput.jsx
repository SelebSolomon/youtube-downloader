export default function UrlInput({ url, setUrl }) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold mb-3 text-gray-300">
        YouTube URL
      </label>
      <input
        type="text"
        placeholder="https://youtube.com/watch?v=..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="w-full px-5 py-4 rounded-2xl bg-gray-800/80 border-2 border-gray-700 focus:border-red-500 focus:ring-4 focus:ring-red-500/20 transition-all duration-300 text-white placeholder-gray-500 font-mono text-sm"
      />
    </div>
  );
}
