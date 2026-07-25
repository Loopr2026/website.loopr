import { ImageResponse } from "next/og";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#14161A",
          color: "#EDA627",
          fontSize: 256,
          fontWeight: 700,
        }}
      >
        Lp
      </div>
    ),
    { width: 512, height: 512 }
  );
}
