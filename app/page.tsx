'use client';
import { useState } from 'react';
const DRONE_TYPES = ['Multi-rotor (Quad/Hex/Octo)', 'Fixed-wing', 'VTOL', 'Hybrid', 'Nano/Micro (<250g)'];
const OBJECTIVES = ['Aerial Photography', 'Surveying/Mapping', 'Inspection', 'Delivery', 'Search & Rescue', 'Agriculture', 'Security/Surveillance'];
const JURISDICTIONS = ['USA (FAA Part 107)', 'USA (FAA Part 135)', 'EU (EASA)', 'UK (CAA)', 'Canada (Transport Canada)', 'Australia (CASA)', 'Japan (JCAB)'];
const ACCENT = '#F59E0B';
export default function Home() {
  const [form, setForm] = useState({ droneType: DRONE_TYPES[0], missionObjective: OBJECTIVES[0], flightArea: 'Suburban, 5km radius', altitude: '120m AGL', duration: '45 minutes', weatherWindow: 'Clear, winds <15 knots', payload: 'RGB Camera (500g)', regulatoryJurisdiction: JURISDICTIONS[0] });
  const [report, setReport] = useState(''); const [loading, setLoading] = useState(false); const [error, setError] = useState('');
  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); setLoading(true); setError(''); setReport(''); try { const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) }); const data = await res.json(); if (data.error) { setError(data.error); return; } setReport(data.report); } catch { setError('Failed to generate report.'); } finally { setLoading(false); } };
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono mb-3 uppercase tracking-widest" style={{ color: ACCENT }}><span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: ACCENT }} />Cycle 100 — AI × Space & Aerospace</div>
          <h1 className="text-4xl font-bold mb-2">🚁 <span style={{ color: ACCENT }}>Drone Flight Mission</span> Planner</h1>
          <p className="text-gray-400">Generate drone flight plans with airspace compliance and risk assessment</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wide" style={{ color: ACCENT }}>Mission Parameters</h2>
              {[ { label: 'Flight Area', key: 'flightArea', type: 'text' }, { label: 'Altitude', key: 'altitude', type: 'text' }, { label: 'Duration', key: 'duration', type: 'text' }, { label: 'Weather Window', key: 'weatherWindow', type: 'text' }, { label: 'Payload', key: 'payload', type: 'text' } ].map(({ label, key, type }) => (
                <div key={key}><label className="block text-xs text-gray-500 mb-1">{label}</label><input type={type} value={form[key as keyof typeof form]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-amber-500" /></div>
              ))}
              {[ { label: 'Drone Type', key: 'droneType', options: DRONE_TYPES }, { label: 'Mission Objective', key: 'missionObjective', options: OBJECTIVES }, { label: 'Regulatory Jurisdiction', key: 'regulatoryJurisdiction', options: JURISDICTIONS } ].map(({ label, key, options }) => (
                <div key={key}><label className="block text-xs text-gray-500 mb-1">{label}</label><select value={form[key as keyof typeof form]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-amber-500">{options.map(o => <option key={o}>{o}</option>)}</select></div>
              ))}
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition-all" style={{ backgroundColor: loading ? '#4B5563' : ACCENT }}>{loading ? '⏳ Planning...' : '🚁 Generate Mission Plan'}</button>
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          </form>
          <div className="lg:col-span-3">
            {loading && <div className="bg-gray-900 border border-gray-800 rounded-xl p-10 flex flex-col items-center justify-center text-gray-400"><div className="text-4xl mb-3">🚁</div><p>Generating flight plan...</p></div>}
            {!loading && report && <div className="bg-gray-900 border border-gray-800 rounded-xl p-6"><div className="flex justify-between mb-4"><h3 className="text-sm font-semibold" style={{ color: ACCENT }}>Flight Mission Plan</h3><button onClick={() => navigator.clipboard.writeText(report)} className="text-xs text-gray-500 hover:text-gray-300">📋 Copy</button></div><div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{report}</div></div>}
            {!loading && !report && <div className="bg-gray-900 border border-dashed border-gray-800 rounded-xl p-10 flex flex-col items-center justify-center text-gray-600"><div className="text-4xl mb-3">📍</div><p className="text-sm">Configure mission parameters to generate flight plan</p></div>}
          </div>
        </div>
      </div>
    </main>
  );
}
