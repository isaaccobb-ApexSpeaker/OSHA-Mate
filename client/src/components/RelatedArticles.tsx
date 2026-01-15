import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, FileText } from "lucide-react";

interface Article {
  title: string;
  description: string;
  url: string;
  category?: string;
}

const articles: Article[] = [
  {
    title: "OSHA Compliance for Small Contractors: Complete 2026 Guide",
    description: "Everything small contractors need to know about OSHA compliance requirements and common violations.",
    url: "/blog/osha-small-contractors",
    category: "Compliance",
  },
  {
    title: "52 Toolbox Talk Topics for Contractors",
    description: "A full year of weekly safety meeting topics organized by season and trade.",
    url: "/blog/toolbox-talk-topics",
    category: "Safety Meetings",
  },
  {
    title: "Safety Meeting Minutes Template",
    description: "Free template with essential elements for OSHA-compliant safety documentation.",
    url: "/blog/safety-meeting-template",
    category: "Templates",
  },
  {
    title: "The Complete OSHA Compliance Guide for Small Contractors",
    description: "Everything you need to know about keeping your crew safe and avoiding costly fines.",
    url: "/blog/osha-compliance-guide",
    category: "Compliance",
  },
  {
    title: "What OSHA Really Expects from Small Contractors",
    description: "Understanding OSHA requirements for businesses with 10 or fewer employees.",
    url: "/blog/osha-expectations",
    category: "Regulations",
  },
];

interface RelatedArticlesProps {
  currentUrl?: string;
  maxItems?: number;
}

export function RelatedArticles({ currentUrl, maxItems = 3 }: RelatedArticlesProps) {
  const filteredArticles = articles
    .filter((article) => article.url !== currentUrl)
    .slice(0, maxItems);

  if (filteredArticles.length === 0) return null;

  return (
    <div className="mt-12 pt-8 border-t">
      <h3 className="text-xl font-bold text-[#1e3a5f] mb-6 font-heading">
        Related Articles
      </h3>
      <div className="grid gap-4 md:grid-cols-2">
        {filteredArticles.map((article) => (
          <Link key={article.url} href={article.url}>
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group" data-testid={`link-related-${article.url.split('/').pop()}`}>
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1e3a5f]/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-[#1e3a5f]" />
                  </div>
                  <div className="flex-1">
                    {article.category && (
                      <span className="text-xs font-medium text-[#f97316] uppercase tracking-wide">
                        {article.category}
                      </span>
                    )}
                    <h4 className="font-semibold text-[#1e3a5f] group-hover:text-[#f97316] transition-colors line-clamp-2">
                      {article.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {article.description}
                    </p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-[#1e3a5f] mt-2 group-hover:text-[#f97316] transition-colors">
                      Read more <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ResourceLinks() {
  const resources = [
    {
      title: "OSHA Small Business Handbook",
      url: "https://www.osha.gov/sites/default/files/publications/small-business.pdf",
      external: true,
    },
    {
      title: "Free On-Site Consultation Program",
      url: "https://www.osha.gov/consultation",
      external: true,
    },
    {
      title: "Heat Illness Prevention Guide",
      url: "https://www.osha.gov/heat",
      external: true,
    },
  ];

  return (
    <div className="bg-slate-50 rounded-xl p-6 mt-8">
      <h4 className="font-bold text-[#1e3a5f] mb-4">Official OSHA Resources</h4>
      <ul className="space-y-3">
        {resources.map((resource) => (
          <li key={resource.url}>
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1e3a5f] hover:text-[#f97316] transition-colors flex items-center gap-2"
              data-testid={`link-resource-${resource.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <ArrowRight className="w-4 h-4" />
              {resource.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
