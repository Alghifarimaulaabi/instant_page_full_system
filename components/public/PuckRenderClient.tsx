"use client";

import React from "react";
import { Render } from "@puckeditor/core";
import type { Data } from "@puckeditor/core";
import { config } from "@/lib/puck/config";
import "@puckeditor/core/dist/index.css";
import "@/lib/puck/klinik-hewan.css";

interface PuckRenderClientProps {
  data: Data;
}

export default function PuckRenderClient({ data }: PuckRenderClientProps) {
  if (!data || !data.content) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 text-gray-500 text-sm">
        Situs ini belum memiliki konten untuk ditampilkan.
      </div>
    );
  }

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
      <div className="min-h-screen bg-white">
        <Render config={config} data={data} />
      </div>
    </>
  );
}
