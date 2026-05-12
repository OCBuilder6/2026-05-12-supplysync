"use client";

import { useState } from "react";
import { AlertTriangle, X, ChevronRight, Loader2, Package } from "lucide-react";

interface RiskAnalyzerProps {
  onClose: () => void;
}

const EXAMPLE_PROMPTS = [
  "We source 70% of our microcontrollers from a single supplier in Taiwan. What are our biggest risks?",
  "Our key raw material is rare earth metals sourced from China. How should we think about supply risk?",
  "We have 3 primary component suppliers in Southeast Asia. Red Sea shipping disruptions are increasing our lead times.",
];

export default function RiskAnalyzer({ onClose }: RiskAnalyzerProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function analyze() {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: input }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed");
      setResult(data.analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Supply Risk Analyzer</h2>
              <p className="text-xs text-slate-500">Powered by SupplySync AI</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {!result ? (
            <>
              <div className="mb-5">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Describe your supply chain situation
                </label>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  rows={4}
                  placeholder="E.g. We source 80% of our critical components from a single supplier in Southeast Asia. Lead times have increased by 3 weeks and we're seeing signs of financial stress in their latest reports..."
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Example prompts */}
              <div className="mb-6">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-medium mb-3">
                  Try an example
                </p>
                <div className="space-y-2">
                  {EXAMPLE_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => setInput(prompt)}
                      className="w-full text-left text-sm text-slate-600 border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50 px-4 py-3 rounded-xl transition-all leading-relaxed"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="mb-4 flex items-start gap-2 bg-red-50 border border-red-100 text-red-700 text-sm px-4 py-3 rounded-xl">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  {error}
                </div>
              )}

              <button
                onClick={analyze}
                disabled={!input.trim() || loading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing supply chain risk…
                  </>
                ) : (
                  <>
                    Run risk analysis
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </>
          ) : (
            <>
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-semibold text-slate-900">Risk Assessment Report</h3>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {result}
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5 mb-5">
                <p className="text-sm font-semibold text-emerald-800 mb-1">Want ongoing monitoring?</p>
                <p className="text-sm text-emerald-700 leading-relaxed">
                  SupplySync tracks these risks 24/7 and alerts you the moment disruption signals emerge — weeks before they impact your production.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => { setResult(null); setInput(""); }}
                  className="flex-1 border border-slate-200 hover:border-slate-300 text-slate-700 font-medium py-3 rounded-xl transition-colors text-sm"
                >
                  Analyze another scenario
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
                >
                  Start free trial
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
