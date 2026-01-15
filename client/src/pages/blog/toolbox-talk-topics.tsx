import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Menu, X, Wrench, Sun, Snowflake, Zap, HardHat, Shield } from "lucide-react";
import { useSEO, BlogPostSchema, BreadcrumbSchema } from "@/lib/seo";
import { RelatedArticles, ResourceLinks } from "@/components/RelatedArticles";

export default function ToolboxTalkTopics() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useSEO({
    title: "52 Toolbox Talk Topics for Contractors (2026 List)",
    description: "Complete list of toolbox talk topics for construction, HVAC, roofing, and landscaping crews. Weekly safety meeting ideas organized by season and trade.",
    canonical: "https://oshamateminutes.com/blog/toolbox-talk-topics",
    keywords: "toolbox talk topics, safety meeting topics, construction toolbox talks, weekly safety topics, contractor safety meetings, toolbox talk ideas",
    type: "article",
    publishedTime: "2025-01-15T00:00:00Z",
    author: "OSHA Mate Minutes",
  });

  return (
    <div className="min-h-screen bg-white">
      <BlogPostSchema
        title="52 Toolbox Talk Topics for Contractors (2026 List)"
        description="Complete list of toolbox talk topics for construction, HVAC, roofing, and landscaping crews."
        url="https://oshamateminutes.com/blog/toolbox-talk-topics"
        datePublished="2025-01-15T00:00:00Z"
        dateModified="2025-01-15T00:00:00Z"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://oshamateminutes.com/" },
        { name: "Blog", url: "https://oshamateminutes.com/blog" },
        { name: "Toolbox Talk Topics", url: "https://oshamateminutes.com/blog/toolbox-talk-topics" },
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
          52 Toolbox Talk Topics for Contractors (2026 List)
        </h1>
        
        <p className="text-gray-500 mb-8">
          A full year of weekly safety meeting topics for your crew
        </p>

        <div className="prose prose-base md:prose-lg max-w-none">
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Running out of ideas for your weekly safety meetings? You're not alone. Finding fresh, relevant toolbox talk topics week after week is one of the biggest challenges for small contractors trying to maintain OSHA compliance.
          </p>

          <p>
            We've compiled 52 toolbox talk topics—one for every week of the year—organized by season and trade relevance. Use this as your go-to resource for keeping your crew engaged and your documentation current.
          </p>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <Snowflake className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-blue-500 flex-shrink-0" />
            Winter Topics (January - March)
          </h2>

          <div className="bg-blue-50 p-6 rounded-lg my-6">
            <ol className="space-y-2">
              <li><strong>Week 1:</strong> Cold Stress Prevention - Recognizing hypothermia and frostbite</li>
              <li><strong>Week 2:</strong> Winter Driving Safety - Ice, snow, and vehicle preparation</li>
              <li><strong>Week 3:</strong> Slips, Trips, and Falls on Ice</li>
              <li><strong>Week 4:</strong> Proper Layering and Cold Weather PPE</li>
              <li><strong>Week 5:</strong> Space Heater Safety on Jobsites</li>
              <li><strong>Week 6:</strong> Carbon Monoxide Hazards from Fuel-Burning Equipment</li>
              <li><strong>Week 7:</strong> Ladder Safety in Winter Conditions</li>
              <li><strong>Week 8:</strong> Hand Tool Safety - Cold Weather Grip Issues</li>
              <li><strong>Week 9:</strong> Emergency Preparedness - Winter Storm Response</li>
              <li><strong>Week 10:</strong> Visibility and Reflective Gear in Low Light</li>
              <li><strong>Week 11:</strong> Stretching and Warm-Up Exercises Before Work</li>
              <li><strong>Week 12:</strong> Vehicle and Equipment Pre-Start Inspections</li>
              <li><strong>Week 13:</strong> Transitioning to Spring - Changing Hazards</li>
            </ol>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <Wrench className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-green-500 flex-shrink-0" />
            Spring Topics (April - June)
          </h2>

          <div className="bg-green-50 p-6 rounded-lg my-6">
            <ol className="space-y-2" start={14}>
              <li><strong>Week 14:</strong> Trenching and Excavation Safety</li>
              <li><strong>Week 15:</strong> Electrical Safety - Ground Fault Protection</li>
              <li><strong>Week 16:</strong> Scaffold Safety Fundamentals</li>
              <li><strong>Week 17:</strong> Personal Fall Arrest Systems</li>
              <li><strong>Week 18:</strong> Hazard Communication and SDS Sheets</li>
              <li><strong>Week 19:</strong> Power Tool Safety</li>
              <li><strong>Week 20:</strong> Hearing Protection</li>
              <li><strong>Week 21:</strong> Eye and Face Protection</li>
              <li><strong>Week 22:</strong> Respiratory Protection Basics</li>
              <li><strong>Week 23:</strong> Early Heat Illness Prevention</li>
              <li><strong>Week 24:</strong> Tick and Insect Bite Prevention</li>
              <li><strong>Week 25:</strong> Severe Weather Awareness - Tornadoes and Lightning</li>
              <li><strong>Week 26:</strong> Mid-Year Safety Review</li>
            </ol>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <Sun className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            Summer Topics (July - September)
          </h2>

          <div className="bg-orange-50 p-6 rounded-lg my-6">
            <ol className="space-y-2" start={27}>
              <li><strong>Week 27:</strong> Heat Illness - Recognition and Response</li>
              <li><strong>Week 28:</strong> Hydration and Work/Rest Cycles</li>
              <li><strong>Week 29:</strong> Sun Protection and Skin Cancer Prevention</li>
              <li><strong>Week 30:</strong> Working Safely in Attics and Confined Spaces</li>
              <li><strong>Week 31:</strong> Ladder Safety Refresher</li>
              <li><strong>Week 32:</strong> Roofing Safety - Hot Weather Considerations</li>
              <li><strong>Week 33:</strong> Dehydration and Its Effects on Safety</li>
              <li><strong>Week 34:</strong> First Aid Basics</li>
              <li><strong>Week 35:</strong> Fire Extinguisher Use and Placement</li>
              <li><strong>Week 36:</strong> Housekeeping and Jobsite Organization</li>
              <li><strong>Week 37:</strong> Crane and Rigging Safety</li>
              <li><strong>Week 38:</strong> Fatigue Management</li>
              <li><strong>Week 39:</strong> End of Summer Safety Recap</li>
            </ol>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <HardHat className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-amber-600 flex-shrink-0" />
            Fall Topics (October - December)
          </h2>

          <div className="bg-amber-50 p-6 rounded-lg my-6">
            <ol className="space-y-2" start={40}>
              <li><strong>Week 40:</strong> Fall Protection Awareness Week</li>
              <li><strong>Week 41:</strong> Forklift and Material Handling Safety</li>
              <li><strong>Week 42:</strong> Back Injury Prevention</li>
              <li><strong>Week 43:</strong> Lock Out/Tag Out Procedures</li>
              <li><strong>Week 44:</strong> Struck-By Hazards</li>
              <li><strong>Week 45:</strong> Caught-In/Between Hazards</li>
              <li><strong>Week 46:</strong> Hand and Finger Safety</li>
              <li><strong>Week 47:</strong> Preparing for Cold Weather Work</li>
              <li><strong>Week 48:</strong> Holiday Safety - Rushing and Distraction</li>
              <li><strong>Week 49:</strong> Electrical Safety During Holiday Decorating</li>
              <li><strong>Week 50:</strong> Year-End Equipment Inspections</li>
              <li><strong>Week 51:</strong> Incident Review and Lessons Learned</li>
              <li><strong>Week 52:</strong> Annual Safety Goals for Next Year</li>
            </ol>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <Zap className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            Trade-Specific Bonus Topics
          </h2>

          <h3 className="text-lg font-bold text-[#1e3a5f] mt-6 mb-3">For HVAC Contractors:</h3>
          <ul className="space-y-1">
            <li>Refrigerant Handling Safety</li>
            <li>Electrical Panel Safety</li>
            <li>Working in Attics and Crawl Spaces</li>
            <li>Sheet Metal Handling and Cuts</li>
          </ul>

          <h3 className="text-lg font-bold text-[#1e3a5f] mt-6 mb-3">For Roofing Contractors:</h3>
          <ul className="space-y-1">
            <li>Steep Roof Fall Protection</li>
            <li>Hot Tar and Torch Safety</li>
            <li>Ladder Access and Egress</li>
            <li>Material Handling on Roofs</li>
          </ul>

          <h3 className="text-lg font-bold text-[#1e3a5f] mt-6 mb-3">For Landscaping Contractors:</h3>
          <ul className="space-y-1">
            <li>Chainsaw and Brush Cutter Safety</li>
            <li>Trailer and Towing Safety</li>
            <li>Pesticide and Herbicide Handling</li>
            <li>Mower and Equipment Safety</li>
          </ul>

          <h2 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mt-8 md:mt-10 mb-4 flex items-center">
            <Shield className="h-5 w-5 md:h-6 md:w-6 mr-2 md:mr-3 text-orange-500 flex-shrink-0" />
            Tips for Effective Toolbox Talks
          </h2>

          <ul className="space-y-2">
            <li><strong>Keep it short:</strong> 10-15 minutes maximum</li>
            <li><strong>Make it relevant:</strong> Connect to current work or recent incidents</li>
            <li><strong>Encourage questions:</strong> Let workers share their experiences</li>
            <li><strong>Document attendance:</strong> Have everyone sign in</li>
            <li><strong>Follow up:</strong> Reinforce key points throughout the week</li>
          </ul>

          <div className="bg-[#1e3a5f] text-white p-6 md:p-8 rounded-lg my-8 md:my-10">
            <h3 className="text-xl md:text-2xl font-bold mb-4">Get Pre-Written Toolbox Talks Every Week</h3>
            <p className="mb-6">
              Stop scrambling for topics. OSHA Mate Minutes delivers ready-to-use safety meeting content to your inbox every Monday—complete with talking points and documentation.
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
            Consistent weekly toolbox talks are one of the most effective ways to reduce injuries and demonstrate OSHA compliance. With this list, you have a full year of topics ready to go.
          </p>

          <p className="text-lg font-medium text-[#1e3a5f]">
            Want these topics delivered as ready-to-use safety meeting minutes? <Link href="/auth"><span className="underline cursor-pointer">Try OSHA Mate Minutes free for 14 days</span></Link>.
          </p>

          <ResourceLinks />
          <RelatedArticles currentUrl="/blog/toolbox-talk-topics" />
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
