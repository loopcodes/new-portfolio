import { Helmet } from "react-helmet-async";

import { seo } from "@/data/seo";

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",

    "@type": "Person",

    name: seo.siteName,

    url: seo.url,

    image: `${seo.url}${seo.image}`,

    jobTitle: "Frontend Developer",

    description: seo.description,

    sameAs: [
      "https://github.com/Loopcodes",
      "https://www.linkedin.com/in/paul-osuigwe",
      "https://mobile.twitter.com/POsuigwe",
      "https://instagram.com/paul.webdev"
    ],

    knowsAbout: [
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Frontend Development",
      "Node.js",
      "Express",
    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </script>
    </Helmet>
  );
}