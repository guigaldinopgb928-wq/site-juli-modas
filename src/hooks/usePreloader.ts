import { useEffect, useState } from "react";

export function usePreloader(minimumMs = 1900) {
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const alreadyVisited = sessionStorage.getItem("juli-modas-preloaded") === "true";
    if (alreadyVisited) {
      setComplete(true);
      return;
    }

    const timeout = window.setTimeout(() => {
      sessionStorage.setItem("juli-modas-preloaded", "true");
      setComplete(true);
    }, minimumMs);

    return () => window.clearTimeout(timeout);
  }, [minimumMs]);

  return complete;
}
