import type { Config } from "@puckeditor/core";

export const layoutSections: Config["components"] = {
    Header: {
      label: "Header (Original)",
      fields: {
        logoText: { type: "text", label: "Logo Text" },
        navLink1: { type: "text", label: "Nav 1 Label" },
        navLink1Href: { type: "text", label: "Nav 1 URL" },
        navLink2: { type: "text", label: "Nav 2 Label" },
        navLink2Href: { type: "text", label: "Nav 2 URL" },
        navLink3: { type: "text", label: "Nav 3 Label" },
        navLink3Href: { type: "text", label: "Nav 3 URL" },
        navLink4: { type: "text", label: "Nav 4 Label" },
        navLink4Href: { type: "text", label: "Nav 4 URL" },
        navLink5: { type: "text", label: "Nav 5 Label" },
        navLink5Href: { type: "text", label: "Nav 5 URL" },
        contactLabel: { type: "text", label: "Contact Button Text" },
        cartBadgeCount: { type: "text", label: "Cart Badge Count" },
      },
      defaultProps: {
        logoText: "VetPet",
        navLink1: "Home",
        navLink1Href: "#home",
        navLink2: "Shop",
        navLink2Href: "#services",
        navLink3: "Blog",
        navLink3Href: "#why-us",
        navLink4: "Service",
        navLink4Href: "#services",
        navLink5: "Pages",
        navLink5Href: "#doctors",
        contactLabel: "Contact Us",
        cartBadgeCount: "1",
      },
      render: ({
        logoText,
        navLink1,
        navLink1Href,
        navLink2,
        navLink2Href,
        navLink3,
        navLink3Href,
        navLink4,
        navLink4Href,
        navLink5,
        navLink5Href,
        contactLabel,
        cartBadgeCount,
      }) => (
        <header className="header" id="header">
          <div className="container navbar">
            <a href="#" className="logo" id="site-logo">
              <div className="logo-paw">
                <i className="fa-solid fa-paw" />
              </div>
              <span>{logoText}</span>
            </a>

            <ul className="nav-links" id="nav-menu">
              <li><a href={navLink1Href} className="nav-link active">{navLink1}</a></li>
              <li><a href={navLink2Href} className="nav-link">{navLink2}</a></li>
              <li><a href={navLink3Href} className="nav-link">{navLink3}</a></li>
              <li><a href={navLink4Href} className="nav-link">{navLink4}</a></li>
              <li><a href={navLink5Href} className="nav-link">{navLink5}</a></li>
            </ul>

            <div className="nav-actions">
              <button className="btn btn-primary open-booking-modal" id="contact-btn">
                {contactLabel}
              </button>

              <button className="icon-btn" id="cart-btn" aria-label="Keranjang">
                <i className="fa-solid fa-cart-shopping" />
                <span className="cart-badge">{cartBadgeCount}</span>
              </button>

              <button className="icon-btn" id="search-btn" aria-label="Cari">
                <i className="fa-solid fa-magnifying-glass" />
              </button>
            </div>
          </div>
        </header>
      ),
    },

    HeaderCentered: {
      label: "Header (Centered TopBar)",
      fields: {
        phoneText: { type: "text", label: "TopBar Phone" },
        hoursText: { type: "text", label: "TopBar Hours" },
        logoText: { type: "text", label: "Logo Text" },
        link1: { type: "text", label: "Left Link 1" },
        link2: { type: "text", label: "Left Link 2" },
        link3: { type: "text", label: "Right Link 1" },
        link4: { type: "text", label: "Right Link 2" },
        ctaText: { type: "text", label: "CTA Text" },
      },
      defaultProps: {
        phoneText: "+00 123 456 78 44",
        hoursText: "Mon-Sat: 8:00 AM - 9:00 PM",
        logoText: "VetPet Clinic",
        link1: "Home",
        link2: "Services",
        link3: "Doctors",
        link4: "Contact Us",
        ctaText: "Emergency Call",
      },
      render: ({ phoneText, hoursText, logoText, link1, link2, link3, link4, ctaText }) => (
        <header className="header-centered-wrapper">
          <div style={{ background: "var(--dark-brown)", color: "#fff", padding: "8px 0", fontSize: "0.85rem" }}>
            <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><i className="fa-solid fa-phone" style={{ marginRight: 6, color: "var(--primary-gold)" }} />{phoneText}</div>
              <div><i className="fa-solid fa-clock" style={{ marginRight: 6, color: "var(--primary-gold)" }} />{hoursText}</div>
            </div>
          </div>
          <div className="header" style={{ position: "relative" }}>
            <div className="container navbar" style={{ justifyContent: "space-between" }}>
              <ul className="nav-links" style={{ display: "flex", gap: 24 }}>
                <li><a href="#" className="nav-link active">{link1}</a></li>
                <li><a href="#services" className="nav-link">{link2}</a></li>
              </ul>
              <a href="#" className="logo">
                <div className="logo-paw"><i className="fa-solid fa-paw" /></div>
                <span>{logoText}</span>
              </a>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <ul className="nav-links" style={{ display: "flex", gap: 24 }}>
                  <li><a href="#doctors" className="nav-link">{link3}</a></li>
                  <li><a href="#contact" className="nav-link">{link4}</a></li>
                </ul>
                <button className="btn btn-outline open-booking-modal">{ctaText}</button>
              </div>
            </div>
          </div>
        </header>
      ),
    },

    FooterSection: {
      label: "Footer (Original 4-Column)",
      fields: {
        logoText: { type: "text", label: "Logo Text" },
        address: { type: "textarea", label: "Address" },
        phone: { type: "text", label: "Phone Number" },
        email: { type: "text", label: "Email Address" },
        facebookUrl: { type: "text", label: "Facebook URL" },
        twitterUrl: { type: "text", label: "Twitter URL" },
        whatsappUrl: { type: "text", label: "WhatsApp URL" },
        instagramUrl: { type: "text", label: "Instagram URL" },
        youtubeUrl: { type: "text", label: "YouTube URL" },
        quickLinksTitle: { type: "text", label: "Quick Links Title" },
        link1Text: { type: "text", label: "Link 1 Text" },
        link2Text: { type: "text", label: "Link 2 Text" },
        link3Text: { type: "text", label: "Link 3 Text" },
        link4Text: { type: "text", label: "Link 4 Text" },
        link5Text: { type: "text", label: "Link 5 Text" },
        link6Text: { type: "text", label: "Link 6 Text" },
        openingHoursTitle: { type: "text", label: "Opening Hours Title" },
        mondayHours: { type: "text", label: "Monday Hours" },
        tuesdayHours: { type: "text", label: "Tuesday Hours" },
        thursdayHours: { type: "text", label: "Thursday Hours" },
        fridayHours: { type: "text", label: "Friday Hours" },
        saturdayHours: { type: "text", label: "Saturday Hours" },
        sundayHours: { type: "text", label: "Sunday Hours" },
        newsletterTitleHtml: { type: "textarea", label: "Newsletter Title (HTML)" },
        newsletterPlaceholder: { type: "text", label: "Newsletter Input Placeholder" },
        newsletterBtnText: { type: "text", label: "Newsletter Button Text" },
        copyright: { type: "text", label: "Copyright Text" },
      },
      defaultProps: {
        logoText: "VetPet",
        address: "555 A, East Manster Street, Ready Halley Neon, Uk 4512",
        phone: "+00 123 456 78 44",
        email: "SupportInfo@gmail.com",
        facebookUrl: "#",
        twitterUrl: "#",
        whatsappUrl: "#",
        instagramUrl: "#",
        youtubeUrl: "#",
        quickLinksTitle: "Quick Links",
        link1Text: "Animal Rescue",
        link2Text: "Humane Education",
        link3Text: "Animal Hospital",
        link4Text: "Street Animal Feeding",
        link5Text: "Homepage 01",
        link6Text: "Pricing Table",
        openingHoursTitle: "Opening Hours",
        mondayHours: "8.00 - 21.00",
        tuesdayHours: "8.00 - 21.00",
        thursdayHours: "8.00 - 21.00",
        fridayHours: "8.00 - 21.00",
        saturdayHours: "8.00 - 21.00",
        sundayHours: "8.00 - 21.00",
        newsletterTitleHtml: "Subscribe to our<br>newsletter",
        newsletterPlaceholder: "Type Your E-mail",
        newsletterBtnText: "Subscribe Now",
        copyright: "Copyright © 2025. All Rights Reserved.",
      },
      render: ({
        logoText,
        address,
        phone,
        email,
        facebookUrl,
        twitterUrl,
        whatsappUrl,
        instagramUrl,
        youtubeUrl,
        quickLinksTitle,
        link1Text,
        link2Text,
        link3Text,
        link4Text,
        link5Text,
        link6Text,
        openingHoursTitle,
        mondayHours,
        tuesdayHours,
        thursdayHours,
        fridayHours,
        saturdayHours,
        sundayHours,
        newsletterTitleHtml,
        newsletterPlaceholder,
        newsletterBtnText,
        copyright,
      }) => (
        <footer className="footer" id="contact">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-col-about">
                <a href="#" className="logo">
                  <div className="logo-paw"><i className="fa-solid fa-paw" /></div>
                  <span>{logoText}</span>
                </a>
                <p className="footer-address">{address}</p>
                <p className="footer-contact">{phone}</p>
                <p className="footer-contact">{email}</p>

                <div className="footer-socials">
                  <a href={facebookUrl} className="social-icon" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a>
                  <a href={twitterUrl} className="social-icon" aria-label="Twitter"><i className="fa-brands fa-twitter" /></a>
                  <a href={whatsappUrl} className="social-icon" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp" /></a>
                  <a href={instagramUrl} className="social-icon" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
                  <a href={youtubeUrl} className="social-icon" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
                </div>
              </div>

              <div>
                <h4 className="footer-col-title">{quickLinksTitle}</h4>
                <ul className="footer-links">
                  <li><a href="#">{link1Text}</a></li>
                  <li><a href="#">{link2Text}</a></li>
                  <li><a href="#">{link3Text}</a></li>
                  <li><a href="#">{link4Text}</a></li>
                  <li><a href="#">{link5Text}</a></li>
                  <li><a href="#">{link6Text}</a></li>
                </ul>
              </div>

              <div>
                <h4 className="footer-col-title">{openingHoursTitle}</h4>
                <ul className="opening-hours-list">
                  <li className="opening-hours-item"><span className="day">Monday</span> <span>{mondayHours}</span></li>
                  <li className="opening-hours-item"><span className="day">Tuesday</span> <span>{tuesdayHours}</span></li>
                  <li className="opening-hours-item"><span className="day">Thursday</span> <span>{thursdayHours}</span></li>
                  <li className="opening-hours-item"><span className="day">Friday</span> <span>{fridayHours}</span></li>
                  <li className="opening-hours-item"><span className="day">Saturday</span> <span>{saturdayHours}</span></li>
                  <li className="opening-hours-item"><span className="day">Sunday</span> <span>{sundayHours}</span></li>
                </ul>
              </div>

              <div>
                <div className="newsletter-box">
                  <h4 className="newsletter-title" dangerouslySetInnerHTML={{ __html: newsletterTitleHtml }} />
                  <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                    <input type="email" className="newsletter-input" placeholder={newsletterPlaceholder} required />
                    <button type="submit" className="newsletter-btn">{newsletterBtnText}</button>
                  </form>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <div className="footer-bottom-links">
                <a href="#">Support</a> / <a href="#">Terms &amp; Conditions</a> / <a href="#">Privacy Policy</a> / <a href="#">Career</a>
              </div>
              <div>{copyright}</div>
            </div>
          </div>
        </footer>
      ),
    },

    FooterMinimal: {
      label: "Footer (Minimalist)",
      fields: {
        logoText: { type: "text", label: "Logo Text" },
        tagline: { type: "text", label: "Tagline" },
        copyright: { type: "text", label: "Copyright" },
      },
      defaultProps: {
        logoText: "VetPet",
        tagline: "Providing world class healthcare for your pets since 2020.",
        copyright: "© 2025 VetPet. All rights reserved.",
      },
      render: ({ logoText, tagline, copyright }) => (
        <footer style={{ background: "var(--dark-footer)", color: "#fff", padding: "40px 0 20px" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <a href="#" className="logo" style={{ justifyContent: "center", marginBottom: 12 }}>
              <div className="logo-paw"><i className="fa-solid fa-paw" /></div>
              <span>{logoText}</span>
            </a>
            <p style={{ color: "#C2B6AE", fontSize: "0.95rem", marginBottom: 20 }}>{tagline}</p>
            <div className="footer-socials" style={{ justifyContent: "center", marginBottom: 24 }}>
              <a href="#" className="social-icon"><i className="fa-brands fa-facebook-f" /></a>
              <a href="#" className="social-icon"><i className="fa-brands fa-instagram" /></a>
              <a href="#" className="social-icon"><i className="fa-brands fa-whatsapp" /></a>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 16, fontSize: "0.85rem", color: "#8C7D75" }}>
              {copyright}
            </div>
          </div>
        </footer>
      ),
    },
};
