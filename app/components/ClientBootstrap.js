"use client";

import { useEffect } from "react";

export default function ClientBootstrap({ page }) {
  useEffect(() => {
    document.body.className = `page-${page}`;

    const handleError = (event) => {
      const box = document.getElementById("errorBox");
      if (box) {
        box.hidden = false;
        box.textContent = `Application error: ${event.message || "Unable to start the visualizer."}`;
      }
    };

    window.addEventListener("error", handleError);
    import("../../src/app.js").catch((error) => handleError(error));

    return () => {
      window.removeEventListener("error", handleError);
      document.body.className = "";
    };
  }, [page]);

  return null;
}
