import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, Calendar, FileText, Shield, Menu, X } from "lucide-react";
import { useSEO, BlogPostSchema, BreadcrumbSchema } from "@/lib/seo";
import { RelatedArticles, ResourceLinks } from "@/components/RelatedArticles";

export default function OshaComplianceGuide() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useSEO({
    title: "OSHA Compliance Guide for Contractors 2026",
    description: "Complete OSHA compliance guide for HVAC, roofing, and landscaping contractors. Learn requirements, avoid fines up to $160,000, and protect your crew.",
    canonical: "https://oshamateminutes.com/blog/osha-compliance-guide",
    keywords: "OSHA compliance guide, contractor safety requirements, HVAC OSHA, roofing safety, landscaping safety, OSHA penalties 2026",
    type: "article",
    publishedTime: "2025-01-15T00:00:00Z",
    author: "OSHA Mate Minutes",
  });

  return (
    <div className="min-h-screen bg-white">
      <BlogPostSchema
        title="OSHA Compliance for Contractors: How to Stay Ahead in 2026"
        description="Complete OSHA compliance guide for HVAC, roofing, and landscaping contractors. Learn requirements and avoid costly fines."
        url="https://oshamateminutes.com/blog/osha-compliance-guide"
        datePublished="2025-01-15T00:00:00Z"
        dateModified="2025-01-15T00:00:00Z"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://oshamateminutes.com/" },
        { name: "Blog", url: "https://oshamateminutes.com/blog" },
        { name: "OSHA Compliance Guide", url: "https://oshamateminutes.com/blog/osha-compliance-guide" },
      ]} />
      <header className="bg-[#1e3a5f] text-white py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link href="/">
            <span className="text-lg md:text-xl font-bold cursor-pointer">OSHA Mate Minutes</span>
          </Link>
          
          {/* Desktop button */}
          <Link href="/auth" className="hidden sm:block">
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#1e3a5f]">
              Start Free Trial
            </Button>
          </Link>

          {/* Mobile menu button */}
          <button 
            className="sm:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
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
        <Link href="/">
          <span className="inline-flex items-center text-[#1e3a5f] hover:underline cursor-pointer mb-4 md:mb-6 text-sm md:text-base">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </span>
        </Link>

        <h1 className="text-2xl md:text-4xl font-bold text-[#1e3a5f] mb-4" data-testid="text-blog-title">
          OSHA Compliance for Contractors: How to Stay Ahead in 2026
        </h1>
        
        <p className="text-gray-500 mb-8">
          A practical guide for HVAC, roofing, and landscaping contractors
        </p>

        <div className="prose prose-base md:prose-lg max-w-none">
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            For home-service contractors, OSHA compliance isn't just about avoiding fines—it's about protecting your crew, your reputation, and your business. Yet with constantly evolving regulations and the daily demands of running a contracting business, staying compliant can feel overwhelming.
          </p>

          <p>
            The good news? OSHA compliance doesn't have to be complicated. With a simple weekly routine and the right systems in place, you can stay ahead of requirements while focusing on what you do best—serving your customers.
          </p>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <Shield className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            Why OSHA Compliance Matters More Than Ever
          </h2>

          <p>
            In 2025, OSHA increased its maximum penalties to over <strong>$16,000 per serious violation</strong> and more than <strong>$160,000 for willful violations</strong>. For a small contracting business, even a single citation can be devastating.
          </p>

          <p>
            But penalties are just part of the picture. Here's what's really at stake:
          </p>

          <ul className="space-y-2">
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
              <span><strong>Worker safety</strong> – Your crew trusts you to send them home safe every day</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
              <span><strong>Insurance rates</strong> – Documented safety programs can lower your workers' comp premiums</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
              <span><strong>Contract eligibility</strong> – Many commercial and government contracts require proof of safety programs</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
              <span><strong>Business reputation</strong> – Safety incidents can damage your reputation in the community</span>
            </li>
          </ul>

          {/* Podcast Section */}
          <div className="sticky top-4 z-40 bg-gray-50 border border-gray-200 rounded-lg p-6 my-8 shadow-md">
            <h3 className="text-lg font-bold text-[#1e3a5f] mb-3">Listen & Learn: OSHA Safety Podcast</h3>
            <p className="text-gray-600 text-sm mb-4">
              Want to dive deeper? Listen to the OH&S SafetyPod for expert insights on OSHA compliance, hazard prevention, and safety best practices for small businesses.
            </p>
            <iframe 
              style={{ borderRadius: "12px" }}
              src="https://open.spotify.com/embed/show/1MnRSFRRFAGuIBGoQxo5Bo?utm_source=generator&theme=0" 
              width="100%" 
              height="152" 
              frameBorder="0" 
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
              loading="lazy"
              title="OH&S SafetyPod Podcast"
            />
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <Calendar className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            The Weekly Safety Meeting: Your Compliance Foundation
          </h2>

          <p>
            OSHA doesn't just want you to have safety rules—they want proof that you're actively training your employees. Regular safety meetings, also called "toolbox talks," are one of the most effective ways to demonstrate ongoing safety education.
          </p>

          <p>
            A proper safety meeting should include:
          </p>

          <ul className="space-y-2">
            <li><strong>A relevant topic</strong> – Seasonal hazards, equipment-specific training, or incident reviews</li>
            <li><strong>Discussion time</strong> – Give your crew a chance to ask questions and share concerns</li>
            <li><strong>Documentation</strong> – Written record with date, topic, attendees, and signatures</li>
          </ul>

          <p>
            The key word here is <strong>documentation</strong>. During an OSHA inspection, you'll need to prove that training happened. Without written records, it's your word against theirs—and that's a losing position.
          </p>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <FileText className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            What Makes Good Safety Meeting Documentation?
          </h2>

          <p>
            Your safety meeting minutes should include:
          </p>

          <div className="bg-gray-50 border-l-4 border-[#1e3a5f] p-6 my-6">
            <ul className="space-y-2 text-gray-700">
              <li><strong>Date and time</strong> of the meeting</li>
              <li><strong>Location</strong> (job site or office)</li>
              <li><strong>Topic covered</strong> with enough detail to show what was discussed</li>
              <li><strong>Key safety points</strong> reviewed during the meeting</li>
              <li><strong>Attendee list</strong> with signatures</li>
              <li><strong>Follow-up items</strong> if any issues were raised</li>
            </ul>
          </div>

          <p>
            These documents should be stored for at least 5 years. During an inspection, OSHA may ask to see your training records going back several years.
          </p>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4">
            Industry-Specific Hazards to Address
          </h2>

          <p>
            Different trades face different risks. Here are the top hazards OSHA watches for in each industry:
          </p>

          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mt-6 mb-3">HVAC Contractors</h3>
          <ul className="space-y-1">
            <li>Electrical safety and lockout/tagout procedures</li>
            <li>Working with refrigerants (EPA 608 compliance)</li>
            <li>Ladder safety and fall protection</li>
            <li>Heat illness prevention</li>
            <li>Confined space entry</li>
          </ul>

          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mt-6 mb-3">Roofing Contractors</h3>
          <ul className="space-y-1">
            <li>Fall protection (OSHA's #1 cited violation)</li>
            <li>Ladder safety</li>
            <li>Heat illness prevention</li>
            <li>Proper lifting techniques</li>
            <li>Tool and equipment safety</li>
          </ul>

          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mt-6 mb-3">Landscaping Contractors</h3>
          <ul className="space-y-1">
            <li>Power equipment safety (mowers, trimmers, chainsaws)</li>
            <li>Pesticide and chemical handling</li>
            <li>Heat illness prevention</li>
            <li>Trenching and excavation safety</li>
            <li>Vehicle and trailer safety</li>
          </ul>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4">
            The Simple System That Keeps You Compliant
          </h2>

          <p>
            Here's the reality: most contractors know they should hold regular safety meetings. But between managing crews, meeting customers, handling estimates, and actually doing the work—safety documentation falls through the cracks.
          </p>

          <p>
            That's exactly why we built <strong>OSHA Mate Minutes</strong>.
          </p>

          <p>
            Every Monday at 6:00 AM, you receive a professionally written, OSHA-compliant safety meeting PDF in your inbox. The topics rotate through industry-specific hazards relevant to your trade. All you need to do is:
          </p>

          <ol className="space-y-2">
            <li><strong>1. Print the document</strong> – Takes 30 seconds</li>
            <li><strong>2. Review with your crew</strong> – 5-10 minutes at the start of the week</li>
            <li><strong>3. Have everyone sign</strong> – Proof of attendance</li>
            <li><strong>4. File it</strong> – You're done for the week</li>
          </ol>

          <p>
            No researching topics. No writing documents. No wondering if you're covering the right material. Just simple, consistent compliance—week after week.
          </p>

          <div className="bg-[#1e3a5f] text-white p-6 md:p-8 rounded-lg my-8 md:my-10">
            <h3 className="text-xl md:text-2xl font-bold mb-4">Ready to Simplify Your Safety Compliance?</h3>
            <p className="mb-6">
              Join hundreds of contractors who start every week with peace of mind. Your first 14 days are free—no credit card required to start.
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

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4">
            Quick Compliance Checklist
          </h2>

          <p>Use this checklist to assess your current safety program:</p>

          <div className="bg-gray-50 p-6 rounded-lg my-6">
            <ul className="space-y-3">
              <li className="flex items-center">
                <input type="checkbox" className="h-5 w-5 mr-3 rounded border-gray-300" />
                <span>Weekly safety meetings held consistently</span>
              </li>
              <li className="flex items-center">
                <input type="checkbox" className="h-5 w-5 mr-3 rounded border-gray-300" />
                <span>Written documentation for each meeting</span>
              </li>
              <li className="flex items-center">
                <input type="checkbox" className="h-5 w-5 mr-3 rounded border-gray-300" />
                <span>Attendance records with signatures</span>
              </li>
              <li className="flex items-center">
                <input type="checkbox" className="h-5 w-5 mr-3 rounded border-gray-300" />
                <span>Topics cover industry-specific hazards</span>
              </li>
              <li className="flex items-center">
                <input type="checkbox" className="h-5 w-5 mr-3 rounded border-gray-300" />
                <span>Records stored for 5+ years</span>
              </li>
              <li className="flex items-center">
                <input type="checkbox" className="h-5 w-5 mr-3 rounded border-gray-300" />
                <span>Easy access to records during inspection</span>
              </li>
            </ul>
          </div>

          <p>
            If you can't check every box, you may be at risk during an OSHA inspection. The good news is that starting a compliant safety program is easier than you think.
          </p>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4">
            The Bottom Line
          </h2>

          <p>
            OSHA compliance doesn't have to be a burden. With a simple weekly routine and proper documentation, you can protect your business, your crew, and your peace of mind.
          </p>

          <p>
            The contractors who stay ahead of compliance don't work harder—they work smarter. They have systems in place that make safety documentation automatic, so they can focus on running their business.
          </p>

          <p className="text-lg font-medium text-[#1e3a5f]">
            Ready to make OSHA compliance simple? <Link href="/auth"><span className="underline cursor-pointer">Start your free trial today</span></Link> and get your first safety meeting minutes this Monday.
          </p>

          <ResourceLinks />
          <RelatedArticles currentUrl="/blog/osha-compliance-guide" />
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
