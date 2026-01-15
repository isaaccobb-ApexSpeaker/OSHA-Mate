import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Menu, X, ArrowRight } from "lucide-react";

const articles = [
  {
    slug: "osha-small-contractors",
    title: "OSHA Compliance for Small Contractors: Complete 2026 Guide",
    description: "Everything small contractors need to know about OSHA compliance. Requirements for businesses under 25 employees, common violations, and how to stay compliant.",
    readTime: "10 min read"
  },
  {
    slug: "toolbox-talk-topics",
    title: "52 Toolbox Talk Topics for Contractors (2026 List)",
    description: "A full year of weekly safety meeting topics organized by season and trade. Never run out of ideas again.",
    readTime: "12 min read"
  },
  {
    slug: "safety-meeting-template",
    title: "Safety Meeting Minutes Template: What Every Contractor Needs",
    description: "Free template with essential elements for OSHA-compliant safety documentation. Includes what to include and common mistakes to avoid.",
    readTime: "8 min read"
  },
  {
    slug: "osha-compliance-guide",
    title: "OSHA Compliance for Contractors: How to Stay Ahead in 2026",
    description: "A practical guide for HVAC, roofing, and landscaping contractors on staying compliant with OSHA regulations.",
    readTime: "8 min read"
  },
  {
    slug: "osha-expectations",
    title: "What OSHA Really Expects From Small Businesses (And What It Doesn't)",
    description: "Understanding what OSHA actually requires from small contractors — and clearing up common misconceptions.",
    readTime: "7 min read"
  }
];

export default function BlogIndex() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-[#1e3a5f] text-white py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link href="/">
            <span className="text-lg md:text-xl font-bold cursor-pointer">OSHA Mate Minutes</span>
          </Link>
          
          <Link href="/auth" className="hidden sm:block">
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#1e3a5f]">
              Start Free Trial
            </Button>
          </Link>

          <button 
            className="sm:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-white/20 mt-4">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
              <Link href="/">
                <span className="block py-2 text-white cursor-pointer">Home</span>
              </Link>
              <Link href="/auth">
                <Button className="w-full bg-white text-[#1e3a5f] hover:bg-gray-100">
                  Start Free Trial
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        <Link href="/">
          <span className="inline-flex items-center text-[#1e3a5f] hover:underline cursor-pointer mb-4 md:mb-6 text-sm md:text-base">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </span>
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4" data-testid="text-blog-title">
          OSHA Safety Blog
        </h1>
        
        <p className="text-gray-600 mb-8 text-lg">
          Practical guidance for contractors navigating OSHA compliance
        </p>

        <div className="space-y-6">
          {articles.map((article) => (
            <Link key={article.slug} href={`/blog/${article.slug}`}>
              <div className="border border-gray-200 rounded-lg p-6 hover:border-[#1e3a5f] hover:shadow-md transition-all cursor-pointer group">
                <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mb-2 group-hover:underline">
                  {article.title}
                </h2>
                <p className="text-gray-600 mb-4">
                  {article.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{article.readTime}</span>
                  <span className="text-[#1e3a5f] font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read article <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="bg-[#1e3a5f] text-white p-6 md:p-8 rounded-lg mt-12">
          <h3 className="text-xl md:text-2xl font-bold mb-4">Ready to Simplify Your Safety Compliance?</h3>
          <p className="mb-6">
            Join hundreds of contractors who start every week with peace of mind. Your first 14 days are free.
          </p>
          <Link href="/auth">
            <Button 
              data-testid="button-cta-trial"
              size="lg" 
              className="bg-orange-500 hover:bg-orange-600 text-white"
            >
              Start Your Free Trial
            </Button>
          </Link>
        </div>
      </main>

      <footer className="bg-gray-100 py-6 md:py-8 mt-8 md:mt-12">
        <div className="container mx-auto px-4 text-center text-gray-600 text-sm md:text-base">
          <p>&copy; 2025 OSHA Mate Minutes. All rights reserved.</p>
          <div className="mt-3 md:mt-4 flex flex-col sm:flex-row justify-center gap-2 sm:gap-4">
            <Link href="/terms"><span className="hover:underline cursor-pointer">Terms of Service</span></Link>
            <Link href="/privacy"><span className="hover:underline cursor-pointer">Privacy Policy</span></Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
