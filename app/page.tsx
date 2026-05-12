"use client";

import { useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  CheckCircle,
  ChevronRight,
  Globe,
  Package,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";
import RiskAnalyzer from "@/components/RiskAnalyzer";

const features = [
  {
    icon: Bell,
    title: "Real-Time Disruption Alerts",
    description:
      "Monitor geopolitical events, weather, port congestion, and financial distress signals across your entire supplier network. Get notified before your competitors.",
  },
  {
    icon: BarChart3,
    title: "Supplier Risk Scoring",
    description:
      "Every supplier gets a live SupplySync Risk Score (0–100) based on financial health, geographic exposure, lead time trends, and concentration risk.",
  },
  {
    icon: Globe,
    title: "Alternative Sourcing Engine",
    description:
      "When disruption is detected, our AI instantly surfaces qualified alternative suppliers with capacity, lead times, and compliance certifications.",
  },
  {
    icon: Shield,
    title: "Single-Source Dependency Audit",
    description:
      "Map every critical component to its supplier tier. Automatically flag components with zero backup suppliers before an executive asks.",
  },
  {
    icon: TrendingUp,
    title: "Spend Impact Modeling",
    description:
      "Quantify the revenue-at-risk from each disruption scenario. Make the business case for safety stock or dual-sourcing in seconds.",
  },
  {
    icon: Zap,
    title: "ERP & Procurement Integrations",
    description:
      "Native connectors for SAP Ariba, Coupa, Oracle Fusion, and NetSuite. Your risk data flows into workflows you already use.",
  },
];

const steps = [
  {
    step: "01",
    title: "Connect your supplier data",
    description:
      "Upload a supplier list or sync directly from your ERP. SupplySync enriches every supplier with 50+ external data signals automatically.",
  },
  {
    step: "02",
    title: "Get your risk baseline",
    description:
      "Within 24 hours you receive a full supply chain risk audit: scored suppliers, single-source flags, and geographic concentration heat maps.",
  },
  {
    step: "03",
    title: "Monitor and act",
    description:
      "Our AI watches for disruption signals 24/7. When risk spikes, you get an alert with context, impact estimate, and actionable alternatives.",
  },
];

const testimonials = [
  {
    quote:
      "SupplySync flagged our Taiwanese PCB supplier's financial distress six weeks before they declared bankruptcy. We had backup sourcing in place before our production line felt a thing.",
    name: "Sarah Chen",
    role: "VP Procurement, Nexwave Electronics",
    initials: "SC",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    quote:
      "We cut single-source dependencies from 34% to 11% of critical components in one quarter. SupplySync's alternative sourcing engine did what would have taken my team six months.",
    name: "Marcus Reyes",
    role: "Director of Supply Chain, Veracast Manufacturing",
    initials: "MR",
    color: "bg-sky-100 text-sky-700",
  },
  {
    quote:
      "The spend impact modeling alone justified the subscription. When the Red Sea disruptions hit, we had a board-ready analysis in 20 minutes.",
    name: "Priya Nair",
    role: "Chief Procurement Officer, Luminos Group",
    initials: "PN",
    color: "bg-violet-100 text-violet-700",
  },
];

const plans = [
  {
    name: "Starter",
    price: "$499",
    period: "/mo",
    description: "For growing companies managing their first supply chain risk program.",
    features: [
      "Up to 150 suppliers monitored",
      "Risk scoring & alerts",
      "Basic alternative sourcing",
      "CSV import",
      "Email alerts",
      "1 user seat",
    ],
    cta: "Start free trial",
    highlight: false,
  },
  {
    name: "Professional",
    price: "$1,899",
    period: "/mo",
    description: "For procurement teams that need full visibility and active disruption management.",
    features: [
      "Up to 1,000 suppliers monitored",
      "All Starter features",
      "Spend impact modeling",
      "Single-source dependency audit",
      "Slack & Teams alerts",
      "ERP integrations (Coupa, NetSuite)",
      "5 user seats",
      "Dedicated onboarding",
    ],
    cta: "Start free trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large manufacturers and global procurement organizations.",
    features: [
      "Unlimited suppliers",
      "All Professional features",
      "SAP Ariba & Oracle Fusion",
      "Tier-2 & Tier-3 supplier mapping",
      "Custom risk models",
      "SSOT data API",
      "Unlimited seats",
      "SLA & dedicated CSM",
    ],
    cta: "Contact sales",
    highlight: false,
  },
];

export default function Home() {
  const [analyzerOpen, setAnalyzerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Package className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-slate-900 text-lg">SupplySync</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden md:block text-sm text-slate-600 hover:text-slate-900 transition-colors">
              Sign in
            </button>
            <button
              onClick={() => setAnalyzerOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Try free
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 text-sm font-medium px-4 py-2 rounded-full mb-8 border border-emerald-100">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            Live disruption monitoring across 180+ countries
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
            Know before your<br />
            <span className="text-emerald-600">supply chain breaks</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            SupplySync monitors your supplier network for disruption signals —
            financial distress, geopolitical risk, weather events, and port delays —
            and surfaces qualified alternatives before your production line stops.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setAnalyzerOpen(true)}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors flex items-center justify-center gap-2"
            >
              Analyze your supply risk
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto border border-slate-200 hover:border-slate-300 text-slate-700 font-medium px-8 py-4 rounded-xl text-lg transition-colors">
              Watch 3-min demo
            </button>
          </div>
          <p className="mt-5 text-sm text-slate-500">
            Free risk assessment · No credit card · Setup in 5 minutes
          </p>
        </div>
      </section>

      {/* Social proof bar */}
      <section className="bg-slate-50 border-y border-slate-100 py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-sm text-slate-500 mb-6 uppercase tracking-wider font-medium">
            Trusted by procurement leaders at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {["Nexwave Electronics", "Veracast Manufacturing", "Luminos Group", "Kestrel Aerospace", "Orbify Logistics"].map(
              (co) => (
                <span key={co} className="text-slate-400 font-semibold text-sm">
                  {co}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            { stat: "6.2 weeks", label: "Average advance warning before disruption impacts production" },
            { stat: "34%", label: "Reduction in single-source dependencies within the first quarter" },
            { stat: "$2.4M", label: "Median annual savings from avoided line stoppages" },
          ].map(({ stat, label }) => (
            <div key={stat}>
              <div className="text-4xl font-bold text-emerald-600 mb-2">{stat}</div>
              <div className="text-slate-500 text-sm leading-relaxed">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Everything your procurement team needs
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              From real-time disruption alerts to AI-powered alternative sourcing — SupplySync covers the full risk lifecycle.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-8 border border-slate-100 hover:border-emerald-100 hover:shadow-sm transition-all"
              >
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2 text-lg">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">How SupplySync works</h2>
            <p className="text-lg text-slate-600 max-w-xl mx-auto">
              From onboarding to proactive disruption management in three straightforward steps.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {steps.map(({ step, title, description }) => (
              <div key={step} className="text-center">
                <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white font-bold text-lg">
                  {step}
                </div>
                <h3 className="font-semibold text-slate-900 text-xl mb-3">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Demo CTA */}
      <section className="py-16 px-6 bg-emerald-50 border-y border-emerald-100">
        <div className="max-w-3xl mx-auto text-center">
          <AlertTriangle className="w-10 h-10 text-emerald-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            Try the Risk Analyzer — free
          </h2>
          <p className="text-slate-600 mb-8">
            Describe your supply chain situation and get an AI-powered risk assessment with specific disruption scenarios and sourcing recommendations.
          </p>
          <button
            onClick={() => setAnalyzerOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors inline-flex items-center gap-2"
          >
            Run a free risk analysis
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">What procurement leaders say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(({ quote, name, role, initials, color }) => (
              <div
                key={name}
                className="bg-white border border-slate-100 rounded-2xl p-8 hover:shadow-sm transition-shadow"
              >
                <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${color}`}>
                    {initials}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">{name}</div>
                    <div className="text-slate-500 text-xs">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-lg text-slate-600">
              Every plan includes a 14-day free trial. No credit card required.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map(({ name, price, period, description, features: planFeatures, cta, highlight }) => (
              <div
                key={name}
                className={`rounded-2xl p-8 border-2 transition-all ${
                  highlight
                    ? "border-emerald-500 bg-white shadow-lg shadow-emerald-50 scale-105"
                    : "border-slate-100 bg-white hover:border-slate-200"
                }`}
              >
                {highlight && (
                  <div className="bg-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded-full inline-block mb-4">
                    Most popular
                  </div>
                )}
                <h3 className="font-bold text-slate-900 text-xl mb-1">{name}</h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-4xl font-bold text-slate-900">{price}</span>
                  <span className="text-slate-500 text-sm">{period}</span>
                </div>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">{description}</p>
                <button
                  className={`w-full py-3 rounded-xl font-semibold text-sm mb-8 transition-colors ${
                    highlight
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                  }`}
                >
                  {cta}
                </button>
                <ul className="space-y-3">
                  {planFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-5">
            Stop discovering supply chain problems<br />after they hit production
          </h2>
          <p className="text-lg text-slate-600 mb-10">
            Join 200+ procurement teams using SupplySync to catch disruptions weeks early — not days after the fact.
          </p>
          <button
            onClick={() => setAnalyzerOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-10 py-4 rounded-xl text-lg transition-colors inline-flex items-center gap-2"
          >
            Start free trial
            <ChevronRight className="w-5 h-5" />
          </button>
          <p className="mt-4 text-sm text-slate-500">14 days free · No credit card · Cancel anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Package className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-slate-900">SupplySync</span>
          </div>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-700">Privacy</a>
            <a href="#" className="hover:text-slate-700">Terms</a>
            <a href="#" className="hover:text-slate-700">Security</a>
            <a href="#" className="hover:text-slate-700">Contact</a>
          </div>
          <p className="text-sm text-slate-400">© 2026 SupplySync. All rights reserved.</p>
        </div>
      </footer>

      {/* Risk Analyzer Modal */}
      {analyzerOpen && <RiskAnalyzer onClose={() => setAnalyzerOpen(false)} />}
    </div>
  );
}
