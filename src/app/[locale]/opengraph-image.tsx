import {ImageResponse} from "next/og";

export const alt = "Stedivo — Strength under control";
export const size = {width: 1200, height: 630};
export const contentType = "image/png";

const copy = {
  en: {eyebrow: "STRUCTURED CIVILIAN FITNESS", title: "Strength under control."},
  es: {eyebrow: "ACONDICIONAMIENTO CIVIL ESTRUCTURADO", title: "Fuerza bajo control."},
  fr: {eyebrow: "CONDITIONNEMENT CIVIL STRUCTURÉ", title: "La force sous contrôle."}
} as const;

export default async function OpenGraphImage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const current = copy[locale as keyof typeof copy] ?? copy.en;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background: "#0D0F0F",
        color: "#F4F3EE",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <div style={{position: "absolute", inset: 0, display: "flex", opacity: 0.14}}>
        {Array.from({length: 19}).map((_, index) => (
          <div key={index} style={{height: "100%", width: 1, background: "#A9AFAB", marginLeft: 64}} />
        ))}
      </div>
      <div style={{position: "absolute", left: 88, top: 72, display: "flex", alignItems: "center", gap: 22}}>
        <div style={{width: 64, height: 64, borderRadius: 16, background: "#111315", display: "flex", alignItems: "center", justifyContent: "center"}}>
          <div style={{width: 39, height: 39, border: "10px solid #F2672E", borderRightColor: "transparent", borderRadius: 999}} />
        </div>
        <div style={{fontSize: 22, letterSpacing: 5, fontWeight: 700}}>STEDIVO</div>
      </div>
      <div style={{position: "absolute", left: 88, bottom: 82, width: 820, display: "flex", flexDirection: "column"}}>
        <div style={{fontSize: 18, letterSpacing: 4, fontWeight: 700, color: "#FF7840"}}>{current.eyebrow}</div>
        <div style={{fontSize: 80, lineHeight: 0.98, marginTop: 24, fontWeight: 650}}>{current.title}</div>
      </div>
      <div style={{position: "absolute", right: 108, top: 122, height: 390, width: 2, background: "#6B706D", display: "flex"}}>
        {[0, 0.5, 1].map((position, index) => (
          <div
            key={position}
            style={{
              position: "absolute",
              top: `${position * 100}%`,
              left: -10,
              width: 22,
              height: 22,
              borderRadius: 99,
              background: index === 0 ? "#FF7840" : "#0D0F0F",
              border: index === 0 ? "5px solid #71351F" : "4px solid #D8D6CF"
            }}
          />
        ))}
      </div>
    </div>,
    size
  );
}
