"use client";

import React, { useState, useRef, useEffect } from "react";

const stationsData = [
  {
    id: "radio-1",
    name: "Qatar FM 93.5",
    freq: "93.5 MHz FM",
    desc: "The heartbeat of Doha—broadcasting modern and classical Arabic hits, local news updates, and discussions.",
    mockStreamUrl: "https://actions.oasisaudiovisual.com/qatarfm", // dummy stream or mock
  },
  {
    id: "radio-2",
    name: "QBS Radio 97.5",
    freq: "97.5 MHz FM",
    desc: "Qatar's premier English radio service. Providing international hits, talk shows, cultural segments, and news summaries.",
    mockStreamUrl: "https://actions.oasisaudiovisual.com/qbs",
  },
  {
    id: "radio-3",
    name: "Sout Al Khaleej",
    freq: "99.0 MHz FM",
    desc: "Broadcasting classical Gulf melodies, traditional folk music, and literary poetry to listeners across the region.",
    mockStreamUrl: "https://actions.oasisaudiovisual.com/soutalkhaleej",
  }
];

export default function RadioStations() {
  const [activeStation, setActiveStation] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(70);

  const togglePlay = (station) => {
    if (activeStation?.id === station.id) {
      setIsPlaying(!isPlaying);
    } else {
      setActiveStation(station);
      setIsPlaying(true);
    }
  };

  return (
    <section id="radio-stations" className="section-wrapper">
      <div className="fabula-section-header">
        <h3 className="fabula-section-title">Live Radio Stations</h3>
        <p className="fabula-section-subtitle">Tune in to the heartbeat of Doha with live audio streams and talk shows</p>
      </div>

      <div style={styles.grid}>
        {/* Left column: Stations List */}
        <div style={styles.stationsList}>
          {stationsData.map((station, idx) => {
            const isActive = activeStation?.id === station.id;
            const currentlyPlaying = isActive && isPlaying;
            
            return (
              <div 
                key={station.id}
                style={{
                  ...styles.stationCard,
                  ...(isActive ? styles.activeCard : {}),
                  ...(idx === stationsData.length - 1 ? { borderBottom: "none" } : {})
                }}
              >
                <div style={styles.cardHeader}>
                  <div style={styles.infoWrapper}>
                    <h4 style={styles.stationName}>{station.name}</h4>
                    <span style={styles.freqBadge}>{station.freq}</span>
                  </div>
                  
                  {/* Play Button */}
                  <button 
                    onClick={() => togglePlay(station)} 
                    style={{
                      ...styles.playBtn,
                      ...(currentlyPlaying ? styles.pauseBtn : {})
                    }}
                    id={`play-btn-${station.id}`}
                    aria-label={currentlyPlaying ? "Pause stream" : "Play stream"}
                  >
                    {currentlyPlaying ? (
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path>
                      </svg>
                    ) : (
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" style={{ marginLeft: "1px" }}>
                        <path d="M8 5v14l11-7z"></path>
                      </svg>
                    )}
                  </button>
                </div>
                
                <p style={styles.desc}>{station.desc}</p>
                
                {/* Audio Waves (shows only when this station is playing) */}
                {currentlyPlaying && (
                  <div style={styles.equalizer}>
                    <div style={{ ...styles.bar, animationDelay: "0.1s" }}></div>
                    <div style={{ ...styles.bar, animationDelay: "0.4s" }}></div>
                    <div style={{ ...styles.bar, animationDelay: "0.2s" }}></div>
                    <div style={{ ...styles.bar, animationDelay: "0.6s" }}></div>
                    <div style={{ ...styles.bar, animationDelay: "0.3s" }}></div>
                    <div style={{ ...styles.bar, animationDelay: "0.5s" }}></div>
                    <div style={{ ...styles.bar, animationDelay: "0.15s" }}></div>
                    <div style={{ ...styles.bar, animationDelay: "0.7s" }}></div>
                    <div style={{ ...styles.bar, animationDelay: "0.25s" }}></div>
                    <div style={{ ...styles.bar, animationDelay: "0.45s" }}></div>
                    <div style={{ ...styles.bar, animationDelay: "0.35s" }}></div>
                    <div style={{ ...styles.bar, animationDelay: "0.55s" }}></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right column: Interactive Player Status */}
        <div style={styles.playerPanel}>
          <div style={styles.micBgWrapper}>
            <img 
              src="/radio-studio.png" 
              alt="Radio Studio Microphone" 
              style={styles.micImage}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/news-placeholder.png";
              }}
            />
            <div style={styles.overlayText}>
              <span style={styles.onAir}>
                <span className="live-pulse-dot" style={{ backgroundColor: "#ffffff", marginRight: "6px" }}></span>
                ON AIR
              </span>
            </div>
          </div>

          <div style={styles.playerBody}>
            {activeStation ? (
              <div style={styles.activePlayerInfo}>
                <span style={styles.nowPlayingLabel}>NOW STREAMING</span>
                <h4 style={styles.activeName}>{activeStation.name}</h4>
                <p style={styles.activeFreq}>{activeStation.freq}</p>
                
                {/* Simple control board layout */}
                <div style={styles.controlRow}>
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)} 
                    style={styles.bigControlBtn}
                    id="player-panel-play-toggle"
                  >
                    {isPlaying ? (
                      <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path>
                      </svg>
                    ) : (
                      <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24" style={{ marginLeft: "3px" }}>
                        <path d="M8 5v14l11-7z"></path>
                      </svg>
                    )}
                  </button>
 
                  {/* Volume Slider */}
                  <div style={styles.volumeWrapper}>
                    <svg width="18" height="18" fill="none" stroke="var(--text-secondary)" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M12 18.75V5.25L7.75 9.5H4.5v5h3.25L12 18.75z"></path>
                    </svg>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      style={styles.slider}
                      id="player-volume-slider"
                    />
                    <span style={styles.volumeText}>{volume}%</span>
                  </div>
                </div>
              </div>
            ) : (
              <div style={styles.idlePlayer}>
                <svg width="40" height="40" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"></path>
                </svg>
                <p style={styles.idleText}>Select a radio station to start live streaming.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "1.3fr 1fr",
    gap: "1.5rem",
  },
  stationsList: {
    display: "flex",
    flexDirection: "column",
    gap: "0",
    border: "1px solid var(--border-color)",
    borderRadius: "16px",
    overflow: "hidden",
    backgroundColor: "var(--bg-card)",
    boxShadow: "var(--shadow-premium)",
  },
  stationCard: {
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.6rem",
    position: "relative",
    borderBottom: "1px solid var(--border-color)",
    backgroundColor: "var(--bg-card)",
    transition: "var(--transition-smooth)",
  },
  activeCard: {
    background: "var(--bg-card-hover)",
    borderLeft: "4px solid var(--brand-primary)",
    paddingLeft: "calc(1.5rem - 4px)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  infoWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    flexWrap: "wrap",
  },
  stationName: {
    fontFamily: "var(--font-display)",
    fontSize: "1.15rem",
    fontWeight: "600",
    color: "var(--text-primary)",
  },
  freqBadge: {
    fontSize: "0.65rem",
    fontWeight: "600",
    color: "var(--brand-primary)",
    border: "1px solid var(--border-color)",
    padding: "0.15rem 0.45rem",
    borderRadius: "6px",
    fontFamily: "var(--font-display)",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  playBtn: {
    width: "32px",
    height: "32px",
    borderRadius: "6px",
    backgroundColor: "transparent",
    border: "1px solid var(--border-color)",
    color: "var(--text-primary)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "var(--transition-fast)",
  },
  pauseBtn: {
    backgroundColor: "var(--text-primary)",
    color: "var(--bg-color)",
    borderColor: "var(--text-primary)",
  },
  desc: {
    fontSize: "0.85rem",
    color: "var(--text-secondary)",
    lineHeight: "1.5",
    paddingRight: "4rem", /* leave space for the equalizer */
    fontFamily: "var(--font-sans)",
  },
  equalizer: {
    position: "absolute",
    bottom: "1.5rem",
    right: "1.5rem",
    display: "flex",
    alignItems: "flex-end",
    gap: "3px",
    height: "26px",
  },
  bar: {
    width: "3px",
    height: "100%",
    background: "var(--brand-primary)",
    animation: "equalizer-bounce 0.8s ease-in-out infinite alternate",
    transformOrigin: "bottom",
  },
  playerPanel: {
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    border: "1px solid var(--border-color)",
    borderRadius: "16px",
    backgroundColor: "var(--bg-card)",
    boxShadow: "var(--shadow-premium)",
  },
  micBgWrapper: {
    position: "relative",
    width: "100%",
    height: "160px",
    overflow: "hidden",
    borderBottom: "1px solid var(--border-color)",
  },
  micImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  overlayText: {
    position: "absolute",
    top: "1rem",
    left: "1rem",
  },
  onAir: {
    backgroundColor: "var(--brand-primary)",
    color: "#ffffff",
    fontSize: "0.62rem",
    fontWeight: "600",
    padding: "0.2rem 0.5rem",
    borderRadius: "6px",
    letterSpacing: "0.08em",
    fontFamily: "var(--font-display)",
  },
  playerBody: {
    padding: "1.5rem",
    flexGrow: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  activePlayerInfo: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: "0.5rem",
  },
  nowPlayingLabel: {
    fontSize: "0.68rem",
    fontWeight: "600",
    color: "var(--text-muted)",
    letterSpacing: "0.12em",
    fontFamily: "var(--font-display)",
  },
  activeName: {
    fontSize: "1.3rem",
    fontWeight: "600",
    color: "var(--text-primary)",
    fontFamily: "var(--font-serif)",
  },
  activeFreq: {
    fontSize: "0.8rem",
    color: "var(--brand-primary)",
    fontWeight: "500",
    fontFamily: "var(--font-display)",
  },
  controlRow: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1.25rem",
    marginTop: "1.25rem",
    paddingTop: "1rem",
    borderTop: "1px solid var(--border-color)",
  },
  bigControlBtn: {
    width: "48px",
    height: "48px",
    borderRadius: "6px",
    backgroundColor: "var(--text-primary)",
    border: "none",
    color: "var(--bg-color)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "var(--transition-fast)",
  },
  volumeWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    width: "85%",
    justifyContent: "center",
  },
  slider: {
    flexGrow: 1,
    height: "4px",
    backgroundColor: "var(--border-color)",
    outline: "none",
    cursor: "pointer",
    accentColor: "var(--text-primary)",
  },
  volumeText: {
    fontSize: "0.75rem",
    color: "var(--text-secondary)",
    minWidth: "30px",
    textAlign: "right",
    fontWeight: "600",
    fontFamily: "var(--font-sans)",
  },
  idlePlayer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: "0.75rem",
    color: "var(--text-muted)",
  },
  idleText: {
    fontSize: "0.85rem",
    lineHeight: "1.5",
    fontFamily: "var(--font-sans)",
  }
};
