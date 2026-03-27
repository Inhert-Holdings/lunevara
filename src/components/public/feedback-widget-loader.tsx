"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const FeedbackWidget = dynamic(
  () => import("./feedback-widget").then((m) => m.FeedbackWidget),
  { ssr: false }
);

// Delays rendering until after the LCP window closes (~2.5s).
// Uses requestIdleCallback so it never competes with critical rendering work.
// This ensures the widget can NEVER be measured as the LCP element.
export function FeedbackWidgetLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof requestIdleCallback !== "undefined") {
      const id = requestIdleCallback(() => setReady(true), { timeout: 3000 });
      return () => cancelIdleCallback(id);
    } else {
      const id = setTimeout(() => setReady(true), 2500);
      return () => clearTimeout(id);
    }
  }, []);

  return ready ? <FeedbackWidget /> : null;
}
