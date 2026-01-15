import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Menu, X, FileText, CheckCircle, Download, Clock, Users } from "lucide-react";
import { useSEO, BlogPostSchema, BreadcrumbSchema } from "@/lib/seo";
import { RelatedArticles, ResourceLinks } from "@/components/RelatedArticles";

export default function SafetyMeetingTemplate() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useSEO({
    title: "Safety Meeting Minutes Template (Free Download)",
    description: "Free safety meeting minutes template for contractors. OSHA-compliant format with attendance tracking, topics covered, and documentation requirements.",
    canonical: "https://oshamateminutes.com/blog/safety-meeting-template",
    keywords: "safety meeting minutes template, toolbox talk template, safety meeting form, OSHA meeting documentation, contractor safety template, safety meeting sign in sheet",
    type: "article",
    publishedTime: "2025-01-15T00:00:00Z",
    author: "OSHA Mate Minutes",
  });

  return (
    <div className="min-h-screen bg-white">
      <BlogPostSchema
        title="Safety Meeting Minutes Template (Free Download)"
        description="Free safety meeting minutes template for contractors with OSHA-compliant format and attendance tracking."
        url="https://oshamateminutes.com/blog/safety-meeting-template"
        datePublished="2025-01-15T00:00:00Z"
        dateModified="2025-01-15T00:00:00Z"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://oshamateminutes.com/" },
        { name: "Blog", url: "https://oshamateminutes.com/blog" },
        { name: "Safety Meeting Template", url: "https://oshamateminutes.com/blog/safety-meeting-template" },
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
          Safety Meeting Minutes Template: What Every Contractor Needs
        </h1>
        
        <p className="text-gray-500 mb-8">
          The essential elements for OSHA-compliant safety documentation
        </p>

        <div className="prose prose-base md:prose-lg max-w-none">
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Proper documentation is the foundation of any safety program. When an OSHA inspector arrives, your safety meeting minutes are often the first thing they'll ask to see. Having a solid template ensures you capture everything you need—every time.
          </p>

          <p>
            This guide covers what should be in your safety meeting minutes template, common mistakes to avoid, and how to make documentation quick and painless.
          </p>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <FileText className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            Essential Elements of Safety Meeting Minutes
          </h2>

          <p>
            Your safety meeting documentation should include these key elements:
          </p>

          <div className="bg-gray-50 p-6 rounded-lg my-6">
            <ul className="space-y-4">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong>Date and Time</strong>
                  <p className="text-gray-600">When the meeting was held (date, start time, end time)</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong>Location</strong>
                  <p className="text-gray-600">Where the meeting took place (jobsite address, office, etc.)</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong>Meeting Leader</strong>
                  <p className="text-gray-600">Who conducted the safety meeting</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong>Topic Covered</strong>
                  <p className="text-gray-600">The main safety subject discussed</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong>Key Points Discussed</strong>
                  <p className="text-gray-600">Summary of the information presented</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong>Attendee Names and Signatures</strong>
                  <p className="text-gray-600">Who was present (printed name + signature)</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong>Questions or Concerns Raised</strong>
                  <p className="text-gray-600">Any issues brought up by attendees</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong>Action Items</strong>
                  <p className="text-gray-600">Follow-up tasks identified during the meeting</p>
                </div>
              </li>
            </ul>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <Download className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            Sample Safety Meeting Minutes Template
          </h2>

          <div className="border-2 border-[#1e3a5f] rounded-lg p-6 my-6 bg-white">
            <div className="text-center border-b pb-4 mb-4">
              <h3 className="text-xl font-bold text-[#1e3a5f]">SAFETY MEETING MINUTES</h3>
              <p className="text-gray-600">[Company Name]</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="font-medium">Date: ________________</p>
                <p className="font-medium mt-2">Start Time: ________________</p>
              </div>
              <div>
                <p className="font-medium">Location: ________________</p>
                <p className="font-medium mt-2">End Time: ________________</p>
              </div>
            </div>

            <div className="mb-6">
              <p className="font-medium">Meeting Conducted By: ________________</p>
            </div>

            <div className="mb-6">
              <p className="font-bold text-[#1e3a5f] mb-2">TOPIC COVERED:</p>
              <div className="border-b border-gray-300 pb-2">________________</div>
            </div>

            <div className="mb-6">
              <p className="font-bold text-[#1e3a5f] mb-2">KEY POINTS DISCUSSED:</p>
              <ul className="space-y-2">
                <li className="border-b border-gray-300">1. ________________</li>
                <li className="border-b border-gray-300">2. ________________</li>
                <li className="border-b border-gray-300">3. ________________</li>
                <li className="border-b border-gray-300">4. ________________</li>
              </ul>
            </div>

            <div className="mb-6">
              <p className="font-bold text-[#1e3a5f] mb-2">QUESTIONS/CONCERNS RAISED:</p>
              <div className="border-b border-gray-300 pb-2">________________</div>
            </div>

            <div className="mb-6">
              <p className="font-bold text-[#1e3a5f] mb-2">ACTION ITEMS:</p>
              <div className="border-b border-gray-300 pb-2">________________</div>
            </div>

            <div>
              <p className="font-bold text-[#1e3a5f] mb-2">ATTENDANCE (Print Name & Sign):</p>
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Name</th>
                    <th className="text-left py-2">Signature</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b"><td className="py-2">1.</td><td></td></tr>
                  <tr className="border-b"><td className="py-2">2.</td><td></td></tr>
                  <tr className="border-b"><td className="py-2">3.</td><td></td></tr>
                  <tr className="border-b"><td className="py-2">4.</td><td></td></tr>
                  <tr className="border-b"><td className="py-2">5.</td><td></td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <Clock className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            How Long to Keep Safety Meeting Records
          </h2>

          <p>
            OSHA doesn't specify exactly how long to keep safety meeting documentation, but best practices recommend:
          </p>

          <ul className="space-y-2">
            <li><strong>Minimum 5 years</strong> - This covers most statute of limitations periods</li>
            <li><strong>Duration of employment + 5 years</strong> - For any employee-specific training records</li>
            <li><strong>Permanently</strong> - For any documentation related to injuries or near-misses</li>
          </ul>

          <p>
            When in doubt, keep records longer. Storage is cheap; OSHA citations are expensive.
          </p>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <Users className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            Common Template Mistakes to Avoid
          </h2>

          <div className="bg-red-50 p-6 rounded-lg my-6">
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-red-500 font-bold mr-2">✗</span>
                <span><strong>Missing signatures</strong> - Printed names alone aren't sufficient</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 font-bold mr-2">✗</span>
                <span><strong>Vague topics</strong> - "Safety" isn't a topic; "Fall Protection for Roof Work" is</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 font-bold mr-2">✗</span>
                <span><strong>No date or time</strong> - Every meeting needs a clear timestamp</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 font-bold mr-2">✗</span>
                <span><strong>Inconsistent formatting</strong> - Use the same template every week</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 font-bold mr-2">✗</span>
                <span><strong>No key points</strong> - Summarize what was actually discussed</span>
              </li>
            </ul>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4">
            Digital vs. Paper Documentation
          </h2>

          <p>
            Both are acceptable for OSHA compliance. The key is consistency and accessibility. Digital records are easier to search and store, but paper records work fine if you have an organized filing system.
          </p>

          <p>
            Whatever method you choose, make sure records are:
          </p>

          <ul className="space-y-1">
            <li>Easily retrievable during an inspection</li>
            <li>Protected from loss or damage</li>
            <li>Organized chronologically</li>
            <li>Include all required elements</li>
          </ul>

          <div className="bg-[#1e3a5f] text-white p-6 md:p-8 rounded-lg my-8 md:my-10">
            <h3 className="text-xl md:text-2xl font-bold mb-4">Skip the Template Hassle</h3>
            <p className="mb-6">
              OSHA Mate Minutes delivers professionally formatted, topic-complete safety meeting minutes to your inbox every Monday. Just add signatures and you're done—documentation handled.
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
            A good safety meeting minutes template ensures you capture consistent, complete documentation every week. This isn't just about checking a box—it's about building a defensible record that protects your business.
          </p>

          <p className="text-lg font-medium text-[#1e3a5f]">
            Want safety meeting content and documentation delivered automatically? <Link href="/auth"><span className="underline cursor-pointer">Try OSHA Mate Minutes free for 14 days</span></Link>.
          </p>

          <ResourceLinks />
          <RelatedArticles currentUrl="/blog/safety-meeting-template" />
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
