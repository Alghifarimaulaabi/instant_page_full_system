import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { sanitizeInlineHtml } from "@/lib/puckeditor/sanitize";


export const doctorsSections: Config["components"] = {
    DoctorsSection: {
      label: "Doctors (Original 3 Cards)",
      fields: {
        titleHtml: { type: "textarea", label: "Title (HTML)" },
        doctor1Img: imageField("Foto Dokter 1"),
        doctor1Name: { type: "text", label: "Doctor 1 Name" },
        doctor1Role: { type: "text", label: "Doctor 1 Role" },
        doctor2Img: imageField("Foto Dokter 2"),
        doctor2Name: { type: "text", label: "Doctor 2 Name" },
        doctor2Role: { type: "text", label: "Doctor 2 Role" },
        doctor3Img: imageField("Foto Dokter 3"),
        doctor3Name: { type: "text", label: "Doctor 3 Name" },
        doctor3Role: { type: "text", label: "Doctor 3 Role" },
        teamLink: { type: "text", label: "Team Link Text" },
        seeAllLabel: { type: "text", label: "See All Button Text" },
      },
      defaultProps: {
        titleHtml: "Meet Our Expertise<br>Pet Doctors",
        doctor1Img: "/assets/doctor1.png",
        doctor1Name: "Dr. Dario Anda",
        doctor1Role: "Veterinary Technician",
        doctor2Img: "/assets/doctor2.png",
        doctor2Name: "Dr. Maria Ken",
        doctor2Role: "Medicine Specialist",
        doctor3Img: "/assets/doctor.png",
        doctor3Name: "Dr. Jacobs Sam",
        doctor3Role: "Food Technician",
        teamLink: "Our Valuable Doctors Team",
        seeAllLabel: "See All Doctors →",
      },
      render: ({
        titleHtml = "",
        doctor1Img = "",
        doctor1Name = "",
        doctor1Role = "",
        doctor2Img = "",
        doctor2Name = "",
        doctor2Role = "",
        doctor3Img = "",
        doctor3Name = "",
        doctor3Role = "",
        teamLink = "",
        seeAllLabel = "",
        puck,
        id,
      }: Partial<{
        titleHtml: string;
        doctor1Img: string;
        doctor1Name: string;
        doctor1Role: string;
        doctor2Img: string;
        doctor2Name: string;
        doctor2Role: string;
        doctor3Img: string;
        doctor3Name: string;
        doctor3Role: string;
        teamLink: string;
        seeAllLabel: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <section className="section doctors-section" id="doctors">
            <div className="container">
              <div className="doctors-header">
                <h2 className="section-title" dangerouslySetInnerHTML={{ __html: sanitizeInlineHtml(titleHtml) }} />
              </div>

              <div className="doctors-grid">
                <div className="doctor-card">
                  <div className="doctor-img-frame">
                    <InlineImage id={componentId} propName="doctor1Img" src={doctor1Img} alt={doctor1Name} className="doctor-img" />
                  </div>
                  <h3 className="doctor-name">
                    <InlineText id={componentId} propName="doctor1Name" value={doctor1Name} tag="span" />
                  </h3>
                  <p className="doctor-role">
                    <InlineText id={componentId} propName="doctor1Role" value={doctor1Role} tag="span" />
                  </p>
                </div>

                <div className="doctor-card">
                  <div className="doctor-img-frame">
                    <InlineImage id={componentId} propName="doctor2Img" src={doctor2Img} alt={doctor2Name} className="doctor-img" />
                  </div>
                  <h3 className="doctor-name">
                    <InlineText id={componentId} propName="doctor2Name" value={doctor2Name} tag="span" />
                  </h3>
                  <p className="doctor-role">
                    <InlineText id={componentId} propName="doctor2Role" value={doctor2Role} tag="span" />
                  </p>
                </div>

                <div className="doctor-card">
                  <div className="doctor-img-frame">
                    <InlineImage id={componentId} propName="doctor3Img" src={doctor3Img} alt={doctor3Name} className="doctor-img" />
                  </div>
                  <h3 className="doctor-name">
                    <InlineText id={componentId} propName="doctor3Name" value={doctor3Name} tag="span" />
                  </h3>
                  <p className="doctor-role">
                    <InlineText id={componentId} propName="doctor3Role" value={doctor3Role} tag="span" />
                  </p>
                </div>
              </div>

              <div className="doctors-footer-actions">
                <a href="#doctors" className="doctors-link">
                  <InlineText id={componentId} propName="teamLink" value={teamLink} tag="span" />
                </a>
                <button className="btn btn-primary">
                  <InlineText id={componentId} propName="seeAllLabel" value={seeAllLabel} tag="span" />
                </button>
              </div>
            </div>
          </section>
        );
      },
    },

    DoctorsGrid: {
      label: "Doctors (4 Grid Badges)",
      fields: {
        title: { type: "text", label: "Title" },
        doc1Name: { type: "text", label: "Doc 1 Name" },
        doc1Badge: { type: "text", label: "Doc 1 Badge" },
        doc2Name: { type: "text", label: "Doc 2 Name" },
        doc2Badge: { type: "text", label: "Doc 2 Badge" },
        doc3Name: { type: "text", label: "Doc 3 Name" },
        doc3Badge: { type: "text", label: "Doc 3 Badge" },
        doc4Name: { type: "text", label: "Doc 4 Name" },
        doc4Badge: { type: "text", label: "Doc 4 Badge" },
      },
      defaultProps: {
        title: "Our Medical Specialists",
        doc1Name: "Dr. Dario Anda",
        doc1Badge: "Chief Surgeon",
        doc2Name: "Dr. Maria Ken",
        doc2Badge: "Cardiology Specialist",
        doc3Name: "Dr. Jacobs Sam",
        doc3Badge: "Dentistry & Hygiene",
        doc4Name: "Dr. Sarah Jenkins",
        doc4Badge: "Feline Specialist",
      },
      render: ({ title = "", doc1Name = "", doc1Badge = "", doc2Name = "", doc2Badge = "", doc3Name = "", doc3Badge = "", doc4Name = "", doc4Badge = "", puck, id }: Partial<{
        title: string;
        doc1Name: string;
        doc1Badge: string;
        doc2Name: string;
        doc2Badge: string;
        doc3Name: string;
        doc3Badge: string;
        doc4Name: string;
        doc4Badge: string;
        puck?: { id?: string; isEditing?: boolean };
        id?: string;
      }>) => {
        const componentId = id || puck?.id;
        return (
          <section className="section" style={{ background: "var(--bg-cream)", padding: "80px 0" }}>
            <div className="container">
              <h2 className="section-title" style={{ textAlign: "center", marginBottom: 50 }}>
                <InlineText id={componentId} propName="title" value={title} tag="span" />
              </h2>
              <div className="doctors-grid" style={{ display: "grid", gridTemplateColumns: "var(--doctors-cols, repeat(4, 1fr))", gap: 24 }}>
                <div style={{ background: "#ffffff", padding: 24, borderRadius: "24px", textAlign: "center" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async" src="/assets/doctor1.png" alt={doc1Name} style={{ height: 220, objectFit: "contain", margin: "0 auto 16px" }} />
                  <span style={{ background: "var(--primary-gold-light)", color: "var(--primary-gold)", padding: "4px 12px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 800 }}>
                    <InlineText id={componentId} propName="doc1Badge" value={doc1Badge} tag="span" />
                  </span>
                  <h4 style={{ fontSize: "1.15rem", fontWeight: 800, marginTop: 8, color: "var(--dark-brown)" }}>
                    <InlineText id={componentId} propName="doc1Name" value={doc1Name} tag="span" />
                  </h4>
                </div>

                <div style={{ background: "#ffffff", padding: 24, borderRadius: "24px", textAlign: "center" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async" src="/assets/doctor2.png" alt={doc2Name} style={{ height: 220, objectFit: "contain", margin: "0 auto 16px" }} />
                  <span style={{ background: "var(--primary-gold-light)", color: "var(--primary-gold)", padding: "4px 12px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 800 }}>
                    <InlineText id={componentId} propName="doc2Badge" value={doc2Badge} tag="span" />
                  </span>
                  <h4 style={{ fontSize: "1.15rem", fontWeight: 800, marginTop: 8, color: "var(--dark-brown)" }}>
                    <InlineText id={componentId} propName="doc2Name" value={doc2Name} tag="span" />
                  </h4>
                </div>

                <div style={{ background: "#ffffff", padding: 24, borderRadius: "24px", textAlign: "center" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async" src="/assets/doctor.png" alt={doc3Name} style={{ height: 220, objectFit: "contain", margin: "0 auto 16px" }} />
                  <span style={{ background: "var(--primary-gold-light)", color: "var(--primary-gold)", padding: "4px 12px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 800 }}>
                    <InlineText id={componentId} propName="doc3Badge" value={doc3Badge} tag="span" />
                  </span>
                  <h4 style={{ fontSize: "1.15rem", fontWeight: 800, marginTop: 8, color: "var(--dark-brown)" }}>
                    <InlineText id={componentId} propName="doc3Name" value={doc3Name} tag="span" />
                  </h4>
                </div>

                <div style={{ background: "#ffffff", padding: 24, borderRadius: "24px", textAlign: "center" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async" src="/assets/doctor1.png" alt={doc4Name} style={{ height: 220, objectFit: "contain", margin: "0 auto 16px" }} />
                  <span style={{ background: "var(--primary-gold-light)", color: "var(--primary-gold)", padding: "4px 12px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 800 }}>
                    <InlineText id={componentId} propName="doc4Badge" value={doc4Badge} tag="span" />
                  </span>
                  <h4 style={{ fontSize: "1.15rem", fontWeight: 800, marginTop: 8, color: "var(--dark-brown)" }}>
                    <InlineText id={componentId} propName="doc4Name" value={doc4Name} tag="span" />
                  </h4>
                </div>
              </div>
            </div>
          </section>
        );
      },
    },
};


