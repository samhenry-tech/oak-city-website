import { useEffect } from "react";

export function usePageTitle(title: string, exact = false) {
  useEffect(() => {
    document.title = exact ? title : `${title} · Oak City Church`;
  }, [exact, title]);
}
