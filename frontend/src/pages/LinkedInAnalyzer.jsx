import React, { useState } from 'react';
import { analyzeLinkedIn } from '../api/client';
import { Linkedin, AlertCircle, Loader2, PlayCircle, PlusCircle, PenTool } from 'lucide-react';

export default function LinkedInAnalyzer() {
  const [profileText, setProfileText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!profileText.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const dbResponse = await analyzeLinkedIn(profileText);
      if (dbResponse.error) throw new Error(dbResponse.error);

      setResult(dbResponse);
    } catch (err) {
      setError(err?.response?.data?.detail || err.message || 'An error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 flex justify-center items-center gap-2">
          <Linkedin className="w-8 h-8 text-blue-600" /> LinkedIn Profile Analyzer
        </h2>
        <p className="mt-2 text-gray-600">Copy and paste your LinkedIn "About" section or profile content to get optimization tips.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col space-y-4">
        <label className="block text-sm font-semibold text-gray-700">Profile Content</label>
        <textarea
          value={profileText}
          onChange={(e) => setProfileText(e.target.value)}
          placeholder="Paste your LinkedIn profile text here... It usually includes your headline, about section, and experience summaries."
          className="flex-1 w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none outline-none text-sm min-h-[200px]"
        />

        {error && (
          <div className="p-4 bg-red-50 text-red-700 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button 
            onClick={handleAnalyze} 
            disabled={!profileText.trim() || loading}
            className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Analyzing...</> : 'Analyze Profile'}
          </button>
        </div>
      </div>

      {result && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-8">
            <div className="flex-shrink-0 flex flex-col items-center justify-center w-32 h-32 rounded-full border-8 border-blue-100 bg-white shadow-inner relative">
              <span className="text-4xl font-black text-blue-600">{result.profile_strength_score || 0}</span>
              <span className="text-xs text-gray-500 uppercase font-bold tracking-wider mt-1">Score</span>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Profile Overview</h3>
              <p className="text-gray-700 leading-relaxed">
                Your profile score indicates the effectiveness of your current headline, about section, and overall presentation. See below for actionable improvements.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-blue-900 flex items-center gap-2 mb-4 pb-2 border-b border-blue-200">
                <PenTool className="w-5 h-5" /> Headline Suggestions
              </h3>
              <ul className="space-y-3">
                {result.better_headline_suggestions?.map((h, i) => (
                  <li key={i} className="flex gap-2 text-blue-800 text-sm italic font-medium">"{h}"</li>
                ))}
              </ul>
            </div>

            <div className="bg-purple-50 border border-purple-100 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-purple-900 flex items-center gap-2 mb-4 pb-2 border-b border-purple-200">
                <PlusCircle className="w-5 h-5" /> Recommended Keywords
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.recommended_keywords?.map((k, i) => (
                  <span key={i} className="px-3 py-1 bg-white text-purple-800 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-sm font-medium border border-purple-100">{k}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b flex items-center gap-2">
              <PlayCircle className="w-5 h-5 text-gray-500" /> Improvement Suggestions
            </h3>
            <ul className="space-y-4">
              {result.profile_improvement_suggestions?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700 mt-0.5 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
