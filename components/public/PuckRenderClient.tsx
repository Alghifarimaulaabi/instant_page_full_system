"use client";

import React, { useEffect } from "react";
import { Render } from "@puckeditor/core";
import type { Data } from "@puckeditor/core";
import { config } from "@/lib/puck/config";
import "@puckeditor/core/dist/index.css";
import "@/lib/puck/klinik-hewan.css";

interface PuckRenderClientProps {
  data: Data;
  layoutId?: string;
}

export default function PuckRenderClient({ data, layoutId }: PuckRenderClientProps) {
  useEffect(() => {
    if (!layoutId || layoutId === "classic") return;
    const href = `/themes/${layoutId}-theme.css`;
    let link = document.querySelector(`link[href="${href}"]`) as HTMLLinkElement | null;
    let added = false;

    if (!link) {
      link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      document.head.appendChild(link);
      added = true;
    }

    return () => {
      if (added && link) {
        link.remove();
      }
    };
  }, [layoutId]);

  if (!data || !data.content) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 text-gray-500 text-sm">
        Situs ini belum memiliki konten untuk ditampilkan.
      </div>
    );
  }

  // Hydrate content props with defaultProps from config
  const hydratedContent = data.content.map((item) => {
    const componentConfig = config.components[item.type];
    if (componentConfig && componentConfig.defaultProps) {
      return {
        ...item,
        props: {
          ...componentConfig.defaultProps,
          ...item.props,
        },
      };
    }
    return item;
  });

  const hydratedData = {
    ...data,
    content: hydratedContent,
  };

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
      <div className="min-h-screen bg-white">
        <Render config={config} data={hydratedData} />
      </div>
    </>
  );
}

