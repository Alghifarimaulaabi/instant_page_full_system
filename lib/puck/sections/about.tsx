import type { Config } from "@puckeditor/core";

export const aboutSections: Config["components"] = {
    PassionSection: {
      label: "Passion / About (Flexible Dog)",
      fields: {
        imagePosition: {
          type: "select",
          label: "📷 Posisi Gambar Anjing",
          options: [
            { label: "Kiri (Left - Default)", value: "left" },
            { label: "Kanan (Right)", value: "right" },
          ],
        },
        textAlign: {
          type: "select",
          label: "✍️ Rata Teks",
          options: [
            { label: "Rata Kiri", value: "left" },
            { label: "Rata Tengah", value: "center" },
          ],
        },
        subtitle: { type: "text", label: "Subtitle" },
        title: { type: "text", label: "Title" },
        dogImgSrc: { type: "text", label: "Dog Image URL" },
        expYears: { type: "text", label: "Experience Years" },
        expText: { type: "text", label: "Experience Text" },
        expDesc: { type: "textarea", label: "Experience Description" },
        description: { type: "textarea", label: "Main Description" },
        doctorName: { type: "text", label: "Doctor Signature Name" },
        ratingText: { type: "text", label: "Rating Text" },
      },
      defaultProps: {
        imagePosition: "left",
        textAlign: "left",
        subtitle: "KNOW MORE US",
        title: "Our Passion is Providing Superior Pet Care",
        dogImgSrc: "/assets/dog-passion-eng.png",
        expYears: "15",
        expText: "Experience",
        expDesc:
          "Come see how I'm styling these final days of summer with bright palettes and pops of color that will dazzle your wardrobe year round!",
        description:
          "We will work with you to develop individualised care plans, including management of chronic diseases. We are committed to being the region's premier healthcare network providing patient centered care that inspires.",
        doctorName: "Dr. Richard",
        ratingText: "4.0(1,567 Reviews)",
      },
      render: ({
        imagePosition,
        textAlign,
        subtitle,
        title,
        dogImgSrc,
        expYears,
        expText,
        expDesc,
        description,
        doctorName,
        ratingText,
      }) => {
        const imgOrder = imagePosition === "left" ? 1 : 2;
        const textOrder = imagePosition === "left" ? 2 : 1;

        return (
          <section className="section passion-section" id="passion">
            <div className="container">
              <div className="passion-grid">
                <div className="passion-left" style={{ order: imgOrder }}>
                  <img src={dogImgSrc} alt="Dog Passion VetPet" className="dog-passion-img" />
                </div>

                <div className="passion-right" style={{ order: textOrder, textAlign: textAlign }}>
                  <span className="section-subtitle">{subtitle}</span>
                  <h2 className="section-title">{title}</h2>

                  <div className="experience-card-group">
                    <div className="experience-badge">
                      <div className="exp-years">
                        {expYears}
                        <span>Yr</span>
                      </div>
                      <div className="exp-text">{expText}</div>
                    </div>
                    <p className="experience-desc">{expDesc}</p>
                  </div>

                  <p className="passion-description">{description}</p>

                  <div className="doctor-rating-row" style={{ justifyContent: textAlign === "center" ? "center" : "flex-start" }}>
                    <div className="signature-box">{doctorName}</div>

                    <div className="user-avatar-stack">
                      <div className="avatar-group">
                        <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80" alt="R1" className="avatar-img-item" />
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80" alt="R2" className="avatar-img-item" />
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80" alt="R3" className="avatar-img-item" />
                        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80" alt="R4" className="avatar-img-item" />
                      </div>
                    </div>

                    <div className="rating-box">
                      <div className="stars">
                        <i className="fa-solid fa-star" />
                        <i className="fa-solid fa-star" />
                        <i className="fa-solid fa-star" />
                        <i className="fa-solid fa-star" />
                        <i className="fa-regular fa-star" />
                      </div>
                      <span className="rating-text">{ratingText}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      },
    },

    AboutMinimal: {
      label: "About (Modern Minimal)",
      fields: {
        subtitle: { type: "text", label: "Subtitle" },
        title: { type: "text", label: "Title" },
        text: { type: "textarea", label: "Body Text" },
        stat1Val: { type: "text", label: "Stat 1 Value" },
        stat1Lbl: { type: "text", label: "Stat 1 Label" },
        stat2Val: { type: "text", label: "Stat 2 Value" },
        stat2Lbl: { type: "text", label: "Stat 2 Label" },
      },
      defaultProps: {
        subtitle: "ABOUT OUR CLINIC",
        title: "High Standard Pet Medical Facilities",
        text: "Founded with a passion for animal wellness, VetPet brings together top-tier medical experts, modern surgical suites, and gentle pet care handling.",
        stat1Val: "15,000+",
        stat1Lbl: "Pets Treated",
        stat2Val: "99.8%",
        stat2Lbl: "Satisfaction Rate",
      },
      render: ({ subtitle, title, text, stat1Val, stat1Lbl, stat2Val, stat2Lbl }) => (
        <section className="section" style={{ background: "var(--bg-cream-darker)", padding: "70px 0" }}>
          <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50, alignItems: "center" }}>
            <div>
              <span className="section-subtitle">{subtitle}</span>
              <h2 className="section-title">{title}</h2>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.7, marginBottom: 24 }}>{text}</p>
              <button className="btn btn-primary open-booking-modal">Learn More About Us</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div style={{ background: "#ffffff", padding: 30, borderRadius: "24px", textAlign: "center", boxShadow: "var(--shadow-sm)" }}>
                <div style={{ fontSize: "2.4rem", fontWeight: 900, color: "var(--primary-gold)" }}>{stat1Val}</div>
                <div style={{ fontWeight: 700, color: "var(--dark-brown)", marginTop: 6 }}>{stat1Lbl}</div>
              </div>
              <div style={{ background: "#ffffff", padding: 30, borderRadius: "24px", textAlign: "center", boxShadow: "var(--shadow-sm)" }}>
                <div style={{ fontSize: "2.4rem", fontWeight: 900, color: "var(--primary-gold)" }}>{stat2Val}</div>
                <div style={{ fontWeight: 700, color: "var(--dark-brown)", marginTop: 6 }}>{stat2Lbl}</div>
              </div>
            </div>
          </div>
        </section>
      ),
    },
};
