import { ImageResponse } from "next/og";
import { doctor } from "@/lib/site-data";

export const runtime = "edge";
export const alt = "Dra. Natália Mondini — Endocrinologia em Boituva";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #35213F 0%, #5A356D 55%, #79558D 100%)",
          color: "#FFFFFF",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, textTransform: "uppercase", opacity: 0.7 }}>
          Endocrinologia · Boituva
        </div>
        <div style={{ display: "flex", fontSize: 64, marginTop: 24, maxWidth: 900, lineHeight: 1.15 }}>
          {doctor.fullNameDisplay}
        </div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 20, maxWidth: 800, opacity: 0.85 }}>
          Diferentes informações ajudam a compreender a sua saúde por inteiro.
        </div>
      </div>
    ),
    { ...size }
  );
}
