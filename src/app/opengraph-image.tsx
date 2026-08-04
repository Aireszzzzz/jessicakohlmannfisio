import { ImageResponse } from "next/og";
import { DOCTOR, CLINIC } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "#FFFFFF",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 60,
            top: "50%",
            transform: "translateY(-50%)",
            width: 340,
            height: 340,
            borderRadius: "50%",
            border: "2px solid #D9EDF7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 220,
              height: 220,
              borderRadius: "50%",
              border: "2px solid #398EB8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 110,
                height: 110,
                borderRadius: "50%",
                border: "3px solid #176B9C",
                background: "#EAF5FA",
              }}
            />
          </div>
        </div>

        <span style={{ fontSize: 22, color: "#176B9C", letterSpacing: 4, fontWeight: 600 }}>
          {DOCTOR.role.toUpperCase()} · {DOCTOR.specialtyHighlight.toUpperCase()}
        </span>
        <span
          style={{
            marginTop: 24,
            fontSize: 56,
            color: "#12304A",
            fontWeight: 700,
            maxWidth: 720,
            lineHeight: 1.15,
          }}
        >
          {DOCTOR.displayName}
        </span>
        <span style={{ marginTop: 20, fontSize: 26, color: "#26323A", maxWidth: 640 }}>
          {CLINIC.name} — Centro de Botucatu, SP
        </span>
      </div>
    ),
    size
  );
}
