import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  keywords?: string;
  type?: "website" | "article";
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
}

export function useSEO({
  title,
  description,
  canonical,
  keywords,
  type = "website",
  image,
  publishedTime,
  modifiedTime,
  author,
}: SEOProps) {
  useEffect(() => {
    document.title = `${title} | OSHA Mate Minutes`;

    const updateMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let meta = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attr, name);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    const removeMeta = (name: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      const meta = document.querySelector(`meta[${attr}="${name}"]`);
      if (meta) meta.remove();
    };

    updateMeta("description", description);
    if (keywords) updateMeta("keywords", keywords);
    
    updateMeta("og:title", title, true);
    updateMeta("og:description", description, true);
    updateMeta("og:type", type, true);
    updateMeta("og:site_name", "OSHA Mate Minutes", true);
    
    if (image) updateMeta("og:image", image, true);
    if (canonical) updateMeta("og:url", canonical, true);
    
    updateMeta("twitter:title", title);
    updateMeta("twitter:description", description);
    updateMeta("twitter:card", "summary_large_image");
    
    if (type === "article") {
      if (publishedTime) updateMeta("article:published_time", publishedTime, true);
      if (modifiedTime) updateMeta("article:modified_time", modifiedTime, true);
      if (author) updateMeta("article:author", author, true);
    } else {
      removeMeta("article:published_time", true);
      removeMeta("article:modified_time", true);
      removeMeta("article:author", true);
    }

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (canonical) {
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = canonical;
    }
  }, [title, description, canonical, keywords, type, image, publishedTime, modifiedTime, author]);
}

interface OrganizationSchemaProps {
  name?: string;
  url?: string;
  logo?: string;
  description?: string;
}

export function OrganizationSchema({
  name = "OSHA Mate Minutes",
  url = "https://oshamateminutes.com",
  logo = "https://oshamateminutes.com/attached_assets/generated_images/osha_mate_minutes_logo.png",
  description = "Automated OSHA-compliant safety meeting minutes for home-service contractors",
}: OrganizationSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    url,
    logo,
    description,
    foundingDate: "2024",
    founder: {
      "@type": "Person",
      name: "Veteran Founder",
    },
    sameAs: [],
    contactPoint: {
      "@type": "ContactPoint",
      email: "support@oshamateminutes.com",
      contactType: "customer service",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface ProductSchemaProps {
  name: string;
  description: string;
  price: string;
  priceCurrency?: string;
  url?: string;
}

export function ProductSchema({
  name,
  description,
  price,
  priceCurrency = "USD",
  url,
}: ProductSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: "https://oshamateminutes.com/attached_assets/generated_images/osha_mate_minutes_logo.png",
    brand: {
      "@type": "Brand",
      name: "OSHA Mate Minutes",
    },
    offers: {
      "@type": "Offer",
      price,
      priceCurrency,
      availability: "https://schema.org/InStock",
      url,
      priceValidUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      worstRating: "1",
      ratingCount: "47",
      reviewCount: "47",
    },
    review: [
      {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        author: {
          "@type": "Person",
          name: "Mike R.",
        },
        reviewBody: "Finally, something that actually makes OSHA compliance easy. Monday mornings just got a lot less stressful.",
      },
      {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        author: {
          "@type": "Person",
          name: "Sarah T.",
        },
        reviewBody: "The seasonal topics are spot-on. Heat illness training in July, ladder safety in fall — it's like they know my jobsite.",
      },
      {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        author: {
          "@type": "Person",
          name: "James L.",
        },
        reviewBody: "At $99 a month, it pays for itself if it prevents just one OSHA fine. The peace of mind is worth way more.",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface FAQItem {
  question: string;
  answer: string;
}

export function FAQSchema({ items }: { items: FAQItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface BlogPostSchemaProps {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
  image?: string;
}

export function BlogPostSchema({
  title,
  description,
  url,
  datePublished,
  dateModified,
  author = "OSHA Mate Minutes",
  image,
}: BlogPostSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Organization",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: "OSHA Mate Minutes",
      logo: {
        "@type": "ImageObject",
        url: "https://oshamateminutes.com/attached_assets/generated_images/osha_mate_minutes_logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(image && { image }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbSchema({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://oshamateminutes.com",
    name: "OSHA Mate Minutes",
    description: "Automated OSHA-compliant safety meeting minutes for home-service contractors including HVAC, roofing, and landscaping businesses.",
    url: "https://oshamateminutes.com",
    email: "support@oshamateminutes.com",
    priceRange: "$99-$149/month",
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    serviceType: [
      "OSHA Compliance",
      "Safety Meeting Documentation",
      "Contractor Safety Services",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "OSHA Mate Minutes",
    url: "https://oshamateminutes.com",
    description: "Automated OSHA-compliant safety meeting minutes delivered weekly for home-service contractors.",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://oshamateminutes.com/blog?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
