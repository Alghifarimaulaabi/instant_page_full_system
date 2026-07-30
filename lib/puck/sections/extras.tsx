import type { Config } from "@puckeditor/core";

export const extrasSections: Config["components"] = {
    TestimonialsSection: {
      label: "Testimonials / Reviews",
      fields: {
        title: { type: "text", label: "Section Title" },
        quote1: { type: "textarea", label: "Review 1" },
        name1: { type: "text", label: "Reviewer 1 Name" },
        pet1: { type: "text", label: "Pet 1 Type" },
        quote2: { type: "textarea", label: "Review 2" },
        name2: { type: "text", label: "Reviewer 2 Name" },
        pet2: { type: "text", label: "Pet 2 Type" },
      },
      defaultProps: {
        title: "Loved By Pet Parents Everywhere",
        quote1: "Dr. Dario saved my cat Milo during an emergency obstruction surgery. The care and kindness from the team was remarkable!",
        name1: "Jessica Taylor",
        pet1: "Owner of Milo (Cat)",
        quote2: "The best pet grooming service in town! My Golden Retriever Luna always comes home super clean, happy, and smelling great.",
        name2: "David Miller",
        pet2: "Owner of Luna (Dog)",
      },
      render: ({ title, quote1, name1, pet1, quote2, name2, pet2 }) => (
        <section className="section" style={{ background: "#ffffff", padding: "80px 0" }}>
          <div className="container">
            <h2 className="section-title" style={{ textAlign: "center", marginBottom: 50 }}>{title}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
              <div style={{ background: "var(--bg-cream)", padding: 32, borderRadius: "28px", border: "1px dashed var(--border-dashed)" }}>
                <div className="stars" style={{ marginBottom: 14 }}>
                  <i className="fa-solid fa-star" /><i className="fa-solid fa-star" /><i className="fa-solid fa-star" /><i className="fa-solid fa-star" /><i className="fa-solid fa-star" />
                </div>
                <p style={{ fontSize: "1rem", color: "var(--dark-brown)", fontStyle: "italic", lineHeight: 1.6, marginBottom: 20 }}>"{quote1}"</p>
                <div>
                  <h4 style={{ fontWeight: 800, color: "var(--dark-brown)" }}>{name1}</h4>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{pet1}</span>
                </div>
              </div>

              <div style={{ background: "var(--bg-cream)", padding: 32, borderRadius: "28px", border: "1px dashed var(--border-dashed)" }}>
                <div className="stars" style={{ marginBottom: 14 }}>
                  <i className="fa-solid fa-star" /><i className="fa-solid fa-star" /><i className="fa-solid fa-star" /><i className="fa-solid fa-star" /><i className="fa-solid fa-star" />
                </div>
                <p style={{ fontSize: "1rem", color: "var(--dark-brown)", fontStyle: "italic", lineHeight: 1.6, marginBottom: 20 }}>"{quote2}"</p>
                <div>
                  <h4 style={{ fontWeight: 800, color: "var(--dark-brown)" }}>{name2}</h4>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{pet2}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      ),
    },

    FAQSection: {
      label: "FAQ Accordion",
      fields: {
        title: { type: "text", label: "Title" },
        q1: { type: "text", label: "Question 1" },
        a1: { type: "textarea", label: "Answer 1" },
        q2: { type: "text", label: "Question 2" },
        a2: { type: "textarea", label: "Answer 2" },
        q3: { type: "text", label: "Question 3" },
        a3: { type: "textarea", label: "Answer 3" },
      },
      defaultProps: {
        title: "Frequently Asked Questions",
        q1: "How often should I bring my pet for a routine checkup?",
        a1: "We recommend annual checkups for adult pets and bi-annual checkups for senior pets (ages 7+) to detect any health issues early.",
        q2: "Do I need to book an appointment before visiting?",
        a2: "Walk-ins are welcome for emergencies, but booking an appointment online ensures minimal wait time for routine consultations.",
        q3: "What vaccinations does my new puppy or kitten need?",
        a3: "Puppies and kittens require a series of core vaccinations starting at 6-8 weeks of age, followed by booster shots.",
      },
      render: ({ title, q1, a1, q2, a2, q3, a3 }) => (
        <section className="section" style={{ background: "var(--bg-cream-darker)", padding: "80px 0" }}>
          <div className="container" style={{ maxWidth: 800 }}>
            <h2 className="section-title" style={{ textAlign: "center", marginBottom: 40 }}>{title}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ background: "#ffffff", padding: 24, borderRadius: "20px", boxShadow: "var(--shadow-sm)" }}>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--dark-brown)", marginBottom: 8 }}>
                  <i className="fa-solid fa-circle-question" style={{ color: "var(--primary-gold)", marginRight: 10 }} />
                  {q1}
                </h4>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.5, paddingLeft: 28 }}>{a1}</p>
              </div>

              <div style={{ background: "#ffffff", padding: 24, borderRadius: "20px", boxShadow: "var(--shadow-sm)" }}>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--dark-brown)", marginBottom: 8 }}>
                  <i className="fa-solid fa-circle-question" style={{ color: "var(--primary-gold)", marginRight: 10 }} />
                  {q2}
                </h4>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.5, paddingLeft: 28 }}>{a2}</p>
              </div>

              <div style={{ background: "#ffffff", padding: 24, borderRadius: "20px", boxShadow: "var(--shadow-sm)" }}>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--dark-brown)", marginBottom: 8 }}>
                  <i className="fa-solid fa-circle-question" style={{ color: "var(--primary-gold)", marginRight: 10 }} />
                  {q3}
                </h4>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.5, paddingLeft: 28 }}>{a3}</p>
              </div>
            </div>
          </div>
        </section>
      ),
    },

    TickerRibbon: {
      label: "Ticker Banner Marquee",
      fields: {
        text: { type: "text", label: "Ticker Text" },
      },
      defaultProps: {
        text: "BOOK FOR ONLINE APPOINTMENT",
      },
      render: ({ text }) => (
        <div className="ticker-ribbon">
          <div className="ticker-track">
            <div className="ticker-item">
              <span>{text}</span> <span className="star">✦</span>
              <span>{text}</span> <span className="star">✦</span>
              <span>{text}</span> <span className="star">✦</span>
              <span>{text}</span> <span className="star">✦</span>
            </div>
            <div className="ticker-item">
              <span>{text}</span> <span className="star">✦</span>
              <span>{text}</span> <span className="star">✦</span>
              <span>{text}</span> <span className="star">✦</span>
              <span>{text}</span> <span className="star">✦</span>
            </div>
          </div>
        </div>
      ),
    },
};
