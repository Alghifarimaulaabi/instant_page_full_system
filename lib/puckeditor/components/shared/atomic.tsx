import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";


export const atomicSections: Config["components"] = {
    CustomColumns: {
      label: "ðŸ§± Custom Columns Container (2/3 Kolom)",
      fields: {
        columnLayout: {
          type: "select",
          label: "ðŸ“ Rasio Kolom",
          options: [
            { label: "2 Kolom (50% / 50%)", value: "50-50" },
            { label: "2 Kolom (60% / 40%)", value: "60-40" },
            { label: "2 Kolom (40% / 60%)", value: "40-60" },
            { label: "3 Kolom (33% / 33% / 33%)", value: "33-33-33" },
          ],
        },
        background: {
          type: "select",
          label: "ðŸŽ¨ Background Color",
          options: [
            { label: "Cream (Default)", value: "cream" },
            { label: "White", value: "white" },
            { label: "Dark Brown", value: "dark" },
          ],
        },
        leftText: { type: "textarea", label: "Teks / Konten Kolom Kiri" },
        leftImgSrc: imageField("Gambar Kolom Kiri (opsional)"),
        rightText: { type: "textarea", label: "Teks / Konten Kolom Kanan" },
        rightImgSrc: imageField("Gambar Kolom Kanan (opsional)"),
      },
      defaultProps: {
        columnLayout: "50-50",
        background: "cream",
        leftText: "Masukkan teks atau deskripsi bebas untuk kolom kiri di sini.",
        leftImgSrc: "",
        rightText: "Masukkan teks atau deskripsi bebas untuk kolom kanan di sini.",
        rightImgSrc: "/assets/cat-glasses3.png",
      },
      render: ({ columnLayout = "", background = "", leftText = "", leftImgSrc = "", rightText = "", rightImgSrc = "", puck, id }: Partial<{
        columnLayout: string;
        background: string;
        leftText: string;
        leftImgSrc: string;
        rightText: string;
        rightImgSrc: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        let gridCols = "1fr 1fr";
        if (columnLayout === "60-40") gridCols = "1.5fr 1fr";
        if (columnLayout === "40-60") gridCols = "1fr 1.5fr";
        if (columnLayout === "33-33-33") gridCols = "1fr 1fr 1fr";

        const bgCss = background === "white" ? "var(--theme-surface, #ffffff)" : background === "dark" ? "var(--theme-text, var(--dark-brown))" : "var(--theme-background, var(--bg-cream))";
        const colorCss = background === "dark" ? "var(--theme-surface, #ffffff)" : "var(--theme-text, var(--dark-brown))";

        return (
          <section className="section" style={{ background: bgCss, color: colorCss, padding: "60px 0" }}>
            <div className="container">
              <div className="custom-columns-grid" style={{ display: "grid", gridTemplateColumns: `var(--custom-cols, ${gridCols})`, gap: 30, alignItems: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {leftImgSrc && <InlineImage id={componentId} propName="leftImgSrc" src={leftImgSrc} alt="Left Col Image" style={{ borderRadius: 20, maxHeight: 350, objectFit: "contain" }} />}
                  {leftText && (
                    <InlineText
                      id={componentId}
                      propName="leftText"
                      value={leftText}
                      tag="p"
                      multiline
                      style={{ fontSize: "1.05rem", lineHeight: 1.6 }}
                    />
                  )}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {rightImgSrc && <InlineImage id={componentId} propName="rightImgSrc" src={rightImgSrc} alt="Right Col Image" style={{ borderRadius: 20, maxHeight: 350, objectFit: "contain" }} />}
                  {rightText && (
                    <InlineText
                      id={componentId}
                      propName="rightText"
                      value={rightText}
                      tag="p"
                      multiline
                      style={{ fontSize: "1.05rem", lineHeight: 1.6 }}
                    />
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      },
    },

    CustomHeading: {
      label: "📌 Custom Heading",
      fields: {
        text: { type: "text", label: "Text Judul" },
        textAlign: {
          type: "select",
          label: "Rata Teks",
          options: [
            { label: "Tengah (Center)", value: "center" },
            { label: "Kiri (Left)", value: "left" },
            { label: "Kanan (Right)", value: "right" },
          ],
        },
        fontSize: {
          type: "select",
          label: "Ukuran Font",
          options: [
            { label: "Besar (H1 - 3rem)", value: "3rem" },
            { label: "Sedang (H2 - 2.2rem)", value: "2.2rem" },
            { label: "Kecil (H3 - 1.5rem)", value: "1.5rem" },
          ],
        },
        color: {
          type: "select",
          label: "Warna Teks",
          options: [
            { label: "Theme Text (Default)", value: "var(--theme-text, var(--dark-brown))" },
            { label: "Theme Primary", value: "var(--theme-primary, var(--primary-gold))" },
            { label: "Surface / White", value: "var(--theme-surface, #ffffff)" },
          ],
        },
      },
      defaultProps: {
        text: "Custom Judul Bagian Halaman",
        textAlign: "center",
        fontSize: "2.2rem",
        color: "var(--theme-text, var(--dark-brown))",
      },
      render: ({ text = "", textAlign = "left", fontSize = "", color = "", puck, id }: Partial<{
        text: string;
        textAlign: "left" | "center" | "right";
        fontSize: string;
        color: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        const finalColor = color === "var(--dark-brown)" ? "var(--theme-text, var(--dark-brown))" : color === "var(--primary-gold)" ? "var(--theme-primary, var(--primary-gold))" : (color || "var(--theme-text, inherit)");
        return (
          <div className="container" style={{ padding: "20px 0" }}>
            <h2 style={{ fontSize: fontSize, textAlign: textAlign, color: finalColor, fontWeight: 800, lineHeight: 1.2 }}>
              <InlineText id={componentId} propName="text" value={text} tag="span" />
            </h2>
          </div>
        );
      },
    },

    CustomText: {
      label: "📄 Custom Paragraph Text",
      fields: {
        content: { type: "textarea", label: "Isi Paragraf" },
        textAlign: {
          type: "select",
          label: "Rata Teks",
          options: [
            { label: "Rata Kiri (Left)", value: "left" },
            { label: "Rata Tengah (Center)", value: "center" },
            { label: "Rata Kanan (Right)", value: "right" },
          ],
        },
      },
      defaultProps: {
        content: "Tuliskan deskripsi atau konten paragraf bebas di sini untuk memberikan informasi tambahan pada tata letak halaman Anda.",
        textAlign: "left",
      },
      render: ({ content = "", textAlign = "left", puck, id }: Partial<{
        content: string;
        textAlign: "left" | "center" | "right";
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <div className="container" style={{ padding: "10px 0" }}>
            <InlineText
              id={componentId}
              propName="content"
              value={content}
              tag="p"
              multiline
              style={{ textAlign: textAlign, color: "var(--theme-text-muted, var(--text-muted))", fontSize: "1rem", lineHeight: 1.7 }}
            />
          </div>
        );
      },
    },

    CustomImage: {
      label: "🖼️ Custom Image Block",
      fields: {
        imgSrc: imageField("Gambar"),
        alt: { type: "text", label: "Alt Text" },
        alignment: {
          type: "select",
          label: "Alignment",
          options: [
            { label: "Tengah (Center)", value: "center" },
            { label: "Kiri (Left)", value: "flex-start" },
            { label: "Kanan (Right)", value: "flex-end" },
          ],
        },
        maxHeight: { type: "text", label: "Max Height (px)" },
        borderRadius: { type: "text", label: "Border Radius (px)" },
      },
      defaultProps: {
        imgSrc: "/assets/dog-passion-eng.png",
        alt: "Pet Image",
        alignment: "center",
        maxHeight: "400",
        borderRadius: "24",
      },
      render: ({ imgSrc = "", alt = "", alignment = "", maxHeight = "", borderRadius = "", puck, id }: Partial<{
        imgSrc: string;
        alt: string;
        alignment: string;
        maxHeight: string;
        borderRadius: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <div className="container" style={{ display: "flex", justifyContent: alignment, padding: "20px 0" }}>
            <InlineImage
              id={componentId}
              propName="imgSrc"
              src={imgSrc}
              alt={alt}
              style={{ maxHeight: `${maxHeight}px`, borderRadius: `${borderRadius}px`, objectFit: "contain" }}
            />
          </div>
        );
      },
    },

    CustomButton: {
      label: "ðŸ”˜ Custom Button CTA",
      fields: {
        text: { type: "text", label: "Teks Tombol" },
        variant: {
          type: "select",
          label: "Style Tombol",
          options: [
            { label: "Primary Gold", value: "btn-primary" },
            { label: "Outline Gold", value: "btn-outline" },
          ],
        },
        alignment: {
          type: "select",
          label: "Alignment",
          options: [
            { label: "Tengah (Center)", value: "center" },
            { label: "Kiri (Left)", value: "flex-start" },
            { label: "Kanan (Right)", value: "flex-end" },
          ],
        },
      },
      defaultProps: {
        text: "Klik Di Sini",
        variant: "btn-primary",
        alignment: "center",
      },
      render: ({ text = "", variant = "", alignment = "", puck, id }: Partial<{
        text: string;
        variant: string;
        alignment: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <div className="container" style={{ display: "flex", justifyContent: alignment, padding: "16px 0" }}>
            <button className={`btn ${variant} open-booking-modal`}>
              <InlineText id={componentId} propName="text" value={text} tag="span" />
            </button>
          </div>
        );
      },
    },
};


