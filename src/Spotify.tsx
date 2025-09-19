import { useEffect, useState } from "react";

type Track = {
  name: string;
  artists: { name: string }[];
  album: { images: { url: string }[] };
};

export default function Spotify() {
  const [tracks, setTracks] = useState<Track[]>([]);

  useEffect(() => {
    const token = "PASTE_YOUR_TOKEN_HERE"; // temporary token

    async function fetchWebApi(endpoint: string, method: string, body?: object) {
      const res = await fetch(`https://api.spotify.com/${endpoint}`, {
        headers: { Authorization: `Bearer ${token}` },
        method,
        body: body ? JSON.stringify(body) : undefined,
      });
      return res.json();
    }

    async function getTopTracks() {
      const result = await fetchWebApi(
        "v1/me/top/tracks?time_range=short_term&limit=1",
        "GET"
      );
      setTracks(result.items || []);
    }

    getTopTracks();
  }, []);

  return (
    <div className="bg-white p-3 rounded-xl shadow w-60">
      <h3 className="text-sm font-bold mb-2">🎵 Spotify</h3>
      {tracks.length === 0 ? (
        <p className="text-xs text-gray-600">No track playing</p>
      ) : (
        <div className="flex items-center gap-2">
          <img
            src={tracks[0].album.images[0]?.url}
            alt={tracks[0].name}
            className="w-12 h-12 rounded-lg"
          />
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate">{tracks[0].name}</p>
            <p className="text-xs text-gray-600 truncate">
              {tracks[0].artists.map((a) => a.name).join(", ")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
