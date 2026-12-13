import { useEffect } from "react";

const DEFAULT_TITLE = "TEDxGranada | Ideas que merece la pena difundir";
const DEFAULT_DESCRIPTION =
  "TEDxGranada comparte desde Granada ideas que inspiran, conectan y abren nuevas conversaciones.";

function usePageMetadata(title, description = DEFAULT_DESCRIPTION) {
  const pageTitle = title ? `${title} | TEDxGranada` : DEFAULT_TITLE;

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
      document.title = DEFAULT_TITLE;
      descriptionMeta?.setAttribute("content", DEFAULT_DESCRIPTION);
      openGraphTitleMeta?.setAttribute("content", DEFAULT_TITLE);
      openGraphDescriptionMeta?.setAttribute("content", DEFAULT_DESCRIPTION);
    };
  }, [description, pageTitle]);
}

export default usePageMetadata;
