import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { sanitizeInlineHtml } from "@/lib/puckeditor/sanitize";

export const servicesSections: Config["components"] = {
    ServicesSection: {
      label: "Services (Flexible Grid Columns)",
      fields: {
        columnsCount: {
          type: "select",
          label: "ðŸ”¢ Jumlah Kolom Layanan",
          options: [
            { label: "4 Kolom (Default)", value: "4" },
            { label: "3 Kolom", value: "3" },
            { label: "2 Kolom", value: "2" },
          ],
        },
        subtitle: { type: "text", label: "Subtitle" },
        titleHtml: { type: "textarea", label: "Title (HTML)" },
        seeAllLabel: { type: "text", label: "See All Button Label" },
        service1Icon: { type: "text", label: "Service 1 Icon Class" },
        service1Title: { type: "text", label: "Service 1 Title" },
        service1Desc: { type: "textarea", label: "Service 1 Description" },
        service2Icon: { type: "text", label: "Service 2 Icon Class" },
        service2Title: { type: "text", label: "Service 2 Title" },
        service2Desc: { type: "textarea", label: "Service 2 Description" },
        service3Icon: { type: "text", label: "Service 3 Icon Class" },
        service3Title: { type: "text", label: "Service 3 Title" },
        service3Desc: { type: "textarea", label: "Service 3 Description" },
        service4Icon: { type: "text", label: "Service 4 Icon Class" },
        service4Title: { type: "text", label: "Service 4 Title" },
        service4Desc: { type: "textarea", label: "Service 4 Description" },
      },
      defaultProps: {
        columnsCount: "4",
        subtitle: "DELIVERING WORLD CLASS PET CARE",
        titleHtml: "Delivering Our Best Pet Care &<br>Veterinary Service",
        seeAllLabel: "See All Services â†’",
        service1Icon: "fa-syringe",
        service1Title: "Pet Vaccination",
        service1Desc: "We will work with you to develop individualised care plans including",
        service2Icon: "fa-scissors",
        service2Title: "Pet Grooming",
        service2Desc: "We will work with you to develop individualised care plans including",
        service3Icon: "fa-user-doctor",
        service3Title: "Pet Veterinary",
        service3Desc: "We will work with you to develop individualised care plans including",
        service4Icon: "fa-notes-medical",
        service4Title: "Pet Surgery",
        service4Desc: "We will work with you to develop individualised care plans including",
      },
      render: ({
        columnsCount = "",
        subtitle = "",
        titleHtml = "",
        seeAllLabel = "",
        service1Icon = "",
        service1Title = "",
        service1Desc = "",
        service2Icon = "",
        service2Title = "",
        service2Desc = "",
        service3Icon = "",
        service3Title = "",
        service3Desc = "",
        service4Icon = "",
        service4Title = "",
        service4Desc = "",
        puck,
        id,
      }: Partial<{
        columnsCount: string;
        subtitle: string;
        titleHtml: string;
        seeAllLabel: string;
        service1Icon: string;
        service1Title: string;
        service1Desc: string;
        service2Icon: string;
        service2Title: string;
        service2Desc: string;
        service3Icon: string;
        service3Title: string;
        service3Desc: string;
        service4Icon: string;
        service4Title: string;
        service4Desc: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <section className="section services-section" id="services">
            <div className="container">
              <div className="services-header">
                <div>
                  <span className="section-subtitle">
                    <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" />
                  </span>
                  <h2 className="section-title" dangerouslySetInnerHTML={{ __html: sanitizeInlineHtml(titleHtml) }} />
                </div>
                <button className="btn btn-outline">
                  <InlineText id={componentId} propName="seeAllLabel" value={seeAllLabel} tag="span" />
                </button>
              </div>

              <div className="services-grid" style={{ display: "grid", gridTemplateColumns: `var(--services-cols, repeat(${columnsCount}, 1fr))`, gap: 24 }}>
                <div className="service-card">
                  <div className="service-icon-wrapper"><i className={`fa-solid ${service1Icon}`} /></div>
                  <h3 className="service-title">
                    <InlineText id={componentId} propName="service1Title" value={service1Title} tag="span" />
                  </h3>
                  <p className="service-desc">
                    <InlineText id={componentId} propName="service1Desc" value={service1Desc} tag="span" multiline />
                  </p>
                  <button className="service-btn open-booking-modal">See Details â†’</button>
                </div>

                <div className="service-card">
                  <div className="service-icon-wrapper"><i className={`fa-solid ${service2Icon}`} /></div>
                  <h3 className="service-title">
                    <InlineText id={componentId} propName="service2Title" value={service2Title} tag="span" />
                  </h3>
                  <p className="service-desc">
                    <InlineText id={componentId} propName="service2Desc" value={service2Desc} tag="span" multiline />
                  </p>
                  <button className="service-btn open-booking-modal">See Details â†’</button>
                </div>

                <div className="service-card">
                  <div className="service-icon-wrapper"><i className={`fa-solid ${service3Icon}`} /></div>
                  <h3 className="service-title">
                    <InlineText id={componentId} propName="service3Title" value={service3Title} tag="span" />
                  </h3>
                  <p className="service-desc">
                    <InlineText id={componentId} propName="service3Desc" value={service3Desc} tag="span" multiline />
                  </p>
                  <button className="service-btn open-booking-modal">See Details â†’</button>
                </div>

                <div className="service-card">
                  <div className="service-icon-wrapper"><i className={`fa-solid ${service4Icon}`} /></div>
                  <h3 className="service-title">
                    <InlineText id={componentId} propName="service4Title" value={service4Title} tag="span" />
                  </h3>
                  <p className="service-desc">
                    <InlineText id={componentId} propName="service4Desc" value={service4Desc} tag="span" multiline />
                  </p>
                  <button className="service-btn open-booking-modal">See Details â†’</button>
                </div>
              </div>
            </div>
          </section>
        );
      },
    },

    ServicesList: {
      label: "Services (Horizontal List)",
      fields: {
        title: { type: "text", label: "Title" },
        service1Name: { type: "text", label: "Service 1 Name" },
        service1Price: { type: "text", label: "Service 1 Price" },
        service2Name: { type: "text", label: "Service 2 Name" },
        service2Price: { type: "text", label: "Service 2 Price" },
        service3Name: { type: "text", label: "Service 3 Name" },
        service3Price: { type: "text", label: "Service 3 Price" },
      },
      defaultProps: {
        title: "Featured Pet Care Packages",
        service1Name: "Full Grooming & Spa Package",
        service1Price: "$45",
        service2Name: "Comprehensive Annual Vaccination",
        service2Price: "$60",
        service3Name: "Dental Checkup & Teeth Cleaning",
        service3Price: "$85",
      },
      render: ({ title = "", service1Name = "", service1Price = "", service2Name = "", service2Price = "", service3Name = "", service3Price = "", puck, id }: Partial<{
        title: string;
        service1Name: string;
        service1Price: string;
        service2Name: string;
        service2Price: string;
        service3Name: string;
        service3Price: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <section className="section" style={{ background: "var(--theme-surface, #ffffff)", padding: "70px 0" }}>
            <div className="container" style={{ maxWidth: 900 }}>
              <h2 className="section-title" style={{ textAlign: "center", marginBottom: 40, color: "var(--theme-text, inherit)" }}>
                <InlineText id={componentId} propName="title" value={title} tag="span" />
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 28px", background: "var(--theme-background, var(--bg-cream))", borderRadius: "20px" }}>
                  <div>
                    <h4 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--theme-text, var(--dark-brown))" }}>
                      <InlineText id={componentId} propName="service1Name" value={service1Name} tag="span" />
                    </h4>
                    <span style={{ fontSize: "0.85rem", color: "var(--theme-text-muted, var(--text-muted))" }}>Includes bath, nail trim, ear cleaning & fur styling</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--theme-primary, var(--primary-gold))" }}>
                      <InlineText id={componentId} propName="service1Price" value={service1Price} tag="span" />
                    </span>
                    <button className="btn btn-primary open-booking-modal" style={{ padding: "10px 20px" }}>Book</button>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 28px", background: "var(--theme-background, var(--bg-cream))", borderRadius: "20px" }}>
                  <div>
                    <h4 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--theme-text, var(--dark-brown))" }}>
                      <InlineText id={componentId} propName="service2Name" value={service2Name} tag="span" />
                    </h4>
                    <span style={{ fontSize: "0.85rem", color: "var(--theme-text-muted, var(--text-muted))" }}>Core vaccines + health report card</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--theme-primary, var(--primary-gold))" }}>
                      <InlineText id={componentId} propName="service2Price" value={service2Price} tag="span" />
                    </span>
                    <button className="btn btn-primary open-booking-modal" style={{ padding: "10px 20px" }}>Book</button>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 28px", background: "var(--theme-background, var(--bg-cream))", borderRadius: "20px" }}>
                  <div>
                    <h4 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--theme-text, var(--dark-brown))" }}>
                      <InlineText id={componentId} propName="service3Name" value={service3Name} tag="span" />
                    </h4>
                    <span style={{ fontSize: "0.85rem", color: "var(--theme-text-muted, var(--text-muted))" }}>Ultrasonic scaling & polishing for healthy gums</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--theme-primary, var(--primary-gold))" }}>
                      <InlineText id={componentId} propName="service3Price" value={service3Price} tag="span" />
                    </span>
                    <button className="btn btn-primary open-booking-modal" style={{ padding: "10px 20px" }}>Book</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      },
    },

    ServicesCardsExpanded: {
      label: "Services (Cards Expanded)",
      fields: {
        title: { type: "text", label: "Section Title" },
        card1Title: { type: "text", label: "Card 1 Title" },
        card1Price: { type: "text", label: "Card 1 Price" },
        card2Title: { type: "text", label: "Card 2 Title" },
        card2Price: { type: "text", label: "Card 2 Price" },
        card3Title: { type: "text", label: "Card 3 Title" },
        card3Price: { type: "text", label: "Card 3 Price" },
      },
      defaultProps: {
        title: "Medical & Surgical Services",
        card1Title: "General Consultation",
        card1Price: "$30 / session",
        card2Title: "Surgical Operations",
        card2Price: "Starting from $150",
        card3Title: "Pet Emergency Care",
        card3Price: "$80 / intake",
      },
      render: ({ title = "", card1Title = "", card1Price = "", card2Title = "", card2Price = "", card3Title = "", card3Price = "", puck, id }: Partial<{
        title: string;
        card1Title: string;
        card1Price: string;
        card2Title: string;
        card2Price: string;
        card3Title: string;
        card3Price: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <section className="section" style={{ background: "var(--theme-background, var(--bg-cream))", padding: "80px 0" }}>
            <div className="container">
              <h2 className="section-title" style={{ textAlign: "center", marginBottom: 50, color: "var(--theme-text, inherit)" }}>
                <InlineText id={componentId} propName="title" value={title} tag="span" />
              </h2>
              <div className="services-cards-grid" style={{ display: "grid", gridTemplateColumns: "var(--services-cards-cols, repeat(3, 1fr))", gap: 30 }}>
                <div style={{ background: "var(--theme-surface, #ffffff)", padding: 32, borderRadius: "28px", border: "1px solid var(--theme-border, var(--border-dashed))", boxShadow: "var(--shadow-sm)" }}>
                  <i className="fa-solid fa-stethoscope" style={{ fontSize: "2.5rem", color: "var(--theme-primary, var(--primary-gold))", marginBottom: 16 }} />
                  <h3 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: 8, color: "var(--theme-text, var(--dark-brown))" }}>
                    <InlineText id={componentId} propName="card1Title" value={card1Title} tag="span" />
                  </h3>
                  <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--theme-primary, var(--primary-gold))", marginBottom: 16 }}>
                    <InlineText id={componentId} propName="card1Price" value={card1Price} tag="span" />
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "var(--theme-text-muted, var(--text-muted))", lineHeight: 1.5, marginBottom: 20 }}>Comprehensive physical examination for early illness detection.</p>
                  <button className="btn btn-outline open-booking-modal" style={{ width: "100%" }}>Select Package</button>
                </div>

                <div style={{ background: "var(--theme-surface, #ffffff)", padding: 32, borderRadius: "28px", border: "2px solid var(--theme-primary, var(--primary-gold))", boxShadow: "var(--shadow-md)", position: "relative" }}>
                  <span style={{ position: "absolute", top: -12, right: 24, background: "var(--theme-primary, var(--primary-gold))", color: "var(--theme-button-text, #fff)", padding: "4px 14px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 800 }}>MOST POPULAR</span>
                  <i className="fa-solid fa-notes-medical" style={{ fontSize: "2.5rem", color: "var(--theme-primary, var(--primary-gold))", marginBottom: 16 }} />
                  <h3 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: 8, color: "var(--theme-text, var(--dark-brown))" }}>
                    <InlineText id={componentId} propName="card2Title" value={card2Title} tag="span" />
                  </h3>
                  <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--theme-primary, var(--primary-gold))", marginBottom: 16 }}>
                    <InlineText id={componentId} propName="card2Price" value={card2Price} tag="span" />
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "var(--theme-text-muted, var(--text-muted))", lineHeight: 1.5, marginBottom: 20 }}>Soft tissue & orthopedic surgeries with full anesthesia monitoring.</p>
                  <button className="btn btn-primary open-booking-modal" style={{ width: "100%" }}>Select Package</button>
                </div>

                <div style={{ background: "var(--theme-surface, #ffffff)", padding: 32, borderRadius: "28px", border: "1px solid var(--theme-border, var(--border-dashed))", boxShadow: "var(--shadow-sm)" }}>
                  <i className="fa-solid fa-truck-medical" style={{ fontSize: "2.5rem", color: "var(--theme-primary, var(--primary-gold))", marginBottom: 16 }} />
                  <h3 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: 8, color: "var(--theme-text, var(--dark-brown))" }}>
                    <InlineText id={componentId} propName="card3Title" value={card3Title} tag="span" />
                  </h3>
                  <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--theme-primary, var(--primary-gold))", marginBottom: 16 }}>
                    <InlineText id={componentId} propName="card3Price" value={card3Price} tag="span" />
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "var(--theme-text-muted, var(--text-muted))", lineHeight: 1.5, marginBottom: 20 }}>Immediate critical care and triage for trauma or severe illness.</p>
                  <button className="btn btn-outline open-booking-modal" style={{ width: "100%" }}>Select Package</button>
                </div>
              </div>
            </div>
          </section>
        );
      },
    },
};


