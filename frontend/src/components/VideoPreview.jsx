export default function VideoPreview({ videoInfo }) {
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (!videoInfo) return null;

  return (
    <div className="mb-8 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-3xl p-6 border border-gray-700/50 backdrop-blur-sm animate-slide-up">
      <div className="flex gap-6">
        {videoInfo.thumbnail && (
          <img
            src={videoInfo.thumbnail}
            alt="Video thumbnail"
            className="w-48 h-28 object-cover rounded-xl shadow-2xl"
          />
        )}
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-2 line-clamp-2">
            {videoInfo.title}
          </h3>
          <div className="flex gap-4 text-sm text-gray-400">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
              {videoInfo.channel}
            </span>
            {videoInfo.duration && (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"/>
                </svg>
                {formatDuration(videoInfo.duration)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}