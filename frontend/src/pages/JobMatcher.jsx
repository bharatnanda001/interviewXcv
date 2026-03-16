import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { uploadResume, matchJobDescription } from '../api/client';
import { UploadCloud, FileText, AlertCircle, Loader2, CheckCircle2, XCircle } from 'lucide-react';

export default function JobMatcher() {
  const [file, setFile] = useState(null);
  const [jdText, setJdText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1
  });

  const handleMatch = async () => {
    if (!file || !jdText.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const uploadRes = await uploadResume(file);
      if (!uploadRes.extracted_text) throw new Error("Could not extract text from file.");

      const analysisRes = await matchJobDescription(uploadRes.extracted_text, jdText);
      if (analysisRes.error) throw new Error(analysisRes.error);

      setResult(analysisRes);
    } catch (err) {
      setError(err?.response?.data?.detail || err.message || 'An error occurred during matching.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Job Description Matcher</h2>
        <p className="mt-2 text-gray-600">Compare your resume directly with a job description to find missing skills and keywords.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-stretch">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex-shrink-0">1. Upload Resume</label>
          <div 
            {...getRootProps()} 
            className={`flex-1 border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
              isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
            }`}
          >
            <input {...getInputProps()} />
            <UploadCloud className="mx-auto h-8 w-8 text-gray-400 mb-3" />
            {
              file ? (
                <div className="text-primary-700 font-medium flex items-center justify-center gap-2 text-sm">
                  <FileText className="w-4 h-4"/> {file.name}
                </div>
              ) : (
                <p className="text-sm text-gray-600">Drag & drop your resume here, or click to select</p>
              )
            }
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex-shrink-0">2. Paste Job Description</label>
          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            placeholder="Paste the full job description here..."
            className="flex-1 w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none outline-none text-sm"
          />
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex justify-center">
        <button 
          onClick={handleMatch} 
          disabled={!file || !jdText.trim() || loading}
          className="inline-flex items-center px-8 py-3.5 border border-transparent text-base font-bold rounded-xl shadow-sm text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Matching...</> : 'Compare Now'}
        </button>
      </div>

      {result && (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500 mt-8 pt-8 border-t border-gray-200">
          <div className="text-center space-y-2">
            <h3 className="text-xl font-bold text-gray-600 uppercase tracking-widest">Match Score</h3>
            <div className="inline-flex items-center justify-center text-5xl font-black text-gray-900 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              {result.match_score}<span className="text-2xl text-gray-400 ml-1">%</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 border border-green-100 p-6 rounded-2xl">
              <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2"><CheckCircle2 className="w-5 h-5"/> Matched Skills</h4>
              <ul className="space-y-2">
                {result.matched_skills?.map((s, i) => (
                  <li key={i} className="text-green-800 text-sm flex gap-2"><span className="text-green-500">&bull;</span>{s}</li>
                ))}
                {(!result.matched_skills || result.matched_skills.length === 0) && <li className="text-green-700/60 italic text-sm">No matched skills found.</li>}
              </ul>
            </div>

            <div className="bg-red-50 border border-red-100 p-6 rounded-2xl">
              <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2"><XCircle className="w-5 h-5"/> Missing Skills</h4>
              <ul className="space-y-2">
                {result.missing_skills?.map((s, i) => (
                  <li key={i} className="text-red-800 text-sm flex gap-2"><span className="text-red-500">&bull;</span>{s}</li>
                ))}
                {(!result.missing_skills || result.missing_skills.length === 0) && <li className="text-red-700/60 italic text-sm">No missing skills found.</li>}
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
            <div>
              <h4 className="font-bold text-gray-900 mb-3 text-lg">Important Keywords Missing</h4>
              <div className="flex flex-wrap gap-2">
                {result.important_keywords_missing?.map((k, i) => (
                  <span key={i} className="px-3 py-1 bg-orange-100 text-orange-800 rounded-lg text-sm font-medium border border-orange-200">{k}</span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-3 text-lg border-t pt-6">Improvement Suggestions</h4>
              <ul className="space-y-3">
                {result.resume_improvement_suggestions?.map((s, i) => (
                  <li key={i} className="flex gap-3 text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100">
                    <span className="font-bold text-primary-500">{i+1}.</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
