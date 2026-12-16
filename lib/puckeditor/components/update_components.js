/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const files = [
  'd:/PKL-BARA/instant_page_full_system/lib/puckeditor/components/vetcare/Navbar.tsx',
  'd:/PKL-BARA/instant_page_full_system/lib/puckeditor/components/vetcare/Hero.tsx',
  'd:/PKL-BARA/instant_page_full_system/lib/puckeditor/components/vetcare/About.tsx',
  'd:/PKL-BARA/instant_page_full_system/lib/puckeditor/components/vetcare/Doctors.tsx',
  'd:/PKL-BARA/instant_page_full_system/lib/puckeditor/components/vetcare/Footer.tsx',
  'd:/PKL-BARA/instant_page_full_system/lib/puckeditor/components/klinik-gigi/Hero.tsx',
  'd:/PKL-BARA/instant_page_full_system/lib/puckeditor/components/klinik-gigi/Services.tsx',
  'd:/PKL-BARA/instant_page_full_system/lib/puckeditor/components/klinik-gigi/Doctors.tsx',
  'd:/PKL-BARA/instant_page_full_system/lib/puckeditor/components/klinik-gigi/Footer.tsx'
];

// File 1: Navbar
let nav = fs.readFileSync(files[0], 'utf8');
nav = nav.replace('import type { Config } from "@puckeditor/core";', 'import type { Config } from "@puckeditor/core";\nimport { InlineText } from "../../../InlineText";');
nav = nav.replace('render: ({ logoText, navLinks = [], contactLabel, contactHref }: any) => {', 'render: ({ logoText, navLinks = [], contactLabel, contactHref, puck, id }: any) => {\n      const componentId = id || puck?.id;');
nav = nav.replace('<span>{logoText}</span>', '<InlineText id={componentId} propName="logoText" value={logoText} tag="span" />');
nav = nav.replace('{contactLabel}', '<InlineText id={componentId} propName="contactLabel" value={contactLabel} tag="span" />');
fs.writeFileSync(files[0], nav);

// File 2: Hero vetcare
let hv = fs.readFileSync(files[1], 'utf8');
hv = hv.replace('import type { Config } from "@puckeditor/core";', 'import type { Config } from "@puckeditor/core";\nimport { InlineText } from "../../../InlineText";');
hv = hv.replace('slides = [],\n      id,\n    }: any) => {', 'slides = [],\n      puck,\n      id,\n    }: any) => {\n      const componentId = id || puck?.id;');
hv = hv.replace('<span>{ctaLabel}</span>', '<InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />');
hv = hv.replace('<p className="hero-side-desc">{sideDescription}</p>', '<InlineText id={componentId} propName="sideDescription" value={sideDescription} tag="p" className="hero-side-desc" multiline />');
fs.writeFileSync(files[1], hv);

// File 3: About vetcare
let av = fs.readFileSync(files[2], 'utf8');
av = av.replace('import type { Config } from "@puckeditor/core";', 'import type { Config } from "@puckeditor/core";\nimport { InlineText } from "../../../InlineText";');
av = av.replace('stats = [],\n    }: any) => (', 'stats = [],\n      puck,\n      id,\n    }: any) => {\n      const componentId = id || puck?.id;\n      return (');
av = av.replace('</section>\n    ),', '</section>\n      );\n    },');
av = av.replace('<div className="section-badge">{badge}</div>', '<InlineText id={componentId} propName="badge" value={badge} tag="div" className="section-badge" />');
av = av.replace('<span>{headingMain}</span>', '<InlineText id={componentId} propName="headingMain" value={headingMain} tag="span" />');
av = av.replace('<span className="muted-text">{headingMuted}</span>', '<InlineText id={componentId} propName="headingMuted" value={headingMuted} tag="span" className="muted-text" />');
av = av.replace('<p className="overlay-desc-text">{leftOverlayDesc}</p>', '<InlineText id={componentId} propName="leftOverlayDesc" value={leftOverlayDesc} tag="p" className="overlay-desc-text" multiline />');
av = av.replace('<h3 className="overlay-heading">{leftOverlayHeading}</h3>', '<InlineText id={componentId} propName="leftOverlayHeading" value={leftOverlayHeading} tag="h3" className="overlay-heading" />');
av = av.replace('{leftCtaLabel}', '<InlineText id={componentId} propName="leftCtaLabel" value={leftCtaLabel} tag="span" />');
av = av.replace('<p className="overlay-desc-text">{rightOverlayDesc}</p>', '<InlineText id={componentId} propName="rightOverlayDesc" value={rightOverlayDesc} tag="p" className="overlay-desc-text" multiline />');
fs.writeFileSync(files[2], av);

// File 4: Doctors vetcare
let dv = fs.readFileSync(files[3], 'utf8');
dv = dv.replace('import type { Config } from "@puckeditor/core";', 'import type { Config } from "@puckeditor/core";\nimport { InlineText } from "../../../InlineText";');
dv = dv.replace('render: ({ badge, headingMain, headingMuted, doctors = [] }: any) => (', 'render: ({ badge, headingMain, headingMuted, doctors = [], puck, id }: any) => {\n      const componentId = id || puck?.id;\n      return (');
dv = dv.replace('</section>\n    ),', '</section>\n      );\n    },');
dv = dv.replace('<div className="section-badge">{badge}</div>', '<InlineText id={componentId} propName="badge" value={badge} tag="div" className="section-badge" />');
dv = dv.replace('<span>{headingMain}</span>', '<InlineText id={componentId} propName="headingMain" value={headingMain} tag="span" />');
dv = dv.replace('<span className="muted-text">{headingMuted}</span>', '<InlineText id={componentId} propName="headingMuted" value={headingMuted} tag="span" className="muted-text" />');
fs.writeFileSync(files[3], dv);

// File 5: Footer vetcare
let fv = fs.readFileSync(files[4], 'utf8');
fv = fv.replace('import type { Config } from "@puckeditor/core";', 'import type { Config } from "@puckeditor/core";\nimport { InlineText } from "../../../InlineText";');
fv = fv.replace('copyrightText,\n    }: any) => (', 'copyrightText,\n      puck,\n      id,\n    }: any) => {\n      const componentId = id || puck?.id;\n      return (');
fv = fv.replace('</footer>\n    ),', '</footer>\n      );\n    },');
fv = fv.replace('<span>{logoText}</span>', '<InlineText id={componentId} propName="logoText" value={logoText} tag="span" />');
fv = fv.replace('<p className="footer-about-text">{aboutText}</p>', '<InlineText id={componentId} propName="aboutText" value={aboutText} tag="p" className="footer-about-text" multiline />');
fv = fv.replace('<p>{copyrightText}</p>', '<InlineText id={componentId} propName="copyrightText" value={copyrightText} tag="p" multiline />');
fs.writeFileSync(files[4], fv);

// File 6: Hero klinik-gigi
let hk = fs.readFileSync(files[5], 'utf8');
hk = hk.replace('import type { Config } from "@puckeditor/core";', 'import type { Config } from "@puckeditor/core";\nimport { InlineText } from "../../../InlineText";');
hk = hk.replace('}: KlinikGigiHeroProps) => (', 'puck, id }: any) => {\n      const componentId = id || puck?.id;\n      return (');
hk = hk.replace('</section>\n    ),', '</section>\n      );\n    },');
hk = hk.replace('>{badge}</span>', '><InlineText id={componentId} propName="badge" value={badge} tag="span" /></span>');
hk = hk.replace('{heading}{" "}', '<InlineText id={componentId} propName="heading" value={heading} tag="span" />{" "}');
hk = hk.replace('<span style={{ color: "#10b981" }}>{headingHighlight}</span>', '<InlineText id={componentId} propName="headingHighlight" value={headingHighlight} tag="span" style={{ color: "#10b981" }} />');
hk = hk.replace('>{subtitle}</p>', '><InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" multiline /></p>');
hk = hk.replace('>{ctaLabel}</a>', '><InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" /></a>');
fs.writeFileSync(files[5], hk);

// File 7: Services klinik-gigi
let sk = fs.readFileSync(files[6], 'utf8');
sk = sk.replace('import type { Config } from "@puckeditor/core";', 'import type { Config } from "@puckeditor/core";\nimport { InlineText } from "../../../InlineText";');
sk = sk.replace('render: ({ heading, headingHighlight, services }: KlinikGigiServicesProps) => (', 'render: ({ heading, headingHighlight, services, puck, id }: any) => {\n      const componentId = id || puck?.id;\n      return (');
sk = sk.replace('</section>\n    ),', '</section>\n      );\n    },');
sk = sk.replace('{heading}{" "}', '<InlineText id={componentId} propName="heading" value={heading} tag="span" />{" "}');
sk = sk.replace('<span style={{ color: "#10b981" }}>{headingHighlight}</span>', '<InlineText id={componentId} propName="headingHighlight" value={headingHighlight} tag="span" style={{ color: "#10b981" }} />');
fs.writeFileSync(files[6], sk);

// File 8: Doctors klinik-gigi
let dk = fs.readFileSync(files[7], 'utf8');
dk = dk.replace('import type { Config } from "@puckeditor/core";', 'import type { Config } from "@puckeditor/core";\nimport { InlineText } from "../../../InlineText";');
dk = dk.replace('render: ({ heading, subheading, doctors }: KlinikGigiDoctorsProps) => (', 'render: ({ heading, subheading, doctors, puck, id }: any) => {\n      const componentId = id || puck?.id;\n      return (');
dk = dk.replace('</section>\n    ),', '</section>\n      );\n    },');
dk = dk.replace('>{heading}</h2>', '><InlineText id={componentId} propName="heading" value={heading} tag="span" /></h2>');
dk = dk.replace('>{subheading}</p>', '><InlineText id={componentId} propName="subheading" value={subheading} tag=\"span\" multiline /></p>');
fs.writeFileSync(files[7], dk);

// File 9: Footer klinik-gigi
let fk = fs.readFileSync(files[8], 'utf8');
fk = fk.replace('import type { Config } from "@puckeditor/core";', 'import type { Config } from "@puckeditor/core";\nimport { InlineText } from "../../../InlineText";');
fk = fk.replace('render: ({ clinicName, tagline, address, phone, email, hours, copyrightText }: KlinikGigiFooterProps) => (', 'render: ({ clinicName, tagline, address, phone, email, hours, copyrightText, puck, id }: any) => {\n      const componentId = id || puck?.id;\n      return (');
fk = fk.replace('</footer>\n    ),', '</footer>\n      );\n    },');
fk = fk.replace('>{clinicName}</h2>', '><InlineText id={componentId} propName="clinicName" value={clinicName} tag="span" /></h2>');
fk = fk.replace('>{tagline}</p>', '><InlineText id={componentId} propName="tagline" value={tagline} tag="span" multiline /></p>');
fk = fk.replace('{copyrightText}', '<InlineText id={componentId} propName="copyrightText" value={copyrightText} tag="span" />');
fs.writeFileSync(files[8], fk);

console.log("Updates applied.");
