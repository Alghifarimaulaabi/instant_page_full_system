"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

// ==========================================================================
// Lumiere_Menu — signature menu catalog: centered section head + a grid of
// dish cards (photo, category tag, serif name, description, gold price).
// ==========================================================================

type MenuItem = {
  name: string;
  category: string;
  description: string;
  price: string;
  imageUrl: string;
};

export type LumiereMenuProps = {
  eyebrow: string;
  heading: string;
  subheading: string;
  items: MenuItem[];
};

export const menuComponents: Config["components"] = {
  Lumiere_Menu: {
    label: "☕ Katalog Menu Signature (Lumière)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      heading: { type: "text", label: "Judul Section" },
      subheading: { type: "textarea", label: "Sub-judul" },
      items: {
        type: "array",
        label: "Daftar Menu",
        arrayFields: {
          name: { type: "text", label: "Nama Hidangan / Minuman" },
          category: { type: "text", label: "Kategori (Coffee / Main / Dessert)" },
          description: { type: "textarea", label: "Deskripsi Singkat" },
          price: { type: "text", label: "Harga (contoh: Rp 28K)" },
          imageUrl: imageField("Foto Hidangan"),
        },
        getItemSummary: (item: MenuItem) => item.name || "Menu Item",
        defaultItemProps: {
          name: "Hidangan Baru",
          category: "Coffee",
          description: "Deskripsi hidangan.",
          price: "Rp 0K",
          imageUrl: "",
        },
        max: 9,
      },
    },
    defaultProps: {
      eyebrow: "SIGNATURE MENU",
      heading: "Crafted with Passion",
      subheading:
        "Dari biji kopi pilihan petani lokal hingga hidangan musiman racikan chef — setiap piringan dirancang untuk momen yang tak terlupakan.",
      items: [
        {
          name: "Signature Lumière Latte",
          category: "Coffee",
          description:
            "Double shot espresso single-origin, susu oat steamed lembut, dan hint kayu manis gula aren.",
          price: "Rp 38K",
          imageUrl:
            "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Slow-Braised Beef Rigatoni",
          category: "Main Course",
          description:
            "Rigatoni al dente dengan slow-braised beef rib 8 jam, demi-glace merah, dan parmesan aged.",
          price: "Rp 95K",
          imageUrl:
            "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Butter Croissant & Jam",
          category: "Pastry",
          description:
            "Croissant laminasi 27 lapis mentega premium, disajikan hangat dengan homemade berry jam.",
          price: "Rp 35K",
          imageUrl:
            "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Burnt Basque Cheesecake",
          category: "Dessert",
          description:
            "Cheesecake panggang caramelized dengan tekstur lembut lumer, disajikan dengan kopi es kopi susu.",
          price: "Rp 45K",
          imageUrl:
            "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Truffle Mushroom Risotto",
          category: "Main Course",
          description:
            "Arborio rice creamy dengan mix mushroom, truffle oil, dan grana padano yang gurih.",
          price: "Rp 88K",
          imageUrl:
            "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
        },
        {
          name: "Cold Brew Tonic",
          category: "Coffee",
          description:
            "Cold brew 18 jam dengan tonic water, slice grapefruit, dan rosemary segar — refreshing.",
          price: "Rp 42K",
          imageUrl:
            "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    render: ({
      eyebrow = "",
      heading = "",
      subheading = "",
      items = [],
      puck,
      id,
    }: Partial<LumiereMenuProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="menu"
          className="lm-section lm-menu"
          style={{
            padding: "6.5rem 0",
            backgroundColor: "var(--lm-surface, #101B2D)",
          }}
        >
          <div
            className="lm-container"
            style={{
              maxWidth: "1180px",
              margin: "0 auto",
              padding: "0 2rem",
            }}
          >
            {/* Section head */}
            <div
              className="lm-section-head"
              style={{
                textAlign: "center",
                maxWidth: "640px",
                margin: "0 auto 3.5rem",
              }}
            >
              <p
                className="lm-eyebrow"
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.38em",
                  textTransform: "uppercase",
                  color: "var(--lm-gold, #C9A876)",
                  margin: "0 0 1.1rem",
                }}
              >
                <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
              </p>
              <h2
                className="lm-section-title"
                style={{
                  fontFamily: "var(--lm-font-serif, 'Playfair Display', serif)",
                  fontSize: "clamp(1.9rem, 3.2vw, 2.7rem)",
                  fontWeight: 500,
                  lineHeight: 1.2,
                  color: "var(--lm-cream, #F2EBDD)",
                  margin: "0 0 1rem",
                }}
              >
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>
              <p
                style={{
                  fontSize: "0.92rem",
                  lineHeight: 1.8,
                  color: "var(--lm-cream-muted)",
                  margin: 0,
                }}
              >
                <InlineText id={componentId} propName="subheading" value={subheading} tag="span" multiline />
              </p>
            </div>

            {/* Menu grid */}
            <div
              className="lm-menu-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1.6rem",
              }}
            >
              {items.map((item: MenuItem, i: number) => (
                <article
                  key={i}
                  className="lm-menu-card"
                  style={{
                    backgroundColor: "var(--lm-card, #142238)",
                    border: "1px solid var(--lm-border, rgba(242,235,221,0.1))",
                    borderRadius: "16px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.3s ease",
                  }}
                >
                  <div
                    className="lm-menu-card-img"
                    style={{
                      position: "relative",
                      aspectRatio: "4 / 3",
                      overflow: "hidden",
                    }}
                  >
                    <InlineImage
                      id={componentId}
                      propName="imageUrl"
                      src={item.imageUrl}
                      alt={item.name}
                      arrayPropName="items"
                      arrayIndex={i}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                        transition: "transform 0.5s ease",
                      }}
                    />
                  </div>

                  <div
                    style={{
                      padding: "1.4rem 1.5rem 1.6rem",
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                    }}
                  >
                    <span
                      style={{
                        alignSelf: "flex-start",
                        fontSize: "0.58rem",
                        fontWeight: 600,
                        letterSpacing: "0.26em",
                        textTransform: "uppercase",
                        color: "var(--lm-gold, #C9A876)",
                        border: "1px solid var(--lm-border, rgba(242,235,221,0.18))",
                        borderRadius: "999px",
                        padding: "0.3rem 0.8rem",
                        marginBottom: "0.9rem",
                      }}
                    >
                      {item.category}
                    </span>

                    <h3
                      style={{
                        fontFamily: "var(--lm-font-serif, 'Playfair Display', serif)",
                        fontSize: "1.28rem",
                        fontWeight: 600,
                        lineHeight: 1.3,
                        color: "var(--lm-cream, #F2EBDD)",
                        margin: "0 0 0.6rem",
                      }}
                    >
                      {item.name}
                    </h3>

                    <p
                      style={{
                        fontSize: "0.84rem",
                        lineHeight: 1.7,
                        color: "var(--lm-cream-muted)",
                        margin: "0 0 1.2rem",
                        flex: 1,
                      }}
                    >
                      {item.description}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderTop: "1px solid var(--lm-border, rgba(242,235,221,0.1))",
                        paddingTop: "1rem",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--lm-font-serif, 'Playfair Display', serif)",
                          fontSize: "1.15rem",
                          fontWeight: 600,
                          color: "var(--lm-gold, #C9A876)",
                        }}
                      >
                        {item.price}
                      </span>
                      <a
                        href="#reservation"
                        className="open-booking-modal"
                        style={{
                          fontSize: "0.6rem",
                          fontWeight: 600,
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "var(--lm-cream-muted)",
                          textDecoration: "none",
                          borderBottom: "1px solid var(--lm-border-strong, rgba(242,235,221,0.3))",
                          paddingBottom: "0.25rem",
                        }}
                      >
                        Order →
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    },
  },
};