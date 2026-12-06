import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Aptaflux: websites, business automation and custom apps";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const plusJakartaSansBold = await readFile(
  join(process.cwd(), "app/fonts-og/PlusJakartaSans-Bold.ttf"),
);
const plusJakartaSansMedium = await readFile(
  join(process.cwd(), "app/fonts-og/PlusJakartaSans-Medium.ttf"),
);

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://aptaflux.com",
);

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "flex-start",
          backgroundColor: "#013B46",
          color: "#F5F1E8",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "76px 88px",
          width: "100%",
        }}
      >
        <div
          style={{
            color: "#F5F1E8",
            fontFamily: "Plus Jakarta Sans",
            fontSize: 36,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          Aptaflux
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Plus Jakarta Sans",
            fontSize: 66,
            fontWeight: 700,
            letterSpacing: "-2px",
            lineHeight: 1.12,
          }}
        >
          <span>Websites, business</span>
          <span>automation and</span>
          <span>custom apps</span>
          <span
            style={{
              color: "#5ACFD9",
              fontFamily: "Plus Jakarta Sans",
              fontSize: 28,
              fontWeight: 500,
              letterSpacing: "0",
              lineHeight: 1.2,
              marginTop: 22,
            }}
          >
            For growing businesses
          </span>
        </div>
        <div
          style={{
            color: "#F5F1E8",
            fontFamily: "Plus Jakarta Sans",
            fontSize: 18,
            fontWeight: 500,
            lineHeight: 1,
          }}
        >
          {siteUrl.hostname}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Plus Jakarta Sans",
          data: plusJakartaSansBold,
          style: "normal",
          weight: 700,
        },
        {
          name: "Plus Jakarta Sans",
          data: plusJakartaSansMedium,
          style: "normal",
          weight: 500,
        },
      ],
    },
  );
}
