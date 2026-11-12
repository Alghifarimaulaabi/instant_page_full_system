"use client";

import React, { createContext, useContext } from "react";

interface EditorContextValue {
  siteId: string;
  isEditing: boolean;
}

const EditorContext = createContext<EditorContextValue>({
  siteId: "",
  isEditing: false,
});

export function EditorContextProvider({
  siteId,
  isEditing = true,
  children,
}: {
  siteId: string;
  isEditing?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <EditorContext.Provider value={{ siteId, isEditing }}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditorContext(): EditorContextValue {
  return useContext(EditorContext);
}
