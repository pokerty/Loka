"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Camera, MapPin } from "lucide-react";

type ComposerProps = {
  initialType: "find" | "ask";
};

export default function Composer({ initialType }: ComposerProps) {
  const router = useRouter();
  const [type, setType] = useState<"find" | "ask">(initialType);
  const [text, setText] = useState("");
  const [place, setPlace] = useState("");
  const [cameraActive, setCameraActive] = useState(false);
  const [permissionError, setPermissionError] = useState("");
  const [captured, setCaptured] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    setPermissionError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraActive(true);
    } catch {
      setPermissionError("Camera access was denied. Allow camera permission and try again.");
    }
  };

  const capture = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    setCaptured(true);
    streamRef.current?.getTracks().forEach((track) => track.stop());
    setCameraActive(false);
  };

  const publish = () => {
    if (!text.trim() || !place.trim()) return;
    if (type === "find" && !captured) {
      setPermissionError("Capture a live photo before publishing.");
      return;
    }
    router.push("/");
  };

  return (
    <main className="page">
      <header className="page-header">
        <Link className="back" href="/" aria-label="Back"><ArrowLeft size={18} /></Link>
        <h1>Share an update</h1>
      </header>

      <div className="choice-grid">
        <button className={`choice ${type === "find" ? "selected" : ""}`} onClick={() => setType("find")}>
          <Camera size={22} />
          <h2>Share a find</h2>
          <p>Photo + caption</p>
        </button>
        <button className={`choice ${type === "ask" ? "selected" : ""}`} onClick={() => setType("ask")}>
          <MapPin size={22} />
          <h2>Ask nearby</h2>
          <p>Question + place</p>
        </button>
      </div>

      {type === "find" && (
        <div className="field">
          <label>Live photo</label>
          <div className="camera-box">
            {cameraActive ? (
              <video ref={videoRef} autoPlay playsInline muted />
            ) : captured ? (
              <div style={{ textAlign: "center", color: "#287a69", fontWeight: 800 }}>Photo captured</div>
            ) : (
              <button className="camera-action" onClick={startCamera}><Camera size={17} /> Open camera</button>
            )}
          </div>
          {cameraActive && <button className="camera-action" onClick={capture} style={{ marginTop: 8 }}>Capture photo</button>}
          {permissionError && <p style={{ color: "#9a3d31", fontSize: 13 }}>{permissionError}</p>}
        </div>
      )}

      <div className="field">
        <label>{type === "find" ? "What did you find?" : "What do you want to ask?"}</label>
        <textarea value={text} onChange={(event) => setText(event.target.value)} placeholder={type === "find" ? "Example: $2 kopi + toast, 10 min queue" : "Example: Is this place still open?"} />
      </div>

      <div className="field">
        <label>Place</label>
        <input value={place} onChange={(event) => setPlace(event.target.value)} placeholder="Search or add a place" />
      </div>

      <button className="publish" onClick={publish}>{type === "find" ? "Publish find" : "Ask nearby"}</button>
    </main>
  );
}
