import { useEffect } from "react";
import { siteConfig } from "../data/siteConfig";

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${siteConfig.brand.name}` : siteConfig.seo.title;
    return () => {
      document.title = siteConfig.seo.title;
    };
  }, [title]);
}
