"use client";

import React, { useState } from "react";
import Icon from "../Icon";

interface FlowMusicPlayerProps {
  onTriggerNotification?: (title: string, message: string, icon: string) => void;
  onLogEvent?: (event: string) => void;
}

export const FlowMusicPlayer: React.FC<FlowMusicPlayerProps> = ({ onTriggerNotification, onLogEvent }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(42);
  const [trackIdx, setTrackIdx] = useState<number>(0);
  const [showLyrics, setShowLyrics] = useState<boolean>(false);

  const playlist = [
    {
      title: "Neon Horizon",
      artist: "Cyber Echo",
      album: "Synthetica 2088",
      duration: "3:45",
      color: "from-pink-600 to-indigo-900",
      lyrics: "Riding through the neon rain, digital dreams remain...",
    },
    {
      title: "Midnight Drive",
      artist: "Atrina Soundscapes",
      album: "Spatial Odyssey",
      duration: "4:12",
      color: "from-purple-600 to-slate-900",
      lyrics: "Starlight glowing in the dark, lighting up the spark...",
    },
    {
      title: "Quantum Pulse",
      artist: "Frequency Wave",
      album: "Sub-Zero Beats",
      duration: "3:18",
      color: "from-cyan-600 to-blue-950",
      lyrics: "Frequencies collide in space, endless tempo and grace...",
    },
  ];

  const currentTrack = playlist[trackIdx];

  const togglePlay = () => {
    setIsPlaying((prev) => {
      const next = !prev;
      onLogEvent?.(next ? `Music Playing: "${currentTrack.title}"` : "Music Paused");
      if (next) {
        onTriggerNotification?.("Now Playing", `${currentTrack.title} - ${currentTrack.artist}`, "music_note");
      }
      return next;
    });
  };

  const nextTrack = () => {
    const nextIdx = (trackIdx + 1) % playlist.length;
    setTrackIdx(nextIdx);
    setProgress(0);
    onLogEvent?.(`Track Changed: "${playlist[nextIdx].title}"`);
    onTriggerNotification?.("Now Playing", `${playlist[nextIdx].title} - ${playlist[nextIdx].artist}`, "music_note");
  };

  const prevTrack = () => {
    const nextIdx = (trackIdx - 1 + playlist.length) % playlist.length;
    setTrackIdx(nextIdx);
    setProgress(0);
    onLogEvent?.(`Track Changed: "${playlist[nextIdx].title}"`);
  };

  return (
    <div className={`flex flex-col h-full bg-gradient-to-b ${currentTrack.color} text-white p-4 justify-between select-none transition-all duration-700`}>
      {/* Header */}
      <div className="flex items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <Icon name="graphic_eq" size={20} className="text-pink-400 animate-pulse" />
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-pink-200">Atrina Audio</h3>
            <p className="text-xs font-bold text-white">Spatial Sound</p>
          </div>
        </div>
        <button
          onClick={() => setShowLyrics((prev) => !prev)}
          className={`p-1.5 rounded-lg border text-xs font-medium transition-colors ${
            showLyrics ? "bg-white/20 border-white/40 text-white" : "bg-black/30 border-white/10 text-white/70"
          }`}
        >
          Lyrics
        </button>
      </div>

      {/* Album Art & Visualizer / Lyrics */}
      <div className="flex-1 my-3 flex flex-col items-center justify-center">
        {!showLyrics ? (
          <div className="flex flex-col items-center">
            {/* Spinning Album Cover */}
            <div className={`relative w-36 h-36 rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-slate-900 flex items-center justify-center ${isPlaying ? "animate-pulse-glow" : ""}`}>
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/40 to-indigo-500/40" />
              <Icon name="album" size={80} className={`text-white/80 transition-transform duration-1000 ${isPlaying ? "rotate-180" : ""}`} fill />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-slate-950 border border-white/30 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-pink-500" />
                </div>
              </div>
            </div>

            {/* Audio Waveform Equalizer */}
            {isPlaying && (
              <div className="flex items-center gap-1.5 mt-4 h-6">
                <div className="w-1 bg-pink-400 rounded-full animate-waveform-1" />
                <div className="w-1 bg-purple-400 rounded-full animate-waveform-3" />
                <div className="w-1 bg-indigo-400 rounded-full animate-waveform-2" />
                <div className="w-1 bg-cyan-400 rounded-full animate-waveform-5" />
                <div className="w-1 bg-pink-400 rounded-full animate-waveform-4" />
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md text-center max-w-full space-y-2 my-auto">
            <p className="text-xs uppercase font-bold text-pink-300 tracking-wider">Live Lyrics</p>
            <p className="text-sm font-medium text-white italic leading-relaxed">
              "{currentTrack.lyrics}"
            </p>
            <p className="text-[11px] text-white/60">Synced with Atrina Audio Neural Engine</p>
          </div>
        )}
      </div>

      {/* Track Info & Scrubber */}
      <div className="space-y-3">
        <div>
          <h4 className="text-base font-bold text-white truncate">{currentTrack.title}</h4>
          <p className="text-xs text-white/70 font-medium">{currentTrack.artist} • {currentTrack.album}</p>
        </div>

        {/* Scrubber Bar */}
        <div className="space-y-1">
          <div
            className="w-full h-1.5 rounded-full bg-white/20 cursor-pointer overflow-hidden relative"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
              setProgress(pct);
            }}
          >
            <div className="h-full bg-gradient-to-r from-pink-400 to-indigo-400 rounded-full" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex justify-between text-[10px] text-white/60 font-mono">
            <span>1:34</span>
            <span>{currentTrack.duration}</span>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-between px-2 pt-1">
          <button onClick={prevTrack} className="p-2 rounded-full hover:bg-white/10 text-white/80 transition-colors">
            <Icon name="skip_previous" size={24} fill />
          </button>
          <button
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-white text-slate-950 flex items-center justify-center font-bold shadow-xl hover:scale-105 active:scale-95 transition-transform"
          >
            <Icon name={isPlaying ? "pause" : "play_arrow"} size={28} fill className="text-slate-950" />
          </button>
          <button onClick={nextTrack} className="p-2 rounded-full hover:bg-white/10 text-white/80 transition-colors">
            <Icon name="skip_next" size={24} fill />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FlowMusicPlayer;
