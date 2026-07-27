import { ImageResponse } from "next/og";

export const alt = "数程｜企业业务流程、管理工具与系统定制";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#f5f7fa", padding: "72px" }}>
      <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "10px solid #2f6bff", borderBottom: "2px solid #d5dee7" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 190, height: 190, display: "flex", background: "#12304a", padding: "28px" }}>
            <div style={{ width: "100%", height: "100%", display: "flex", borderTop: "18px solid #ffffff", borderRight: "18px solid #ffffff", borderBottom: "18px solid #2f6bff", borderLeft: "18px solid #ffffff" }} />
          </div>
          <div style={{ width: 360, height: 190, display: "flex", flexDirection: "column", justifyContent: "space-between", marginLeft: 42 }}>
            <div style={{ width: "100%", height: 32, display: "flex", background: "#12304a" }} />
            <div style={{ width: "82%", height: 32, display: "flex", background: "#2f6bff" }} />
            <div style={{ width: "62%", height: 32, display: "flex", background: "#2a7f82" }} />
          </div>
        </div>
        <div style={{ width: 220, height: 220, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ width: "100%", height: 54, display: "flex", background: "#dfe7ee" }} />
          <div style={{ width: "100%", height: 54, display: "flex", background: "#b9c8d3" }} />
          <div style={{ width: "100%", height: 54, display: "flex", background: "#2f6bff" }} />
        </div>
      </div>
    </div>,
    size,
  );
}
