'use client';

import { useState } from 'react';

const ACCENT = 'from-teal-500 to-teal-700';
const BG = 'bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900';

interface FormState {
  gardenType: string;
  spaceSize: string;
  climateZone: string;
  sunExposure: string;
  goal: string;
  soilType: string;
}

const GARDEN_TYPES = ['Vegetable Garden', 'Herb Garden', 'Flower Garden', 'Mixed (Veg + Flowers)', 'Raised Beds', 'Container/Patio', 'Permaculture Food Forest', 'Cottage Garden', 'Pollinator Garden'];
const SPACE_SIZES = ['Small (< 100 sq ft)', 'Medium (100-400 sq ft)', 'Large (400-1000 sq ft)', 'Extra Large (1000+ sq ft)'];
const CLIMATES = ['Tropical (Zone 10-11)', 'Subtropical (Zone 8-9)', 'Mediterranean (Zone 7-9)', 'Temperate (Zone 5-7)', 'Continental (Zone 3-5)', 'Arid/Desert', 'Not Sure'];
const SUN_EXPOSURES = ['Full Sun (6+ hours)', 'Partial Sun (3-6 hours)', 'Partial Shade (1-3 hours)', 'Full Shade (< 1 hour)'];
const GOALS = ['Maximize Food Production', 'Aesthetic Beauty', 'Low Maintenance', 'Wildlife/Pollinator Friendly', 'Therapeutic/Relaxation', 'Year-Round Harvest', 'Soil Regeneration'];
const SOIL_TYPES = ['Sandy', 'Clay', 'Loamy', 'Silty', 'Chalky', 'Rocky', 'Unknown/Will Test'];

export default function GardenLayoutPage() {
  const [form, setForm] = useState<FormState>({
    gardenType: '',
    spaceSize: '',
    climateZone: '',
    sunExposure: '',
    goal: '',
    soilType: '',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleChange = (field: keyof FormState, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.values(form).some(v => !v)) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    setLoading(true);
    setResult('');

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are an expert permaculture designer and master gardener. Generate a comprehensive garden layout plan with companion planting guide and seasonal planting schedule.

Garden Type: ${form.gardenType}
Space Size: ${form.spaceSize}
Climate/Zone: ${form.climateZone}
Sun Exposure: ${form.sunExposure}
Primary Goal: ${form.goal}
Soil Type: ${form.soilType}

Include:
1. Garden bed layout description (text diagram)
2. Plant selection with spacing requirements
3. Companion planting guide (which plants help each other, which conflict)
4. Succession planting schedule (what to plant when, season by season)
5. Soil preparation recommendations
6. Watering and irrigation strategy
7. Mulching plan
8. Pest management (companion plants for pest control)
9. Estimated yield (for food gardens)
10. Seasonal maintenance calendar`,
        }),
      });
      const data = await res.json();
      setResult(data.result || data.error || 'No response received.');
    } catch {
      setError('Failed to generate garden plan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={`min-h-screen ${BG} text-white p-6`}>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className={`inline-block px-4 py-1 rounded-full bg-gradient-to-r ${ACCENT} text-white text-sm font-medium mb-3`}>
            🌱 Garden Planning
          </div>
          <h1 className="text-4xl font-bold mb-2">Garden Layout & Companion Planting</h1>
          <p className="text-gray-400">Design your garden with companion planting, seasonal schedules, and layout plans.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-white">Garden Details</h2>

            {[
              { label: 'Garden Type', field: 'gardenType', options: GARDEN_TYPES },
              { label: 'Space Size', field: 'spaceSize', options: SPACE_SIZES },
              { label: 'Climate Zone', field: 'climateZone', options: CLIMATES },
              { label: 'Sun Exposure', field: 'sunExposure', options: SUN_EXPOSURES },
              { label: 'Primary Goal', field: 'goal', options: GOALS },
              { label: 'Soil Type', field: 'soilType', options: SOIL_TYPES },
            ].map(({ label, field, options }) => (
              <div key={field}>
                <label className="block text-sm text-gray-300 mb-2">{label}</label>
                <select
                  value={form[field as keyof FormState]}
                  onChange={e => handleChange(field as keyof FormState, e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Select {label}</option>
                  {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
            ))}

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r ${ACCENT} hover:opacity-90 transition-opacity disabled:opacity-50`}
            >
              {loading ? 'Growing Your Plan...' : 'Generate Garden Plan'}
            </button>
          </form>

          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Garden Layout & Guide</h2>
            {loading && (
              <div className="flex items-center justify-center h-64 text-gray-400">
                <div className="animate-pulse text-center">
                  <div className="text-4xl mb-3">🌱</div>
                  <p>Designing your garden...</p>
                </div>
              </div>
            )}
            {!loading && !result && (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <p className="text-center">Fill in the form and click<br />&quot;Generate Garden Plan&quot;<br />to get started.</p>
              </div>
            )}
            {result && (
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {result}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
