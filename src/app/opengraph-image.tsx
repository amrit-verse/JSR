import { ImageResponse } from "next/og";

export const alt =
  "Jai Shree Ram Bike Point — Verified Second-Hand Bikes in Muzaffarpur";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "linear-gradient(135deg, #121212 0%, #1c1917 55%, #431407 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand Pill */}
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "#f97316",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "34px",
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            J
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "26px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              Jai Shree Ram Bike Point
            </span>
            <span
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#fb923c",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              No-04, Imamganj Naka, Sipahpur · Muzaffarpur
            </span>
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "60px",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            Verified Second-Hand Bikes &amp; Scooters Ready for RC Transfer
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#d6d3d1",
              lineHeight: 1.4,
              display: "flex",
            }}
          >
            Mechanic-inspected motorcycles · Transparent pricing · Instant WhatsApp enquiry
          </div>
        </div>

        {/* Footer Badges */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#e7e5e4",
          }}
        >
          <div style={{ display: "flex", gap: "28px" }}>
            <span>Verified RC &amp; Papers</span>
            <span>·</span>
            <span>Test Ride Available</span>
            <span>·</span>
            <span>Mon–Sat: 9 AM – 7 PM</span>
          </div>
          <span style={{ color: "#fb923c", fontWeight: 700 }}>
            +91 79799 96299 · +91 62037 77760
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
