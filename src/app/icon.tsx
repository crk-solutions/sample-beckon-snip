import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Favicon: first letter of the business name on the brand colour.
// To use a real logo instead, delete this file and add src/app/icon.png.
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
          background: site.colors.primary,
          color: site.colors.primaryText,
          fontSize: 42,
          fontWeight: 800,
          borderRadius: 14,
        }}
      >
        {site.name.charAt(0).toUpperCase()}
      </div>
    ),
    size,
  );
}
