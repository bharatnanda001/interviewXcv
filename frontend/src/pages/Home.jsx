import React from 'react';
import { Link } from 'react-router-dom';
import { FileUp, Target, Award, ArrowRight } from 'lucide-react';

export default function Home() {
  const features = [
    {
      title: 'Smart AI Analysis',
      description: 'Get deep insights into your resume with AI-driven feedback on strengths, weaknesses, and keywords.',
      icon: <Award className="w-6 h-6 text-primary-600" />,
      link: '/analyzer'
    },
    {
      title: 'Job Description Matching',
      description: 'Compare your resume against specific job descriptions to find gaps and optimize your chances.',
      icon: <Target className="w-6 h-6 text-primary-600" />,
      link: '/job-match'
    },
    {
      title: 'LinkedIn Optimization',
      description: 'Analyze your LinkedIn profile text to discover better headlines and keyword opportunities.',
      icon: <FileUp className="w-6 h-6 text-primary-600" />,
      link: '/linkedin'
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center space-y-16 py-12">
      <section className="text-center max-w-3xl space-y-6">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900">
          Land Your Dream Job with <span className="text-primary-600">AI Precision</span>
        </h1>
        <p className="text-xl text-gray-600">
          Upload your resume and get immediate, actionable feedback to bypass Applicant Tracking Systems and impress recruiters.
        </p>
        <div className="pt-4 flex justify-center gap-4">
          <Link to="/analyzer" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 shadow-sm transition-colors">
            Analyze Resume <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-8 w-full max-w-6xl">
        {features.map((feat, idx) => (
          <Link key={idx} to={feat.link} className="block group">
            <div className="h-full bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-all duration-200 group-hover:shadow-md group-hover:border-primary-100 flex flex-col items-start space-y-4">
              <div className="p-3 bg-primary-50 rounded-lg">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900">{feat.title}</h3>
              <p className="text-gray-600 flex-1">{feat.description}</p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
