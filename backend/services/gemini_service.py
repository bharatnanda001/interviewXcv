import os
import google.generativeai as genai
import json

genai.configure(api_key=os.getenv("GEMINI_API_KEY", "AIzaSyDT6WU8ULUtK6i2yAyFILQQ-ZKBu0cZUnw"))

model = genai.GenerativeModel('gemini-1.5-pro')

def analyze_resume(resume_text: str):
    prompt = f"""
    You are an expert ATS (Applicant Tracking System) and professional recruiter.
    Analyze the following resume text and provide feedback in JSON format ONLY, exactly matching this structure:
    {{
      "ATS_score": number (0-100),
      "resume_strengths": ["list of strings"],
      "resume_weaknesses": ["list of strings"],
      "missing_keywords": ["list of strings"],
      "recommended_skills": ["list of strings"],
      "keyword_suggestions": ["list of strings"],
      "job_role_suggestions": [
         {{"role": "Role Name", "match_percentage": number}}
      ],
      "resume_summary_feedback": "string summarizing the feedback"
    }}

    Resume text:
    {resume_text}
    """
    response = model.generate_content(prompt)
    try:
        content = response.text.replace('```json', '').replace('```', '').strip()
        return json.loads(content)
    except Exception as e:
        return {"error": "Failed to parse AI response", "details": str(e), "raw": response.text}

def match_job_description(resume_text: str, jd_text: str):
    prompt = f"""
    You are an expert technical recruiter matching a resume against a job description.
    Compare the resume and the job description. Return the output in JSON format ONLY, exactly matching this structure:
    {{
      "match_score": number (0-100),
      "matched_skills": ["list of strings"],
      "missing_skills": ["list of strings"],
      "important_keywords_missing": ["list of strings"],
      "resume_improvement_suggestions": ["list of strings"]
    }}

    Resume text:
    {resume_text}

    Job Description:
    {jd_text}
    """
    response = model.generate_content(prompt)
    try:
        content = response.text.replace('```json', '').replace('```', '').strip()
        return json.loads(content)
    except Exception as e:
        return {"error": "Failed to parse AI response", "details": str(e), "raw": response.text}

def analyze_linkedin(profile_text: str):
    prompt = f"""
    You are an expert LinkedIn profile optimizer and recruiter.
    Analyze the following LinkedIn profile text and provide feedback in JSON format ONLY, exactly matching this structure:
    {{
      "profile_strength_score": number (0-100),
      "profile_improvement_suggestions": ["list of strings"],
      "better_headline_suggestions": ["list of strings"],
      "recommended_keywords": ["list of strings"]
    }}

    LinkedIn Profile text:
    {profile_text}
    """
    response = model.generate_content(prompt)
    try:
        content = response.text.replace('```json', '').replace('```', '').strip()
        return json.loads(content)
    except Exception as e:
        return {"error": "Failed to parse AI response", "details": str(e), "raw": response.text}
