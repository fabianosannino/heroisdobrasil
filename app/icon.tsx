import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#103a2c",
          color: "#e0a526",
          fontSize: 44,
          fontWeight: 800,
          fontFamily: "serif",
          borderRadius: 12,
        }}
      >
        H
      </div>
    ),
    size
  );
}
