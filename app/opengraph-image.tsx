import { ImageResponse } from "next/og";

// Social-sharing card, drawn from text so it never shows a device that
// has not been built yet.
export const alt =
  "Tusonge: a clip-on powered front wheel for manual wheelchairs, in development in Nairobi";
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
          justifyContent: "space-between",
          padding: "72px",
          background: "#171717",
          color: "#ededed",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>
            Tusonge
          </div>
          <div style={{ fontSize: 40, marginTop: 8, color: "#b5b5b5" }}>
            {"Let's Move Forward"}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 46, lineHeight: 1.25 }}>
            A clip-on powered front wheel for manual wheelchairs, designed in
            Nairobi.
          </div>
          <div style={{ fontSize: 30, marginTop: 24, color: "#b5b5b5" }}>
            In development · Building in public · 2027
          </div>
        </div>
      </div>
    ),
    size,
  );
}
