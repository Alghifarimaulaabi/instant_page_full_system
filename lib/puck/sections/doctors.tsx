import type { Config } from "@puckeditor/core";

export const doctorsSections: Config["components"] = {
    DoctorsSection: {
      label: "Doctors (Original 3 Cards)",
      fields: {
        titleHtml: { type: "textarea", label: "Title (HTML)" },
        doctor1Img: { type: "text", label: "Doctor 1 Image URL" },
        doctor1Name: { type: "text", label: "Doctor 1 Name" },
        doctor1Role: { type: "text", label: "Doctor 1 Role" },
        doctor2Img: { type: "text", label: "Doctor 2 Image URL" },
        doctor2Name: { type: "text", label: "Doctor 2 Name" },
        doctor2Role: { type: "text", label: "Doctor 2 Role" },
        doctor3Img: { type: "text", label: "Doctor 3 Image URL" },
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
        titleHtml,
        doctor1Img,
        doctor1Name,
        doctor1Role,
        doctor2Img,
        doctor2Name,
        doctor2Role,
        doctor3Img,
        doctor3Name,
        doctor3Role,
        teamLink,
        seeAllLabel,
      }) => (
        <section className="section doctors-section" id="doctors">
          <div className="container">
            <div className="doctors-header">
              <h2 className="section-title" dangerouslySetInnerHTML={{ __html: titleHtml }} />
            </div>

            <div className="doctors-grid">
              <div className="doctor-card">
                <div className="doctor-img-frame">
                  <img src={doctor1Img} alt={doctor1Name} className="doctor-img" />
                </div>
                <h3 className="doctor-name">{doctor1Name}</h3>
                <p className="doctor-role">{doctor1Role}</p>
              </div>

              <div className="doctor-card">
                <div className="doctor-img-frame">
                  <img src={doctor2Img} alt={doctor2Name} className="doctor-img" />
                </div>
                <h3 className="doctor-name">{doctor2Name}</h3>
                <p className="doctor-role">{doctor2Role}</p>
              </div>

              <div className="doctor-card">
                <div className="doctor-img-frame">
                  <img src={doctor3Img} alt={doctor3Name} className="doctor-img" />
                </div>
                <h3 className="doctor-name">{doctor3Name}</h3>
                <p className="doctor-role">{doctor3Role}</p>
              </div>
            </div>

            <div className="doctors-footer-actions">
              <a href="#doctors" className="doctors-link">{teamLink}</a>
              <button className="btn btn-primary">{seeAllLabel}</button>
            </div>
          </div>
        </section>
      ),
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
      render: ({ title, doc1Name, doc1Badge, doc2Name, doc2Badge, doc3Name, doc3Badge, doc4Name, doc4Badge }) => (
        <section className="section" style={{ background: "var(--bg-cream)", padding: "80px 0" }}>
          <div className="container">
            <h2 className="section-title" style={{ textAlign: "center", marginBottom: 50 }}>{title}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
              <div style={{ background: "#ffffff", padding: 24, borderRadius: "24px", textAlign: "center" }}>
                <img src="/assets/doctor1.png" alt={doc1Name} style={{ height: 220, objectFit: "contain", margin: "0 auto 16px" }} />
                <span style={{ background: "var(--primary-gold-light)", color: "var(--primary-gold)", padding: "4px 12px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 800 }}>{doc1Badge}</span>
                <h4 style={{ fontSize: "1.15rem", fontWeight: 800, marginTop: 8, color: "var(--dark-brown)" }}>{doc1Name}</h4>
              </div>

              <div style={{ background: "#ffffff", padding: 24, borderRadius: "24px", textAlign: "center" }}>
                <img src="/assets/doctor2.png" alt={doc2Name} style={{ height: 220, objectFit: "contain", margin: "0 auto 16px" }} />
                <span style={{ background: "var(--primary-gold-light)", color: "var(--primary-gold)", padding: "4px 12px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 800 }}>{doc2Badge}</span>
                <h4 style={{ fontSize: "1.15rem", fontWeight: 800, marginTop: 8, color: "var(--dark-brown)" }}>{doc2Name}</h4>
              </div>

              <div style={{ background: "#ffffff", padding: 24, borderRadius: "24px", textAlign: "center" }}>
                <img src="/assets/doctor.png" alt={doc3Name} style={{ height: 220, objectFit: "contain", margin: "0 auto 16px" }} />
                <span style={{ background: "var(--primary-gold-light)", color: "var(--primary-gold)", padding: "4px 12px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 800 }}>{doc3Badge}</span>
                <h4 style={{ fontSize: "1.15rem", fontWeight: 800, marginTop: 8, color: "var(--dark-brown)" }}>{doc3Name}</h4>
              </div>

              <div style={{ background: "#ffffff", padding: 24, borderRadius: "24px", textAlign: "center" }}>
                <img src="/assets/doctor1.png" alt={doc4Name} style={{ height: 220, objectFit: "contain", margin: "0 auto 16px" }} />
                <span style={{ background: "var(--primary-gold-light)", color: "var(--primary-gold)", padding: "4px 12px", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 800 }}>{doc4Badge}</span>
                <h4 style={{ fontSize: "1.15rem", fontWeight: 800, marginTop: 8, color: "var(--dark-brown)" }}>{doc4Name}</h4>
              </div>
            </div>
          </div>
        </section>
      ),
    },
};
