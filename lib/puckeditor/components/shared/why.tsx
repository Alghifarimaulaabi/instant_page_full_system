import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { sanitizeInlineHtml } from "@/lib/puckeditor/sanitize";

export const whySections: Config["components"] = {
    WhySection: {
      label: "Why Us (Flexible Dog Crown)",
      fields: {
        imagePosition: {
          type: "select",
          label: "ðŸ“· Posisi Gambar Dog Crown",
          options: [
            { label: "Kiri (Left - Default)", value: "left" },
            { label: "Kanan (Right)", value: "right" },
          ],
        },
        textAlign: {
          type: "select",
          label: "âœï¸ Rata Teks",
          options: [
            { label: "Rata Kiri", value: "left" },
            { label: "Rata Tengah", value: "center" },
          ],
        },
        dogCrownImgSrc: imageField("Gambar Dog Crown"),
        subtitle: { type: "text", label: "Subtitle" },
        titleHtml: { type: "textarea", label: "Title (HTML)" },
        description: { type: "textarea", label: "Description" },
        feature1Title: { type: "text", label: "Feature 1 Title" },
        feature1Desc: { type: "textarea", label: "Feature 1 Description" },
        feature2Title: { type: "text", label: "Feature 2 Title" },
        feature2Desc: { type: "textarea", label: "Feature 2 Description" },
        feature3Title: { type: "text", label: "Feature 3 Title" },
        feature3Desc: { type: "textarea", label: "Feature 3 Description" },
        feature4Title: { type: "text", label: "Feature 4 Title" },
        feature4Desc: { type: "textarea", label: "Feature 4 Description" },
      },
      defaultProps: {
        imagePosition: "left",
        textAlign: "left",
        dogCrownImgSrc: "/assets/dog-crown.png",
        subtitle: "WHY WE ARE THE BEST?",
        titleHtml: "Pet Emergencies<br>What You Need To Know.",
        description:
          "We will work with you to develop individualised care plans, including management of chronic diseases. We are committed to being the region's premier healthcare network providing patient centered care that inspires.",
        feature1Title: "More Experience",
        feature1Desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        feature2Title: "Affordable Pricing",
        feature2Desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        feature3Title: "Modern Pet Training",
        feature3Desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        feature4Title: "Maintain A Daily Routine",
        feature4Desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      },
      render: ({
        imagePosition = "",
        textAlign = "left",
        dogCrownImgSrc = "",
        subtitle = "",
        titleHtml = "",
        description = "",
        feature1Title = "",
        feature1Desc = "",
        feature2Title = "",
        feature2Desc = "",
        feature3Title = "",
        feature3Desc = "",
        feature4Title = "",
        feature4Desc = "",
        puck,
        id,
      }: Partial<{
        imagePosition: string;
        textAlign: "left" | "center" | "right";
        dogCrownImgSrc: string;
        subtitle: string;
        titleHtml: string;
        description: string;
        feature1Title: string;
        feature1Desc: string;
        feature2Title: string;
        feature2Desc: string;
        feature3Title: string;
        feature3Desc: string;
        feature4Title: string;
        feature4Desc: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        const imgOrder = imagePosition === "left" ? 1 : 2;
        const textOrder = imagePosition === "left" ? 2 : 1;

        return (
          <section className="section why-section" id="why-us">
            <div className="container">
              <div className="why-grid">
                <div className="why-left" style={{ order: imgOrder }}>
                  <InlineImage
                    id={componentId}
                    propName="dogCrownImgSrc"
                    src={dogCrownImgSrc}
                    alt="Dog Crown VetPet"
                    className="dog-crown-img"
                  />
                </div>

                <div className="why-right" style={{ order: textOrder, textAlign: textAlign }}>
                  <span className="section-subtitle">
                    <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" />
                  </span>
                  <h2 className="section-title" dangerouslySetInnerHTML={{ __html: sanitizeInlineHtml(titleHtml) }} />
                  <p className="passion-description">
                    <InlineText id={componentId} propName="description" value={description} tag="span" multiline />
                  </p>

                  <div className="why-features-grid">
                    <div className="feature-item">
                      <div className="feature-check-icon"><i className="fa-solid fa-check" /></div>
                      <div>
                        <h4 className="feature-title">
                          <InlineText id={componentId} propName="feature1Title" value={feature1Title} tag="span" />
                        </h4>
                        <p className="feature-desc">
                          <InlineText id={componentId} propName="feature1Desc" value={feature1Desc} tag="span" multiline />
                        </p>
                      </div>
                    </div>

                    <div className="feature-item">
                      <div className="feature-check-icon"><i className="fa-solid fa-check" /></div>
                      <div>
                        <h4 className="feature-title">
                          <InlineText id={componentId} propName="feature2Title" value={feature2Title} tag="span" />
                        </h4>
                        <p className="feature-desc">
                          <InlineText id={componentId} propName="feature2Desc" value={feature2Desc} tag="span" multiline />
                        </p>
                      </div>
                    </div>

                    <div className="feature-item">
                      <div className="feature-check-icon"><i className="fa-solid fa-check" /></div>
                      <div>
                        <h4 className="feature-title">
                          <InlineText id={componentId} propName="feature3Title" value={feature3Title} tag="span" />
                        </h4>
                        <p className="feature-desc">
                          <InlineText id={componentId} propName="feature3Desc" value={feature3Desc} tag="span" multiline />
                        </p>
                      </div>
                    </div>

                    <div className="feature-item">
                      <div className="feature-check-icon"><i className="fa-solid fa-check" /></div>
                      <div>
                        <h4 className="feature-title">
                          <InlineText id={componentId} propName="feature4Title" value={feature4Title} tag="span" />
                        </h4>
                        <p className="feature-desc">
                          <InlineText id={componentId} propName="feature4Desc" value={feature4Desc} tag="span" multiline />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      },
    },

    WhyBoxesGrid: {
      label: "Why Us (4 Colored Boxes)",
      fields: {
        title: { type: "text", label: "Title" },
        box1Title: { type: "text", label: "Box 1 Title" },
        box2Title: { type: "text", label: "Box 2 Title" },
        box3Title: { type: "text", label: "Box 3 Title" },
        box4Title: { type: "text", label: "Box 4 Title" },
      },
      defaultProps: {
        title: "Why Pet Parents Choose VetPet Clinic",
        box1Title: "Certified Specialists",
        box2Title: "Clean & Safe Environment",
        box3Title: "Transparent Pricing",
        box4Title: "Loving Pet Handling",
      },
      render: ({ title = "", box1Title = "", box2Title = "", box3Title = "", box4Title = "", puck, id }: Partial<{
        title: string;
        box1Title: string;
        box2Title: string;
        box3Title: string;
        box4Title: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <section className="section" style={{ background: "var(--theme-surface, #ffffff)", color: "var(--theme-text, #111827)", padding: "80px 0" }}>
            <div className="container">
              <h2 className="section-title" style={{ textAlign: "center", marginBottom: 50, color: "var(--theme-text, #111827)" }}>
                <InlineText id={componentId} propName="title" value={title} tag="span" />
              </h2>
              <div className="why-features-grid" style={{ display: "grid", gridTemplateColumns: "var(--why-cols, repeat(4, 1fr))", gap: 24 }}>
                <div style={{ background: "var(--theme-background, var(--bg-cream))", padding: 28, borderRadius: "24px", textAlign: "center" }}>
                  <div className="capsule-icon orange" style={{ margin: "0 auto 16px", width: 54, height: 54, fontSize: "1.4rem" }}>
                    <i className="fa-solid fa-user-doctor" />
                  </div>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--theme-text, var(--dark-brown))", marginBottom: 8 }}>
                    <InlineText id={componentId} propName="box1Title" value={box1Title} tag="span" />
                  </h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--theme-text-muted, var(--text-muted))" }}>Licensed veterinarians with over 10+ years expertise.</p>
                </div>

                <div style={{ background: "var(--theme-background, var(--bg-cream))", padding: 28, borderRadius: "24px", textAlign: "center" }}>
                  <div className="capsule-icon green" style={{ margin: "0 auto 16px", width: 54, height: 54, fontSize: "1.4rem" }}>
                    <i className="fa-solid fa-sparkles" />
                  </div>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--theme-text, var(--dark-brown))", marginBottom: 8 }}>
                    <InlineText id={componentId} propName="box2Title" value={box2Title} tag="span" />
                  </h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--theme-text-muted, var(--text-muted))" }}>Fully sterilized wards and stress-free waiting areas.</p>
                </div>

                <div style={{ background: "var(--theme-background, var(--bg-cream))", padding: 28, borderRadius: "24px", textAlign: "center" }}>
                  <div className="capsule-icon teal" style={{ margin: "0 auto 16px", width: 54, height: 54, fontSize: "1.4rem" }}>
                    <i className="fa-solid fa-receipt" />
                  </div>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--theme-text, var(--dark-brown))", marginBottom: 8 }}>
                    <InlineText id={componentId} propName="box3Title" value={box3Title} tag="span" />
                  </h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--theme-text-muted, var(--text-muted))" }}>No hidden fees or unexpected treatment costs.</p>
                </div>

                <div style={{ background: "var(--theme-background, var(--bg-cream))", padding: 28, borderRadius: "24px", textAlign: "center" }}>
                  <div className="capsule-icon orange" style={{ margin: "0 auto 16px", width: 54, height: 54, fontSize: "1.4rem" }}>
                    <i className="fa-solid fa-heart-pulse" />
                  </div>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--theme-text, var(--dark-brown))", marginBottom: 8 }}>
                    <InlineText id={componentId} propName="box4Title" value={box4Title} tag="span" />
                  </h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--theme-text-muted, var(--text-muted))" }}>Fear-free medical techniques for comfortable visits.</p>
                </div>
              </div>
            </div>
          </section>
        );
      },
    },
};


