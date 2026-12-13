import { useEffect } from "react";

const defaultTitle = "TEDxGranada | Ideas que merece la pena difundir";
const defaultDescription =
  "TEDxGranada comparte desde Granada ideas que inspiran, conectan y abren nuevas conversaciones.";

function usePageMetadata(title, description = defaultDescription) {
  const pageTitle = title ? `${title} | TEDxGranada` : defaultTitle;

  useEffect(() => {
    const descriptionMeta = document.querySelector('meta[name="description"]');
    const openGraphTitleMeta = document.querySelector(
      'meta[property="og:title"]',
    );
    const openGraphDescriptionMeta = document.querySelector(
      'meta[property="og:description"]',
    );

    document.title = pageTitle;
    descriptionMeta?.setAttribute("content", description);
    openGraphTitleMeta?.setAttribute("content", pageTitle);
    openGraphDescriptionMeta?.setAttribute("content", description);

    return () => {
      document.title = defaultTitle;
      descriptionMeta?.setAttribute("content", defaultDescription);
      openGraphTitleMeta?.setAttribute("content", defaultTitle);
      openGraphDescriptionMeta?.setAttribute("content", defaultDescription);
    };
  }, [description, pageTitle]);
}

export default usePageMetadata;
