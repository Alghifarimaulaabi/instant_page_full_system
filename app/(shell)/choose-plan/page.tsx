"use client";

import React, { Suspense } from "react";
import ChoosePlanView from "./_components/ChoosePlanView";

export default function ChoosePlanPage() {
  return (
    <Suspense fallback={null}>
      <ChoosePlanView />
    </Suspense>
  );
}

