import { useState, useEffect } from "react";
import UrlInput from "./UrlInput";
import VideoPreview from "./VideoPreview";
import QualitySelector from "./QualitySelector";
import DownloadButton from "./DownloadButton";

export default function DownloaderPage() {
  const [url, setUrl] = useState("");
  const [quality, setQuality] = useState("auto"); // Changed from "480p" to "auto"
  const [qualities, setQualities] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [videoInfo, setVideoInfo] = useState(null);

  // Fetch available qualities on mount
  useEffect(() => {
    fetch("http://localhost:3000/download/qualities")
      .then((res) => res.json())
      .then((data) => setQualities(data))
      .catch((err) => console.error("Failed to fetch qualities:", err));
  }, []);

  // Fetch video info when URL changes
  useEffect(() => {
    const isValidUrl =
      url && (url.includes("youtube.com") || url.includes("youtu.be"));

    if (!isValidUrl) {
      if (videoInfo !== null) {
        setVideoInfo(null);
      }
      return;
    }

    const fetchVideoInfo = async () => {
      try {
        const response = await fetch("http://localhost:3000/download/info", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url }),
        });
        const data = await response.json();
        if (data.success) {
          setVideoInfo(data.data);
        }
      } catch (err) {
        console.error("Failed to fetch video info:", err);
      }
    };
    
    const timer = setTimeout(() => {
      fetchVideoInfo();
    }, 1000);

    return () => clearTimeout(timer);
  }, [url]);

  const handleDownload = () => {
    if (!url) {
      setError("Please enter a YouTube URL");
      return;
    }

    setError("");
    setLoading(true);

    const form = document.createElement("form");
    form.method = "POST";
    form.action = "http://localhost:3000/download/stream";

    const urlInput = document.createElement("input");
    urlInput.type = "hidden";
    urlInput.name = "url";
    urlInput.value = url;

    const qualityInput = document.createElement("input");
    qualityInput.type = "hidden";
    qualityInput.name = "quality";
    qualityInput.value = quality;

    form.appendChild(urlInput);
    form.appendChild(qualityInput);
    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);

    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-block mb-6">
          <div className="text-7xl font-black bg-gradient-to-br from-red-400 via-pink-500 to-purple-600 bg-clip-text text-transparent animate-pulse-slow">
            YT
          </div>
        </div>
        <h1 className="text-5xl font-black mb-4 tracking-tight">
          YouTube Downloader
        </h1>
        <p className="text-gray-400 text-lg font-light">
          Download videos in any quality, lightning fast
        </p>
      </div>

      {/* Video Info Preview */}
      <VideoPreview videoInfo={videoInfo} />

      {/* Main Card */}
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl shadow-2xl p-8 border-2 border-gray-800">
        <UrlInput url={url} setUrl={setUrl} />
        <QualitySelector
          qualities={qualities}
          quality={quality}
          setQuality={setQuality}
        />
        <DownloadButton loading={loading} onDownload={handleDownload} />

        {error && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-center animate-shake">
            {error}
          </div>
        )}

        {/* Info Note */}
        <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-300 text-sm">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 mt-0.5 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              />
            </svg>
            <div>
              <strong className="block mb-1">Download Tips:</strong>
              <ul className="space-y-1 text-xs">
                <li>
                  • <strong>Best Available (Auto)</strong> - Recommended for
                  most users
                </li>
                <li>• Higher quality = larger file size</li>
                <li>• Audio-only is perfect for music/podcasts</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
