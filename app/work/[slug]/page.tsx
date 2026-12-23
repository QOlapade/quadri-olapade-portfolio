import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type CaseStudy = {
  name: string;
  category: string;
  status: string;
  summary: string;
  challenge: string;
  approach: string;
  architecture: string[];
  decisions: string[];
  evidence: string[];
  limitations: string[];
  repository: string;
  repositoryUrl: string;
  /** Only public repositories are linked; private ones would show visitors a GitHub "not found" page. */
  repositoryPublic?: boolean;
  screenshot?: { src: string; alt: string; caption: string; width: number; height: number };
  relatedRepository?: string;
  relatedRepositoryUrl?: string;
};

const studies: Record<string, CaseStudy> = {
  "nexus-os": {
    name: "NEXUS OS",
    category: "AI-native operating environment",
    status: "In development · release qualification outstanding",
    summary: "A voice-first, AI-native desktop operating environment designed around coordinated specialist agents, controlled application access and an independent policy layer.",
    challenge: "An AI operating environment must do more than respond to prompts. It needs to coordinate work across services and applications while making permissions, execution boundaries, failures and human oversight explicit.",
    approach: "The architecture separates orchestration from execution. A Master Agent delegates work to specialist services; agents do not call applications or models directly, instead using adapters, a model gateway and policy controls.",
    architecture: [
      "A Linux-based desktop environment with a native voice-first task shell.",
      "A service-oriented workspace covering master-agent orchestration, autonomy, communications, hardware, networking, operations, updates and voice.",
      "A model gateway that is local-first on new installations, with cloud providers enabled only by explicit configuration.",
      "A policy service using task passes, Cedar policies and content scanning to produce allow, ask or refuse decisions.",
      "Authenticated inter-process communication, a service registry and a durable event bus."
    ],
    decisions: [
      "Treat policy enforcement as an independent system boundary rather than relying on agent instructions.",
      "Keep local inference as the default and make cloud model use opt-in.",
      "Require explicit human confirmation for privileged operating-system changes, with single-use signed approval.",
      "Use release gates and evidence records rather than equating merged code with a releasable operating system."
    ],
    evidence: [
      "The repository documents 18 system services and 19 workspace packages.",
      "The 1.0 execution tracker records an integrated baseline and active application-runtime work.",
      "The tracker explicitly records the release as not ready, with VM qualification, image verification, security review and end-to-end evidence still outstanding."
    ],
    limitations: [
      "NEXUS OS 1.0 is not represented as released or production-ready.",
      "The current execution tracker identifies open work in application lifecycle integration, signed confirmation, security review and VM qualification.",
      "The project’s autonomous ambition should be distinguished from the capabilities that have passed end-to-end qualification."
    ],
    repository: "QOlapade/NEXUS-OS",
    repositoryUrl: "https://github.com/QOlapade/NEXUS-OS"
  },
  "cultivanode": {
    name: "CultivaNode",
    category: "Agricultural technology · farm intelligence",
    status: "In development · hosted and field validation tracked separately",
    summary: "A connected agriculture platform bringing farm operations, service providers, marketplace activity and farmer decision support into a shared digital environment.",
    challenge: "Agricultural activity is fragmented across farm records, machinery and labour services, input and produce markets, weather information and advisory support. The product direction is to connect these workflows without treating unverified data or automated advice as authoritative.",
    approach: "The platform uses shared web and mobile applications over a common Supabase backend. Its product areas include identity and roles, farms and plots, nearby listings, service workflows, records, notifications and the Farm Intelligence Engine.",
    architecture: [
      "Next.js web application and Expo React Native mobile application in a Turborepo monorepo.",
      "Shared TypeScript packages for types, validation, role definitions, money handling and design tokens.",
      "Supabase Postgres with Row Level Security, migrations, Edge Functions, private storage and scheduled jobs.",
      "Role and permission models separating user-requested roles from privileged administrator roles.",
      "A Farm Intelligence Engine direction based on farm context, recorded evidence, provenance, audited recommendations and feedback."
    ],
    decisions: [
      "Use one backend for web and mobile to reduce divergence in data and access rules.",
      "Make permissions database-enforced through RLS and explicit function grants, not merely hidden interface controls.",
      "Track code, automated tests, hosted migrations, feature flags, device tests, payment callbacks and field-pilot evidence as separate release dimensions.",
      "Keep test-only identity and SMS providers clearly distinguished from live integrations."
    ],
    evidence: [
      "The repository documents CI for typecheck, lint, unit tests and database tests, including pgTAP permission checks.",
      "The release ledger dated 29 November 2026 records production and staging migration state, feature flags and integration status.",
      "The ledger records that some marketplace, payment, device and field-pilot gates remain pending; enabled code is not automatically treated as a live service."
    ],
    limitations: [
      "The release ledger is a dated operational snapshot and must be refreshed before making present-day deployment claims.",
      "The Yorùbá translation is identified in the README as a draft requiring native-speaker review.",
      "Real-device testing, live payment gateway callbacks and field-pilot evidence are distinct from automated CI success."
    ],
    repository: "farmconnect-ux/cultivanode",
    repositoryUrl: "https://github.com/farmconnect-ux/cultivanode",
    screenshot: {
      src: "/projects/cultivanode-dashboard.webp",
      alt: "CultivaNode farmer dashboard showing farm weather, tasks that need attention and farm totals",
      caption: "The farmer dashboard, shown with a demo account.",
      width: 1600,
      height: 1000
    }
  },
  "chowkart": {
    name: "ChowKart",
    category: "Food planning · grocery intelligence",
    status: "In development",
    summary: "A household food-planning product that translates a naira budget into a market-aware grocery basket and meals that the basket can realistically support.",
    challenge: "Household meal planning often separates recipe choice from purchasing power, local market prices and ingredients already available at home. This can produce attractive meal plans that cannot actually be purchased or cooked within the stated budget.",
    approach: "The product is designed around a connected decision sequence: budget defines purchasing power; selected markets provide price estimates; household stock constrains ingredient demand; validated recipes define feasible meals; and an optimiser selects a suitable combination.",
    architecture: [
      "React 19, Vite and Tailwind CSS 4 frontend delivered as an installable progressive web app.",
      "Supabase authentication and Postgres with Row Level Security for user and market data.",
      "Market and shop price records, with sample catalogue prices separated from prices entered by administrators.",
      "A server-side Chowie assistant integration using the Anthropic Messages API.",
      "Database tests covering user data isolation, administrator price controls and the initial status of price reports."
    ],
    decisions: [
      "Keep AI chat separate from deterministic budget, price and recipe calculations.",
      "Aggregate grocery demand from the selected meal plan rather than treating recipe ingredients as disconnected suggestions.",
      "Respect household, cultural and dietary constraints during recipe selection.",
      "Treat market price integrity and ingredient availability as core feasibility requirements."
    ],
    evidence: [
      "The README documents the budget-to-grocery-to-meal product workflow and its application stack.",
      "The README documents Supabase RLS and database access-rule tests.",
      "The current product direction includes market-specific pricing and a separate admin area for users, markets, recipes, support and activity."
    ],
    limitations: [
      "The existence of the planning workflow does not by itself prove that every basket is optimal or every price is current.",
      "Market price freshness depends on the quality and recency of submitted market data.",
      "Recipe suitability and cultural filtering require continuing audit and stress testing against real household scenarios."
    ],
    repository: "QOlapade/ChowKart",
    repositoryUrl: "https://github.com/QOlapade/ChowKart",
    repositoryPublic: true,
    screenshot: {
      src: "/projects/chowkart-planner.webp",
      alt: "ChowKart meal and grocery planner with budget, household and planning days on the left and a market receipt with the planned meals on the right",
      caption: "The meal and grocery planner, signed in.",
      width: 1360,
      height: 761
    }
  },
  "home-intelligence-hub": {
    name: "Home Intelligence Hub",
    category: "Intelligent infrastructure · home automation",
    status: "Prototype / development",
    summary: "A self-hosted home and infrastructure intelligence platform connecting multiple AI providers to Home Assistant, voice interfaces, virtualisation, network monitoring and operational alerts.",
    challenge: "A connected home can expose many separate control surfaces and monitoring tools. The engineering challenge is to unify observation and interaction while preventing an AI assistant from becoming an unrestricted control channel.",
    approach: "The system combines AI provider routing with deterministic monitoring and explicit control boundaries. Routine health checks are performed without an AI call; higher-risk actions are subject to approval and emergency-stop controls.",
    architecture: [
      "A Python service integrating cloud AI providers and local Ollama inference.",
      "Home Assistant integration for entity discovery, state retrieval and device service calls.",
      "Alexa voice interaction with request-signature verification.",
      "Proxmox, network and Pi-hole connectors for infrastructure state and diagnostics.",
      "SQLite-backed memory, audit and notification records, with Telegram and Alexa alert channels."
    ],
    decisions: [
      "Use deterministic network and infrastructure probes for routine health monitoring instead of spending tokens on predictable checks.",
      "Separate read operations from control actions and require approval for higher-risk tools.",
      "Provide emergency-stop and read-only modes to suspend AI writes while retaining monitoring.",
      "Apply quiet hours to non-critical voice notifications."
    ],
    evidence: [
      "The README documents five AI providers, including local Ollama, and integrations with Home Assistant, Alexa, Proxmox and Pi-hole.",
      "The source includes Alexa request verification, Home Assistant tool schemas, approval records and deterministic health monitoring.",
      "The monitoring implementation records incidents and recovery events and applies configurable quiet hours."
    ],
    limitations: [
      "A repository feature description is not proof of continuous operation or a completed security assessment.",
      "Integration reliability depends on the availability and correct configuration of local services and provider credentials.",
      "The portfolio does not publish private network addresses, credentials or household device identifiers."
    ],
    repository: "QOlapade/home-intelligence-hub",
    repositoryUrl: "https://github.com/QOlapade/home-intelligence-hub"
  },
  "body-measurement-system": {
    name: "Body Measurement System",
    category: "Computer vision · clothing measurement",
    status: "Foundation and algorithm development",
    summary: "A smartphone-based clothing measurement system using guided front and side capture, adaptive quality checks, height-based scale calibration and hybrid mobile-cloud processing.",
    challenge: "Photographs do not directly provide reliable three-dimensional body dimensions. Camera geometry, pose, occlusion, clothing, reconstruction uncertainty and anatomical measurement definitions all affect the result.",
    approach: "The system begins with front and side views and requests targeted additional images when quality or reconstruction diagnostics are insufficient. Mobile processing handles capture guidance and initial quality checks; cloud workers handle reconstruction, calibration and anthropometry.",
    architecture: [
      "React Native capture client for session management, camera metadata and quality feedback.",
      "FastAPI orchestration layer for consent, authentication, validation, job lifecycle and signed storage access.",
      "Vision services for segmentation, pose landmarks and image diagnostics.",
      "Replaceable multi-view reconstruction provider, followed by metric calibration and mesh validation.",
      "Anthropometry and measurement QA services that retain provenance and uncertainty before garment-specific calculations."
    ],
    decisions: [
      "Use the user's entered barefoot height as a global scale constraint, not as proof that horizontal dimensions are accurate.",
      "Treat front and side photographs as separate camera observations rather than assuming a calibrated stereo pair.",
      "Reject or flag invalid contours and uncertain anatomical regions instead of silently returning precise-looking values.",
      "Require comparison against standardised manual measurements before presenting outputs as suitable for tailoring."
    ],
    evidence: [
      "The repository contains architecture and algorithm specifications for capture, reconstruction, scale calibration, circumference extraction and uncertainty.",
      "The documented circumference method uses anatomically defined section planes and a closed mesh contour perimeter.",
      "The README identifies reconstruction-provider selection, licensing and a measurement validation dataset as early milestones."
    ],
    limitations: [
      "No validated centimetre-level accuracy claim is made.",
      "Height-based scaling cannot independently establish chest, waist or hip accuracy.",
      "Representative ground-truth measurements, repeatability studies and model-specific validation remain necessary."
    ],
    repository: "QOlapade/body-measurement-system",
    repositoryUrl: "https://github.com/QOlapade/body-measurement-system"
  },
  "healthplus": {
    name: "Healthplus+ and Health Switch",
    category: "Healthcare technology · interoperability",
    status: "Working prototype · external integrations remain incomplete",
    summary: "A connected healthcare platform concept linking patients, hospitals, clinicians, pharmacies and supporting services through consent-aware records and coordinated workflows.",
    challenge: "Healthcare journeys are fragmented across appointments, clinical records, prescriptions, diagnostics, pharmacy fulfilment, payments and referrals. A connected system must coordinate these processes while protecting patient information and preserving accountability.",
    approach: "The prototype models a multi-party healthcare network with patient-controlled sharing, facility roles, audited emergency access and workflow-specific permissions. It also explores interoperability through a FHIR R4 API and a distinct Health Switch integration layer.",
    architecture: [
      "Patient, hospital, clinician, pharmacy, laboratory and platform-administration roles.",
      "Health IDs and consent-based record access, with audited emergency break-glass access.",
      "Clinical workflows for visits, prescriptions, laboratory results, referrals and radiology.",
      "Facility billing, Paystack payment flows, wallet ledger and withdrawal workflows.",
      "FHIR R4 interfaces and a standalone Health Switch service for consent-aware record exchange, FHIR R4 and HL7 v2 adapters, e-prescription routing, referrals, laboratory workflows and offline clinic operations."
    ],
    decisions: [
      "Make patient consent and facility context central to record access.",
      "Use signed prescriptions and pharmacy-side verification to detect tampering.",
      "Keep operational states and audit events visible across clinical and administrative workflows.",
      "Distinguish prototype workflows from external integrations that require partner access or regulatory coordination."
    ],
    evidence: [
      "The repository README describes a working prototype and documents implemented workflow areas across clinical, pharmacy, finance and interoperability functions.",
      "The README identifies NIN as unverified until NIMC integration is added.",
      "Several external integrations are described as demo, simulator or pending connection rather than live national services."
    ],
    limitations: [
      "The project is a working prototype, not evidence of regulatory approval or production clinical deployment.",
      "NIN verification, NHIA claims and other external integrations require confirmed access and operational validation.",
      "Clinical safety, privacy, security and interoperability require independent review before real patient use."
    ],
    repository: "QOlapade/healthplus",
    repositoryUrl: "https://github.com/QOlapade/healthplus",
    relatedRepository: "QOlapade/healthplus-switch",
    relatedRepositoryUrl: "https://github.com/QOlapade/healthplus-switch"
  }
};

export function generateStaticParams() {
  return Object.keys(studies).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = studies[slug];
  if (!study) return {};
  const title = `${study.name} | Quadri Olapade`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title, description: study.summary, type: "article", url: `/work/${slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = studies[slug];
  if (!study) notFound();

  return (
    <main className="case-page" id="main-content">
      <a className="skip-link" href="#main-content">Skip to content</a><header className="case-header">
        <Link href="/" className="case-brand">QO <span> / THE SYSTEMS BUILDER</span></Link>
        <Link href="/#work" className="case-back">← All selected work</Link>
      </header>
      <section className="case-hero">
        <p className="case-eyebrow">SELECTED WORK / CASE STUDY</p>
        <p className="case-category">{study.category}</p>
        <h1>{study.name}</h1>
        <p className="case-summary">{study.summary}</p>
        <div className="case-meta"><span>{study.status}</span>{study.repositoryPublic ? <a href={study.repositoryUrl} target="_blank" rel="noreferrer">View source repository ↗</a> : <span className="case-private">Source code in a private repository</span>}</div>
      </section>
      {study.screenshot && (
        <figure className="case-shot">
          <Image src={study.screenshot.src} alt={study.screenshot.alt} width={study.screenshot.width} height={study.screenshot.height} sizes="(max-width: 1120px) 90vw, 1000px" />
          <figcaption>{study.screenshot.caption}</figcaption>
        </figure>
      )}
      <section className="case-content">
        <article className="case-section">
          <p className="case-index">01 / THE CHALLENGE</p>
          <div><h2>The problem worth solving.</h2><p>{study.challenge}</p></div>
        </article>
        <article className="case-section">
          <p className="case-index">02 / THE APPROACH</p>
          <div><h2>From problem to system.</h2><p>{study.approach}</p></div>
        </article>
        <article className="case-section">
          <p className="case-index">03 / SYSTEM DESIGN</p>
          <div><h2>Architecture and components.</h2><ul>{study.architecture.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </article>
        <article className="case-section">
          <p className="case-index">04 / ENGINEERING DECISIONS</p>
          <div><h2>Why the system is designed this way.</h2><ul>{study.decisions.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </article>
        <article className="case-section">
          <p className="case-index">05 / IMPLEMENTATION EVIDENCE</p>
          <div><h2>What the repository supports.</h2><ul>{study.evidence.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </article>
        <article className="case-section case-limitations">
          <p className="case-index">06 / STATUS AND LIMITATIONS</p>
          <div><h2>What remains to be proven.</h2><ul>{study.limitations.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </article>
      </section>
      <section className="case-contact">
        <p>HAVE A RELATED CHALLENGE?</p>
        <h2>Let&apos;s discuss what a useful system could look like.</h2>
        <a href="mailto:quadriolapade@gmail.com?subject=Project%20or%20Partnership%20Enquiry">Start a conversation ↗</a>
      </section>
      <footer className="case-footer"><span>© {new Date().getFullYear()} Quadri Olapade</span>{study.repositoryPublic && <a href={study.repositoryUrl} target="_blank" rel="noreferrer">{study.repository} ↗</a>}<Link href="/#work">Back to portfolio ↑</Link></footer>
    </main>
  );
}
