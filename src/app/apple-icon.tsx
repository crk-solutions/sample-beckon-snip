import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Home-screen icon for iPhones. Delete and add src/app/apple-icon.png to use a real logo.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: site.colors.primary,
          color: site.colors.primaryText,
          fontSize: 110,
          fontWeight: 800,
        }}
      >
        {site.name.charAt(0).toUpperCase()}
      </div>
    ),
    size,
  );
}
