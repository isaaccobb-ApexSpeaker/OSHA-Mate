import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Menu, X, CheckCircle, AlertTriangle, DollarSign, Users, FileText } from "lucide-react";
import { useSEO, BlogPostSchema, BreadcrumbSchema } from "@/lib/seo";
import { RelatedArticles, ResourceLinks } from "@/components/RelatedArticles";

export default function OshaSmallContractors() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useSEO({
    title: "OSHA Compliance for Small Contractors: Complete 2026 Guide",
    description: "Everything small contractors need to know about OSHA compliance. Requirements for businesses under 25 employees, common violations, and how to stay compliant.",
    canonical: "https://oshamateminutes.com/blog/osha-small-contractors",
    keywords: "OSHA compliance small contractors, small business OSHA requirements, contractor safety compliance, OSHA for small business, OSHA violations small contractors",
    type: "article",
    publishedTime: "2025-01-15T00:00:00Z",
    author: "OSHA Mate Minutes",
  });

  return (
    <div className="min-h-screen bg-white">
      <BlogPostSchema
        title="OSHA Compliance for Small Contractors: Complete 2026 Guide"
        description="Everything small contractors need to know about OSHA compliance requirements, common violations, and staying compliant."
        url="https://oshamateminutes.com/blog/osha-small-contractors"
        datePublished="2025-01-15T00:00:00Z"
        dateModified="2025-01-15T00:00:00Z"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://oshamateminutes.com/" },
        { name: "Blog", url: "https://oshamateminutes.com/blog" },
        { name: "OSHA for Small Contractors", url: "https://oshamateminutes.com/blog/osha-small-contractors" },
      ]} />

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

      <article className="container mx-auto px-4 py-8 md:py-12 max-w-3xl">
        <Link href="/blog">
          <span className="inline-flex items-center text-[#1e3a5f] hover:underline cursor-pointer mb-4 md:mb-6 text-sm md:text-base">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </span>
        </Link>

        <h1 className="text-2xl md:text-4xl font-bold text-[#1e3a5f] mb-4" data-testid="text-blog-title">
          OSHA Compliance for Small Contractors: Complete 2026 Guide
        </h1>
        
        <p className="text-gray-500 mb-8">
          Essential requirements for contractors with under 25 employees
        </p>

        <div className="prose prose-base md:prose-lg max-w-none">
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            If you run a small contracting business—whether HVAC, roofing, landscaping, plumbing, or electrical—you might wonder: <strong>does OSHA really apply to me?</strong> The short answer is yes. But the requirements are more manageable than most contractors think.
          </p>

          <p>
            This guide breaks down exactly what OSHA expects from small contractors, the most common violations to avoid, and practical steps to stay compliant without drowning in paperwork.
          </p>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <Users className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            Does OSHA Apply to Small Contractors?
          </h2>

          <p>
            <strong>Yes.</strong> OSHA covers nearly all private sector employers, regardless of size. However, there are some important distinctions:
          </p>

          <ul className="space-y-2">
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
              <span><strong>All employers</strong> must provide a workplace free from recognized hazards</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
              <span><strong>Employers with 11+ employees</strong> must keep OSHA injury/illness records (Form 300)</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
              <span><strong>Employers with 10 or fewer</strong> are exempt from routine recordkeeping (but not from safety requirements)</span>
            </li>
          </ul>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 my-6">
            <p className="text-amber-800 font-medium">
              Important: Even if you have fewer than 10 employees, you must still report any workplace fatality within 8 hours and any amputation, loss of eye, or hospitalization within 24 hours.
            </p>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <AlertTriangle className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            Top 5 OSHA Violations for Small Contractors
          </h2>

          <p>
            Construction consistently leads OSHA's most-cited violations. Here are the ones small contractors get caught on most often:
          </p>

          <div className="bg-gray-50 p-6 rounded-lg my-6">
            <ol className="space-y-4">
              <li>
                <strong>1. Fall Protection (1926.501)</strong>
                <p className="text-gray-600 mt-1">Working at heights of 6 feet or more without proper guardrails, safety nets, or personal fall arrest systems.</p>
              </li>
              <li>
                <strong>2. Ladders (1926.1053)</strong>
                <p className="text-gray-600 mt-1">Improper ladder use, damaged ladders, or failure to extend ladders 3 feet above landing surfaces.</p>
              </li>
              <li>
                <strong>3. Scaffolding (1926.451)</strong>
                <p className="text-gray-600 mt-1">Missing guardrails, improper planking, or overloaded scaffolds.</p>
              </li>
              <li>
                <strong>4. Hazard Communication (1910.1200)</strong>
                <p className="text-gray-600 mt-1">No written program, missing Safety Data Sheets (SDS), or unlabeled chemical containers.</p>
              </li>
              <li>
                <strong>5. Eye and Face Protection (1926.102)</strong>
                <p className="text-gray-600 mt-1">Workers not wearing appropriate eye protection during cutting, grinding, or chemical exposure.</p>
              </li>
            </ol>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <DollarSign className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            What Do OSHA Fines Cost in 2026?
          </h2>

          <p>
            OSHA penalties increase annually. Here's what you're looking at:
          </p>

          <div className="bg-red-50 p-6 rounded-lg my-6">
            <ul className="space-y-3">
              <li><strong>Serious violations:</strong> Up to $16,131 per violation</li>
              <li><strong>Willful or repeated violations:</strong> Up to $161,323 per violation</li>
              <li><strong>Failure to abate:</strong> Up to $16,131 per day</li>
            </ul>
            <p className="text-sm text-gray-600 mt-4">*2025 penalty amounts, adjusted annually for inflation</p>
          </div>

          <p>
            For a small contractor, even one serious violation can cost more than a month's profit. Multiple violations on a single inspection can be devastating.
          </p>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <FileText className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            How to Stay Compliant (Without the Hassle)
          </h2>

          <p>
            Good news: OSHA compliance doesn't require a safety director or expensive consultants. Here's what actually works for small contractors:
          </p>

          <h3 className="text-lg font-bold text-[#1e3a5f] mt-6 mb-3">1. Hold Weekly Safety Meetings</h3>
          <p>
            A 10-15 minute safety talk each week demonstrates ongoing commitment to safety. Cover one topic per week: fall protection, ladder safety, heat illness, etc.
          </p>

          <h3 className="text-lg font-bold text-[#1e3a5f] mt-6 mb-3">2. Document Everything</h3>
          <p>
            Keep written records of safety meetings with dates, topics covered, and attendee signatures. This documentation is your best defense during an inspection.
          </p>

          <h3 className="text-lg font-bold text-[#1e3a5f] mt-6 mb-3">3. Train on Hazards Specific to Your Trade</h3>
          <p>
            HVAC contractors need electrical and refrigerant safety. Roofers need fall protection. Landscapers need equipment and heat illness training. Focus on what applies to your work.
          </p>

          <h3 className="text-lg font-bold text-[#1e3a5f] mt-6 mb-3">4. Conduct Regular Jobsite Inspections</h3>
          <p>
            Walk your jobsites weekly looking for hazards. Check ladders, scaffolds, PPE use, and housekeeping. Fix problems before an OSHA inspector finds them.
          </p>

          <h3 className="text-lg font-bold text-[#1e3a5f] mt-6 mb-3">5. Use Free OSHA Resources</h3>
          <p>
            OSHA offers free on-site consultation for small businesses—they'll identify hazards without issuing citations. It's one of the best-kept secrets in contractor safety.
          </p>

          <div className="bg-[#1e3a5f] text-white p-6 md:p-8 rounded-lg my-8 md:my-10">
            <h3 className="text-xl md:text-2xl font-bold mb-4">Make Compliance Automatic</h3>
            <p className="mb-6">
              OSHA Mate Minutes delivers weekly safety meeting topics straight to your inbox every Monday. Trade-specific content for HVAC, roofing, landscaping, and more—with documentation built in.
            </p>
            <Link href="/auth">
              <Button 
                data-testid="button-cta-trial"
                size="lg" 
                className="bg-orange-500 hover:bg-orange-600 text-white"
              >
                Start Your 14-Day Free Trial
              </Button>
            </Link>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4">
            The Bottom Line
          </h2>

          <p>
            OSHA compliance for small contractors isn't about perfection—it's about consistency. Regular safety talks, documented training, and fixing hazards before they cause injuries.
          </p>

          <p>
            The contractors who avoid fines and injuries aren't necessarily bigger or better funded. They simply have systems in place that make safety a weekly habit instead of an afterthought.
          </p>

          <p className="text-lg font-medium text-[#1e3a5f]">
            Start protecting your crew and your business today. <Link href="/auth"><span className="underline cursor-pointer">Try OSHA Mate Minutes free for 14 days</span></Link>.
          </p>

          <ResourceLinks />
          <RelatedArticles currentUrl="/blog/osha-small-contractors" />
        </div>
      </article>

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
