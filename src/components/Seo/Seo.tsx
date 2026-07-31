import { Helmet } from "react-helmet-async";

import { seo } from "@/data/seo";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  keywords?: readonly string[];
}

export default function SEO({
  title = seo.title,
  description = seo.description,
  image = seo.image,
  url = seo.url,
  keywords = seo.keywords,
}: SEOProps) {
  const pageTitle =
    title === seo.title
      ? title
      : `${title} | ${seo.siteName}`;

  return (
    <Helmet>
      <title>{pageTitle}</title>

      <meta
        name="description"
        content={description}
      />

      <meta
        name="keywords"
        content={keywords.join(", ")}
      />

      <meta
        name="author"
        content={seo.author}
      />

      <meta
        name="robots"
        content="index,follow"
      />

      <link
        rel="canonical"
        href={url}
      />

      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:title"
        content={pageTitle}
      />

      <meta
        property="og:description"
        content={description}
      />

      <meta
        property="og:image"
        content={image}
      />

      <meta
        property="og:url"
        content={url}
      />

      <meta
        property="og:site_name"
        content={seo.siteName}
      />

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={pageTitle}
      />

      <meta
        name="twitter:description"
        content={description}
      />

      <meta
        name="twitter:image"
        content={image}
      />
    </Helmet>
  );
}