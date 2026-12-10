import { lazy, Suspense } from "react";
import { usePathname } from "../hooks/usePathname";
import Home from "../pages/Home";
import About from "../pages/About";
import Pricing from "../pages/Pricing";
import Contact from "../pages/Contact";
import Blog from "../pages/Blog";
import BlogPost from "../pages/BlogPost";
import Platform from "../pages/Platform";
import UseCases from "../pages/UseCases";
import Technology from "../pages/Technology";
import Developers from "../pages/Developers";
import AgentIntelligence from "../pages/AgentIntelligence";
import SalesCallAnalytics from "../pages/SalesCallAnalytics";
import AiCallMonitoring from "../pages/AiCallMonitoring";
import IndianLanguageSpeechAnalytics from "../pages/IndianLanguageSpeechAnalytics";
import ToolsHub from "../pages/ToolsHub";
import CallQaCalculator from "../pages/tools/CallQaCalculator";
import SalesCallScorecard from "../pages/tools/SalesCallScorecard";
import SecurityTrust from "../pages/SecurityTrust";
import Compare from "../pages/Compare";
import Privacy from "../pages/Privacy";
import Terms from "../pages/Terms";
import NotFound from "../pages/NotFound";

// Code-split secondary, interactive, and admin routes to keep the main bundle lean
const Waitlist = lazy(() => import("../pages/Waitlist"));
const WaitlistAdmin = lazy(() => import("../pages/WaitlistAdmin"));
const ContactAdmin = lazy(() => import("../pages/ContactAdmin"));
const ComingSoon = lazy(() => import("../pages/ComingSoon"));
const ForbiddenProductVault = lazy(() => import("../pages/ForbiddenProductVault"));
const CallCenterQAValidation = lazy(() => import("../pages/CallCenterQAValidation"));
const CCValidationAdmin = lazy(() => import("../pages/CCValidationAdmin"));
const Team = lazy(() => import("../pages/Team"));

function LazyFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="w-6 h-6 rounded-full border-2 border-primary-600 border-t-transparent animate-spin" />
    </div>
  );
}

export default function PageRouter() {
  const pathname = usePathname();

  if (pathname.startsWith("/blog/") && pathname.length > "/blog/".length) {
    const slug = pathname.slice("/blog/".length);
    return <BlogPost slug={slug} />;
  }

  switch (pathname) {
    case "/":
      return <Home />;
    case "/platform":
      return <Platform />;
    case "/use-cases":
      return <UseCases />;
    case "/technology":
      return <Technology />;
    case "/pricing":
      return <Pricing />;
    case "/developers":
      return <Developers />;
    case "/blog":
      return <Blog />;
    case "/contact":
      return <Contact />;
    case "/about":
      return <About />;
    case "/agent-intelligence":
      return <AgentIntelligence />;
    case "/sales-call-analytics":
      return <SalesCallAnalytics />;
    case "/ai-call-monitoring":
      return <AiCallMonitoring />;
    case "/indian-language-speech-analytics":
      return <IndianLanguageSpeechAnalytics />;
    case "/tools":
      return <ToolsHub />;
    case "/tools/call-qa-roi-calculator":
      return <CallQaCalculator />;
    case "/tools/sales-call-scorecard":
      return <SalesCallScorecard />;
    case "/security":
      return <SecurityTrust />;
    case "/compare":
      return <Compare />;
    case "/privacy":
      return <Privacy />;
    case "/terms":
      return <Terms />;
    case "/team":
      return (
        <Suspense fallback={<LazyFallback />}>
          <Team />
        </Suspense>
      );
    case "/waitlist":
      return (
        <Suspense fallback={<LazyFallback />}>
          <Waitlist />
        </Suspense>
      );
    case "/coming-soon":
      return (
        <Suspense fallback={<LazyFallback />}>
          <ComingSoon />
        </Suspense>
      );
    case "/the-forbidden-archive":
      return (
        <Suspense fallback={<LazyFallback />}>
          <ForbiddenProductVault />
        </Suspense>
      );
    case "/admin/waitlist":
      return (
        <Suspense fallback={<LazyFallback />}>
          <WaitlistAdmin />
        </Suspense>
      );
    case "/admin/contact":
      return (
        <Suspense fallback={<LazyFallback />}>
          <ContactAdmin />
        </Suspense>
      );
    case "/call-center-qa":
      return (
        <Suspense fallback={<LazyFallback />}>
          <CallCenterQAValidation />
        </Suspense>
      );
    case "/admin/cc-validation":
      return (
        <Suspense fallback={<LazyFallback />}>
          <CCValidationAdmin />
        </Suspense>
      );
    default:
      return <NotFound />;
  }
}
