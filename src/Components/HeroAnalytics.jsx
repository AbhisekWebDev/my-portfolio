import React from 'react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { kpiStats, projectCharts } from '../data/analyticsData';
import { FileSpreadsheet, Code2 } from 'lucide-react';

export default function HeroAnalytics() {
  const heroData = projectCharts.automotive.trend;

  return (
    <section className="max-w-6xl mx-auto px-6 pt-12 pb-16">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-5 space-y-5">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#6E657B]">
            Data Science · Analytics · Research
          </span>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-stone-900 leading-tight">
            Statistical Rigor for Smarter Decisions.
          </h1>
          <p className="text-stone-600 text-base leading-relaxed">
             I transform raw datasets into validated statistical models, reproducible Python workflows, and clear visual research.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="#projects" className="px-5 py-2.5 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition">
              Explore Case Studies
            </a>
            <a href="#research" className="px-5 py-2.5 rounded-full bg-white border border-stone-300 text-stone-800 text-sm font-medium hover:bg-stone-100 transition flex items-center gap-2">
              <FileSpreadsheet size={16} /> Research Notes
            </a>
          </div>
        </div>

        {/* Right Laptop / Dashboard Card (Matches Reference) */}
        <div className="lg:col-span-7 bg-[#E7E3EC] p-5 rounded-3xl">
          <div className="bg-white rounded-2xl p-6 shadow-md border border-stone-200">
            <div className="flex justify-between items-center border-b border-stone-100 pb-4 mb-4">
              <div>
                <p className="text-xs text-stone-400">Live Validation Telemetry</p>
                <p className="text-lg font-semibold text-stone-900">Model R² Progression: 0.942</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#F3F0F7] text-[#4A4453] text-xs font-medium flex items-center gap-1">
                <Code2 size={14} /> Python 3.11 · Scikit-Learn
              </span>
            </div>

            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={heroData}>
                  <defs>
                    <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4A4453" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#4A4453" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="stage" tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="r2" stroke="#4A4453" strokeWidth={2.5} fill="url(#heroGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Metric Strip (Matches Reference) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 pt-8 border-t border-stone-200">
        {kpiStats.map((item, idx) => (
          <div key={idx}>
            <p className="text-2xl md:text-3xl font-bold text-stone-900">{item.metric}</p>
            <p className="text-xs text-stone-500 mt-1">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
