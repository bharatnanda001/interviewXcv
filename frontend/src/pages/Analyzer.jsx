import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { uploadResume, analyzeResume } from '../api/client';
import { UploadCloud, CheckCircle2, AlertCircle, FileText, Loader2 } from 'lucide-react';

export default function Analyzer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length > 0) {
      setFile(acceptedFiles[0]);
      setError('');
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

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const uploadRes = await uploadResume(file);
      if (!uploadRes.extracted_text) throw new Error("Could not extract text from file.");

      const analysisRes = await analyzeResume(uploadRes.extracted_text);
      if (analysisRes.error) throw new Error(analysisRes.error);

      setResult(analysisRes);
    } catch (err) {
      setError(err?.response?.data?.detail || err.message || 'An error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Resume Analyzer</h2>
        <p className="mt-2 text-gray-600">Upload your PDF or DOCX resume to get ATS scoring and intelligent feedback.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <div 
          {...getRootProps()} 
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
            isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
          }`}
        >
          <input {...getInputProps()} />
          <UploadCloud className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          {
            file ? (
              <div className="text-primary-700 font-medium flex items-center justify-center gap-2">
                <FileText className="w-5 h-5"/> {file.name}
              </div>
            ) : (
              <p className="text-gray-600">Drag & drop your resume here, or click to select</p>
            )
          }
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button 
            onClick={handleAnalyze} 
            disabled={!file || loading}
            className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Analyzing...</> : 'Analyze Resume'}
          </button>
        </div>
      </div>

      {result && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-8">
            <div className="flex-shrink-0 flex flex-col items-center justify-center w-32 h-32 rounded-full border-8 border-primary-100 bg-white shadow-inner relative">
              <span className="text-4xl font-black text-primary-600">{result.ATS_score || 0}</span>
              <span className="text-xs text-gray-500 uppercase font-bold tracking-wider mt-1">Score</span>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Executive Summary</h3>
              <p className="text-gray-700 leading-relaxed">{result.resume_summary_feedback}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <ResultCard title="Strengths" items={result.resume_strengths} type="success" />
            <ResultCard title="Weaknesses" items={result.resume_weaknesses} type="warning" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <ResultCard title="Missing Keywords" items={result.missing_keywords} type="info" />
            <ResultCard title="Recommended Skills" items={result.recommended_skills} type="info" />
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b">Suggested Job Roles</h3>
            <ul className="grid sm:grid-cols-2 gap-4">
              {result.job_role_suggestions?.map((role, i) => (
                <li key={i} className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-gray-100">
                  <span className="font-medium text-gray-800">{role.role}</span>
                  <span className="text-sm px-2 py-1 bg-primary-100 text-primary-800 font-bold rounded-md">{role.match_percentage}% Match</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function ResultCard({ title, items, type }) {
  const bgColors = {
    success: 'bg-green-50 border-green-100 text-green-900',
    warning: 'bg-orange-50 border-orange-100 text-orange-900',
    info: 'bg-blue-50 border-blue-100 text-blue-900'
  };
  
  const iconColors = {
    success: 'text-green-500',
    warning: 'text-orange-500',
    info: 'text-blue-500'
  };

  return (
    <div className={`p-6 rounded-2xl border ${bgColors[type]}`}>
      <h3 className="text-lg font-bold mb-4 pb-2 border-b border-white/40 flex items-center gap-2">
        {title}
      </h3>
      <ul className="space-y-2">
        {Array.isArray(items) && items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm leading-relaxed">
            <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${iconColors[type]}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
