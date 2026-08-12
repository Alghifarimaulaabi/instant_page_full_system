"use client";

import React from "react";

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
      <div className="puck-site-render public-page min-h-screen bg-white">
        <Render config={config} data={hydratedData} />
      </div>
    </>
  );
}