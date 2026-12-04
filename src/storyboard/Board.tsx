// Storyboard board: one page per scene with 16:9 and 9:16 key frames, timing and science checks.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { COLOURS } from "../science/constants";
import { fontFamily } from "../fonts";
import { KEYFRAMES, SCENES } from "./frames";

const mmss = (t: number) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, "0")}`;

export const Board: React.FC<{ scene: number }> = ({ scene }) => {
  const sc = SCENES.find((s) => s.id === scene)!;
  const kfs = KEYFRAMES.filter((k) => k.scene === scene);
  const n = kfs.length;
  const colW = (1920 - 80 - (n - 1) * 20) / n;
  const tallH = Math.min(600, colW * 1.05);
  const tallW = (tallH * 9) / 16;
  return (
    <AbsoluteFill style={{ background: COLOURS.background, fontFamily, color: COLOURS.label }}>
      <div style={{ position: "absolute", left: 40, top: 24, fontSize: 38, fontWeight: 700 }}>
        Babak {sc.id}: {sc.bm} <span style={{ color: COLOURS.muted, fontWeight: 500, fontSize: 28 }}>({sc.en})</span>
      </div>
      <div style={{ position: "absolute", right: 40, top: 34, fontSize: 24, color: COLOURS.transferred }}>
        {sc.seconds} s · {mmss(sc.start)}–{mmss(sc.start + sc.seconds)} · Papan cerita v1 (Storyboard v1)
      </div>
      <div style={{ position: "absolute", left: 40, top: 100, display: "flex", gap: 20 }}>
        {kfs.map((k) => (
          <div key={k.id} style={{ width: colW }}>
            <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 6 }}>
              {k.id} <span style={{ color: COLOURS.muted, fontWeight: 500 }}>· {k.id === "END" ? "3 s" : `${k.t[0].toFixed(1)}–${k.t[1].toFixed(1)} s`}{k.lines.length ? ` · baris ${k.lines.join(", ")}` : ""}</span>
            </div>
            <Img src={staticFile(`storyboard/kf/16x9/${k.id}.jpg`)} style={{ width: colW, height: (colW * 9) / 16, borderRadius: 10, border: "1px solid #24345f" }} />
            <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
              <Img src={staticFile(`storyboard/kf/9x16/${k.id}.jpg`)} style={{ width: tallW, height: tallH, borderRadius: 8, border: "1px solid #24345f", flexShrink: 0 }} />
              <div style={{ fontSize: n >= 5 ? 17 : n === 3 ? 22 : 19, lineHeight: 1.35 }}>
                <div><b>Visual:</b> {k.shot}</div>
                <div style={{ marginTop: 6, color: COLOURS.electron }}><b>Kamera:</b> {k.camera}</div>
                <div style={{ marginTop: 6, color: "#9ff0c4" }}><b>Sains:</b> {k.check}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 40, bottom: 22, fontSize: 18, color: COLOURS.muted }}>
        Atas: 16:9 (YouTube / kelas) · Bawah kiri: 9:16 (TikTok / Reels / Shorts) · Kawasan berjalur = zon UI aplikasi · Sari kata BM (atas) + EN (bawah) dalam kotak gelap
      </div>
    </AbsoluteFill>
  );
};
