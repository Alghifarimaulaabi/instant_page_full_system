"use client";

import React, { createContext, useContext } from "react";

interface EditorContextValue {
  siteId: string;
}

const EditorContext = createContext<EditorContextValue>({ siteId: "" });

export function EditorContextProvider({
  siteId,
  children,
}: {
  siteId: string;
  children: React.ReactNode;
}) {
  return (
    <EditorContext.Provider value={{ siteId }}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditorContext(): EditorContextValue {
  return useContext(EditorContext);
}
