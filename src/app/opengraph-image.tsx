import { ImageResponse } from "next/og";
import { business, fullAddress } from "@/lib/site";

export const alt = "ClingMax Dental: family, cosmetic & implant dentist in South Austin, TX";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f2f7fc", color: "#0c2238", fontFamily: "Georgia, serif", position: "relative" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 700 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: "#0c2238", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 26, height: 10, borderBottom: "5px solid #ff6f4f", borderRadius: "0 0 20px 20px" }} />
            </div>
            ClingMax Dental
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: -3 }}>Hold on to</div>
            <div style={{ fontSize: 96, lineHeight: 1.05, letterSpacing: -3, fontStyle: "italic", color: "#2a6a9c" }}>your smile.</div>
          </div>
          <div style={{ fontSize: 26, color: "#2a4359", fontFamily: "sans-serif" }}>{`${fullAddress()} · ${business.phoneDisplay}`}</div>
        </div>
        <div style={{ flex: 1, margin: 40, borderRadius: "40px 40px 200px 200px", background: "linear-gradient(165deg, #dff0fc, #cbe7fa 45%, #8bc8f0)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 18 }}>
          <div style={{ background: "#ff6f4f", color: "#0c2238", fontFamily: "sans-serif", fontWeight: 700, fontSize: 24, padding: "12px 24px", borderRadius: 999 }}>Accepting new patients</div>
          <div style={{ color: "#0c2238", fontFamily: "sans-serif", fontSize: 24 }}>Evenings · Saturdays · Same-day</div>
        </div>
      </div>
    ),
    size,
  );
}
