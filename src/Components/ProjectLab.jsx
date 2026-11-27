import React, { useState } from 'react';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { projectCharts } from '../data/analyticsData';

export default function ProjectLab() {
  const [selected, setSelected] = useState('automotive');
  const [viewMode, setViewMode] = useState('visual'); // 'visual' | 'code'
  const current = projectCharts[selected];

  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#6E657B] font-semibold">Interactive Workbench</span>
          <h2 className="text-3xl font-semibold text-stone-900 mt-1">Empirical Case Studies</h2>
        </div>

        {/* Dataset Switcher */}
        <div className="flex gap-2 bg-stone-200/70 p-1 rounded-full">
          {Object.keys(projectCharts).map((key) => (
            <button
              key={key}
              onClick={() => setSelected(key)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium capitalize transition ${
                selected === key ? 'bg-stone-900 text-white' : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              {key} Research
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 border border-stone-200 shadow-sm">
        <div className="flex flex-wrap justify-between items-center gap-4 pb-6 border-b border-stone-100">
          <div>
            <h3 className="text-xl font-semibold text-stone-900">{current.title}</h3>
            <p className="text-sm text-stone-500">{current.subtitle}</p>
          </div>

          {/* Toggle between Recharts Dashboard and Python Notebook Code */}
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('visual')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border ${
                viewMode === 'visual' ? 'bg-[#4A4453] text-white border-[#4A4453]' : 'bg-white text-stone-700 border-stone-300'
              }`}
            >
              Statistical Charts
            </button>
            <button
              onClick={() => setViewMode('code')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border ${
                viewMode === 'code' ? 'bg-[#4A4453] text-white border-[#4A4453]' : 'bg-white text-stone-700 border-stone-300'
              }`}
            >
              Python Methodology
            </button>
          </div>
        </div>

        {viewMode === 'visual' ? (
          <div className="grid md:grid-cols-3 gap-8 pt-6 items-center">
            <div className="md:col-span-2 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={current.trend}>
                  <XAxis dataKey="stage" tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="r2" stroke="#4A4453" fill="#E7E3EC" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="h-64 flex flex-col items-center justify-center">
              <ResponsiveContainer width="100%" height="80%">
                <PieChart>
                  <Pie data={current.distribution} innerRadius={48} outerRadius={72} dataKey="value">
                    {current.distribution.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <span className="text-xs text-stone-500">Variance Attribution (%)</span>
            </div>
          </div>
        ) : (
          <pre className="mt-6 bg-stone-900 text-stone-100 p-5 rounded-2xl text-xs md:text-sm overflow-x-auto leading-relaxed">
            <code>{current.pythonSnippet}</code>
          </pre>
        )}
      </div>
    </section>
  );
}
