"use client";

import { useEffect } from "react";

export default function ClientWrapper({ children }) {
  useEffect(() => {
    import("./analytics").then((mod) => {
      mod.initAnalytics();
    });
  }, []);

  return children;
}