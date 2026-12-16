import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { sanitizeInlineHtml } from "@/lib/puckeditor/sanitize";


export const heroSections: Config["components"] = {
    HeroSection: {
      label: "Hero (Original Cat - Flexible)",
      fields: {
        imagePosition: {
          type: "select",
          label: "🖼️ Tata Letak & Posisi Gambar",
          options: [
            { label: "Gambar di Tengah (Default)", value: "center" },
            { label: "Gambar di Kanan (Teks Kiri)", value: "right" },
            { label: "Gambar di Kiri (Teks Kanan)", value: "left" },
            { label: "Sembunyikan Gambar", value: "hidden" },
          ],
        },
        textAlign: {
          type: "select",
          label: "✏️ Rata Teks (Text Align)",
          options: [
            { label: "Rata Kanan (Default)", value: "right" },
            { label: "Rata Kiri", value: "left" },
            { label: "Rata Tengah", value: "center" },
          ],
        },
        showAchievementsCard: {
          type: "select",
          label: "🏆 Tampilkan Achievements Card",
          options: [
            { label: "Tampilkan", value: "show" },
            { label: "Sembunyikan", value: "hide" },
          ],
        },
        titlePet: { type: "text", label: "Title Left (Pet)" },
        titleHealth: { type: "text", label: "Title Right (Health)" },
        description: { type: "textarea", label: "Description" },
        petAddictLabel: { type: "text", label: "Avatar Stack Label" },
        bookNowLabel: { type: "text", label: "CTA Button Text" },
        catImgSrc: imageField("Gambar Kucing"),
        squiggleImgSrc: { type: "text", label: "Doodle Image URL" },
        discountHtml: { type: "textarea", label: "Discount Banner Text (HTML)" },
        achievementsTag: { type: "text", label: "Achievements Tag" },
        achievementsTitle: { type: "text", label: "Achievements Title" },
        stat1Number: { type: "text", label: "Stat 1 Number" },
        stat1Label: { type: "text", label: "Stat 1 Label" },
        stat2Number: { type: "text", label: "Stat 2 Number" },
        stat2Label: { type: "text", label: "Stat 2 Label" },
        stat3Number: { type: "text", label: "Stat 3 Number" },
        stat3Label: { type: "text", label: "Stat 3 Label" },
      },
      defaultProps: {
        imagePosition: "center",
        textAlign: "right",
        showAchievementsCard: "show",
        titlePet: "Pet",
        titleHealth: "Health",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras massa urna, cursus luctus augue in, pretium vehicula augue.",
        petAddictLabel: "Pet Addict",
        bookNowLabel: "Book Now",
        catImgSrc: "/assets/cat-glasses3.png",
        squiggleImgSrc: "/assets/line.png",
        discountHtml: "Save 30% on<br>First Consult",
        achievementsTag: "WHAT WE DO",
        achievementsTitle: "Our Successful Achievements",
        stat1Number: "4+",
        stat1Label: "Years in the Field",
        stat2Number: "100K",
        stat2Label: "Happy Customer",
        stat3Number: "5K",
        stat3Label: "Worldwide Branches",
      },
      render: ({
        imagePosition = "",
        textAlign = "left",
        showAchievementsCard = "",
        titlePet = "",
        titleHealth = "",
        description = "",
        petAddictLabel = "",
        bookNowLabel = "",
        catImgSrc = "",
        squiggleImgSrc = "",
        discountHtml = "",
        achievementsTag = "",
        achievementsTitle = "",
        stat1Number = "",
        stat1Label = "",
        stat2Number = "",
        stat2Label = "",
        stat3Number = "",
        stat3Label = "",
        puck,
        id,
      }: Partial<{
        imagePosition: string;
        textAlign: "left" | "center" | "right";
        showAchievementsCard: string;
        titlePet: string;
        titleHealth: string;
        description: string;
        petAddictLabel: string;
        bookNowLabel: string;
        catImgSrc: string;
        squiggleImgSrc: string;
        discountHtml: string;
        achievementsTag: string;
        achievementsTitle: string;
        stat1Number: string;
        stat1Label: string;
        stat2Number: string;
        stat2Label: string;
        stat3Number: string;
        stat3Label: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;

        let gridStyle: React.CSSProperties = { display: "grid", gridTemplateColumns: "var(--grid-cols, 1fr 1.1fr 1fr)", alignItems: "center", gap: 20 };
        if (imagePosition === "left") {
          gridStyle = { display: "grid", gridTemplateColumns: "var(--grid-cols, 1.1fr 1fr 1fr)", alignItems: "center", gap: 20 };
        } else if (imagePosition === "right") {
          gridStyle = { display: "grid", gridTemplateColumns: "var(--grid-cols, 1fr 1fr 1.1fr)", alignItems: "center", gap: 20 };
        } else if (imagePosition === "hidden") {
          gridStyle = { display: "grid", gridTemplateColumns: "var(--grid-cols, 1fr 1fr)", alignItems: "center", gap: 40 };
        }

        const alignCss = textAlign === "left" ? "flex-start" : textAlign === "center" ? "center" : "flex-end";
        const textAlignCss = textAlign;

        return (
          <section className="section hero-section" id="home">
            <div className="hero-wave" aria-hidden="true">
              <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
                <path
                  fill="#ffffff"
                  fillOpacity="1"
                  d="M0,140L80,129.3C160,119,320,97,480,113.3C640,129,800,183,960,188C1120,193,1280,151,1360,129.3L1440,108L1440,320L1360,320C1280,320,1120,320,960,320C320,320,160,320,80,320L0,320Z"
                />
              </svg>
            </div>
            <div className="container">
              <div className="hero-grid" style={gridStyle}>
                {imagePosition === "left" && (
                  <div className="hero-center" style={{ order: -1 }}>
                    <InlineImage id={componentId} propName="catImgSrc" src={catImgSrc} alt="Cat VetPet" className="hero-cat-img" />
                  </div>
                )}

                <div className="hero-left" style={{ alignItems: alignCss, textAlign: textAlignCss }}>
                  <h1 className="hero-title-pet">
                    <InlineText id={componentId} propName="titlePet" value={titlePet} tag="span" />
                  </h1>
                  <p className="hero-description" style={{ textAlign: textAlignCss }}>
                    <InlineText id={componentId} propName="description" value={description} tag="span" multiline />
                  </p>

                  <div className="hero-cta-group">
                    <div className="user-avatar-stack">
                      <div className="avatar-group">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80" alt="R1" className="avatar-img-item" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80" alt="R2" className="avatar-img-item" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80" alt="R3" className="avatar-img-item" />
                      </div>
                      <span className="pet-addict-label">
                        <InlineText id={componentId} propName="petAddictLabel" value={petAddictLabel} tag="span" />
                      </span>
                    </div>

                    <button className="btn btn-primary open-booking-modal">
                      <InlineText id={componentId} propName="bookNowLabel" value={bookNowLabel} tag="span" />
                    </button>
                  </div>

                  <div className="hero-ball-icon" aria-hidden="true">
                    <svg viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="17" stroke="#3D2A24" strokeWidth="1.5" />
                      <path d="M8 10 Q20 20, 8 30" stroke="#3D2A24" strokeWidth="1.5" fill="none" />
                      <path d="M32 10 Q20 20, 32 30" stroke="#3D2A24" strokeWidth="1.5" fill="none" />
                    </svg>
                  </div>
                </div>

                {imagePosition === "center" && (
                  <div className="hero-center">
                    <InlineImage id={componentId} propName="catImgSrc" src={catImgSrc} alt="Cat VetPet" className="hero-cat-img" />
                  </div>
                )}

                <div className="hero-right">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async" src={squiggleImgSrc} alt="" className="squiggle-doodle" />
                  <h1 className="hero-title-health">
                    <InlineText id={componentId} propName="titleHealth" value={titleHealth} tag="span" />
                  </h1>
                  <div className="hero-banner-discount" dangerouslySetInnerHTML={{ __html: sanitizeInlineHtml(discountHtml) }} />
                </div>

                {imagePosition === "right" && (
                  <div className="hero-center" style={{ order: 3 }}>
                    <InlineImage id={componentId} propName="catImgSrc" src={catImgSrc} alt="Cat VetPet" className="hero-cat-img" />
                  </div>
                )}
              </div>

              {showAchievementsCard === "show" && (
                <div className="achievements-card">
                  <div className="achievements-header">
                    <div className="achievements-tag">
                      <i className="fa-solid fa-paw" />
                      <InlineText id={componentId} propName="achievementsTag" value={achievementsTag} tag="span" />
                    </div>
                    <h2 className="achievements-title">
                      <InlineText id={componentId} propName="achievementsTitle" value={achievementsTitle} tag="span" />
                    </h2>
                  </div>

                  <div className="achievements-grid">
                    <div className="achievement-capsule">
                      <div className="capsule-icon orange"><i className="fa-solid fa-star" /></div>
                      <div className="capsule-number">
                        <InlineText id={componentId} propName="stat1Number" value={stat1Number} tag="span" />
                      </div>
                      <div className="capsule-label">
                        <InlineText id={componentId} propName="stat1Label" value={stat1Label} tag="span" />
                      </div>
                    </div>

                    <div className="achievement-capsule">
                      <div className="capsule-icon green"><i className="fa-solid fa-user" /></div>
                      <div className="capsule-number">
                        <InlineText id={componentId} propName="stat2Number" value={stat2Number} tag="span" />
                      </div>
                      <div className="capsule-label">
                        <InlineText id={componentId} propName="stat2Label" value={stat2Label} tag="span" />
                      </div>
                    </div>

                    <div className="achievement-capsule">
                      <div className="capsule-icon teal"><i className="fa-solid fa-map-location-dot" /></div>
                      <div className="capsule-number">
                        <InlineText id={componentId} propName="stat3Number" value={stat3Number} tag="span" />
                      </div>
                      <div className="capsule-label">
                        <InlineText id={componentId} propName="stat3Label" value={stat3Label} tag="span" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      },
    },

    HeroCentered: {
      label: "Hero (Centered Modern)",
      fields: {
        badgePill: { type: "text", label: "Pill Tag" },
        title: { type: "text", label: "Headline" },
        subtitle: { type: "textarea", label: "Subtitle" },
        btnPrimary: { type: "text", label: "Primary Button Text" },
        btnSecondary: { type: "text", label: "Secondary Button Text" },
      },
      defaultProps: {
        badgePill: "ðŸ¾ #1 Trusted Veterinary Clinic",
        title: "Compassionate Care For Your Best Friends",
        subtitle: "We offer complete medical, surgical, and wellness services for dogs, cats, and exotic pets in a warm and loving environment.",
        btnPrimary: "Schedule Appointment",
        btnSecondary: "Explore Services",
      },
      render: ({ badgePill = "", title = "", subtitle = "", btnPrimary = "", btnSecondary = "", puck, id }: Partial<{
        badgePill: string;
        title: string;
        subtitle: string;
        btnPrimary: string;
        btnSecondary: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <section className="section" style={{ padding: "100px 0 60px", background: "linear-gradient(180deg, var(--bg-cream-darker) 0%, var(--bg-cream) 100%)", textAlign: "center" }}>
            <div className="container" style={{ maxWidth: 850 }}>
              <span style={{ display: "inline-block", background: "var(--primary-gold-light)", color: "var(--primary-gold)", padding: "8px 20px", borderRadius: "50px", fontWeight: 700, fontSize: "0.9rem", marginBottom: 20 }}>
                <InlineText id={componentId} propName="badgePill" value={badgePill} tag="span" />
              </span>
              <h1 style={{ fontSize: "3.5rem", fontWeight: 900, color: "var(--dark-brown)", lineHeight: 1.15, marginBottom: 20 }}>
                <InlineText id={componentId} propName="title" value={title} tag="span" />
              </h1>
              <p style={{ fontSize: "1.15rem", color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 36 }}>
                <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" multiline />
              </p>
              <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                <button className="btn btn-primary open-booking-modal">
                  <InlineText id={componentId} propName="btnPrimary" value={btnPrimary} tag="span" />
                </button>
                <a href="#services" className="btn btn-outline">
                  <InlineText id={componentId} propName="btnSecondary" value={btnSecondary} tag="span" />
                </a>
              </div>
            </div>
          </section>
        );
      },
    },

    HeroSplit: {
      label: "Hero (Split Showcase - Flexible)",
      fields: {
        imagePosition: {
          type: "select",
          label: "🖼️ Tata Letak & Posisi Gambar",
          options: [
            { label: "Gambar di Kanan (Teks Kiri)", value: "right" },
            { label: "Gambar di Tengah (Teks Tengah)", value: "center" },
            { label: "Gambar di Kiri (Teks Kanan)", value: "left" },
          ],
        },
        textAlign: {
          type: "select",
          label: "✏️ Rata Teks",
          options: [
            { label: "Rata Kiri", value: "left" },
            { label: "Rata Tengah", value: "center" },
          ],
        },
        tagline: { type: "text", label: "Tagline" },
        title: { type: "text", label: "Title" },
        description: { type: "textarea", label: "Description" },
        feature1: { type: "text", label: "Feature 1" },
        feature2: { type: "text", label: "Feature 2" },
        btnText: { type: "text", label: "Button Text" },
        imgSrc: imageField("Showcase Image"),
      },
      defaultProps: {
        imagePosition: "right",
        textAlign: "left",
        tagline: "WELCOME TO VETPET CLINIC",
        title: "Your Pet's Health Is Our Highest Priority",
        description: "From routine checkups to emergency surgeries, our certified veterinarians treat your pets like family.",
        feature1: "24/7 Emergency Care Available",
        feature2: "State of the Art Medical Equipment",
        btnText: "Book Consult Now",
        imgSrc: "/assets/dog-crown.png",
      },
      render: ({ imagePosition = "right", textAlign = "left", tagline = "", title = "", description = "", feature1 = "", feature2 = "", btnText = "", imgSrc = "", puck, id }: Partial<{
        imagePosition?: string;
        textAlign: "left" | "center" | "right";
        tagline: string;
        title: string;
        description: string;
        feature1: string;
        feature2: string;
        btnText: string;
        imgSrc: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        const isCenter = imagePosition === "center";
        const isLeft = imagePosition === "left";

        const textOrder = isLeft ? 2 : 1;
        const imgOrder = isLeft ? 1 : 2;

        return (
          <section className="section" style={{ background: "#ffffff", padding: "80px 0" }}>
            <div className="container">
              {isCenter ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", maxWidth: "800px", margin: "0 auto", gap: "32px" }}>
                  <div>
                    <span className="section-subtitle">
                      <InlineText id={componentId} propName="tagline" value={tagline} tag="span" />
                    </span>
                    <h2 className="section-title" style={{ fontSize: "3rem", marginTop: "12px" }}>
                      <InlineText id={componentId} propName="title" value={title} tag="span" />
                    </h2>
                    <p className="passion-description" style={{ margin: "16px auto", maxWidth: "680px" }}>
                      <InlineText id={componentId} propName="description" value={description} tag="span" multiline />
                    </p>
                    <div style={{ margin: "20px 0", display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, color: "var(--dark-brown)" }}>
                        <i className="fa-solid fa-circle-check" style={{ color: "var(--primary-gold)" }} />
                        <InlineText id={componentId} propName="feature1" value={feature1} tag="span" />
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, color: "var(--dark-brown)" }}>
                        <i className="fa-solid fa-circle-check" style={{ color: "var(--primary-gold)" }} />
                        <InlineText id={componentId} propName="feature2" value={feature2} tag="span" />
                      </div>
                    </div>
                    <button className="btn btn-primary open-booking-modal" style={{ marginTop: 10 }}>
                      <InlineText id={componentId} propName="btnText" value={btnText} tag="span" />
                    </button>
                  </div>
                  <div style={{ width: "100%", maxWidth: "560px" }}>
                    <InlineImage id={componentId} propName="imgSrc" src={imgSrc} alt="Pet Showcase" style={{ borderRadius: "32px", boxShadow: "var(--shadow-lg)", width: "100%" }} />
                  </div>
                </div>
              ) : (
                <div className="why-grid">
                  <div className="why-right" style={{ order: textOrder, textAlign: textAlign }}>
                    <span className="section-subtitle">
                      <InlineText id={componentId} propName="tagline" value={tagline} tag="span" />
                    </span>
                    <h2 className="section-title" style={{ fontSize: "3rem" }}>
                      <InlineText id={componentId} propName="title" value={title} tag="span" />
                    </h2>
                    <p className="passion-description">
                      <InlineText id={componentId} propName="description" value={description} tag="span" multiline />
                    </p>
                    <div style={{ margin: "20px 0", display: "flex", flexDirection: "column", gap: 12, alignItems: textAlign === "center" ? "center" : "flex-start" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, color: "var(--dark-brown)" }}>
                        <i className="fa-solid fa-circle-check" style={{ color: "var(--primary-gold)" }} />
                        <InlineText id={componentId} propName="feature1" value={feature1} tag="span" />
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, color: "var(--dark-brown)" }}>
                        <i className="fa-solid fa-circle-check" style={{ color: "var(--primary-gold)" }} />
                        <InlineText id={componentId} propName="feature2" value={feature2} tag="span" />
                      </div>
                    </div>
                    <button className="btn btn-primary open-booking-modal" style={{ marginTop: 10 }}>
                      <InlineText id={componentId} propName="btnText" value={btnText} tag="span" />
                    </button>
                  </div>
                  <div className="why-left" style={{ order: imgOrder }}>
                    <InlineImage id={componentId} propName="imgSrc" src={imgSrc} alt="Pet Showcase" style={{ borderRadius: "32px", boxShadow: "var(--shadow-lg)" }} />
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      },
    },

    CTASection: {
      label: "CTA Emergency Banner",
      fields: {
        title: { type: "text", label: "Title" },
        subtitle: { type: "textarea", label: "Subtitle" },
        btnText: { type: "text", label: "Button Text" },
        phone: { type: "text", label: "Hotline Phone" },
      },
      defaultProps: {
        title: "Need Emergency Pet Care Right Now?",
        subtitle: "Our emergency veterinary clinic is open 24/7. Don't wait when your pet needs immediate medical treatment.",
        btnText: "Book Emergency Appointment",
        phone: "+00 123 456 78 44",
      },
      render: ({ title = "", subtitle = "", btnText = "", phone = "", puck, id }: Partial<{
        title: string;
        subtitle: string;
        btnText: string;
        phone: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <section className="section" style={{ background: "var(--dark-brown)", color: "#ffffff", padding: "60px 0" }}>
            <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 30 }}>
              <div style={{ maxWidth: 650 }}>
                <h2 style={{ fontSize: "2.2rem", fontWeight: 800, marginBottom: 10 }}>
                  <InlineText id={componentId} propName="title" value={title} tag="span" />
                </h2>
                <p style={{ color: "#C2B6AE", fontSize: "1rem" }}>
                  <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" multiline />
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
                <button className="btn btn-primary open-booking-modal">
                  <InlineText id={componentId} propName="btnText" value={btnText} tag="span" />
                </button>
                <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--primary-gold)" }}>
                  <i className="fa-solid fa-phone-volume" style={{ marginRight: 8 }} /> Call:{" "}
                  <InlineText id={componentId} propName="phone" value={phone} tag="span" />
                </div>
              </div>
            </div>
          </section>
        );
      },
    },
};


