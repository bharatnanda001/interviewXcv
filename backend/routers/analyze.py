from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import Optional
from services.pdf_service import extract_text_from_pdf
from services.docx_service import extract_text_from_docx
from services.gemini_service import analyze_resume, match_job_description, analyze_linkedin
from pydantic import BaseModel

router = APIRouter()

class JDMatchRequest(BaseModel):
    resume_text: str
    job_description: str

class LinkedInRequest(BaseModel):
    profile_text: str

class ResumeAnalyzeRequest(BaseModel):
    resume_text: str

@router.post("/upload-resume")
async def upload_resume(file: UploadFile = File(...)):
    if file.filename.endswith(".pdf"):
        file_bytes = await file.read()
        text = extract_text_from_pdf(file_bytes)
    elif file.filename.endswith(".docx"):
        file_bytes = await file.read()
        text = extract_text_from_docx(file_bytes)
    else:
        raise HTTPException(status_code=400, detail="Unsupported file format. Please upload PDF or DOCX.")
    
    return {"filename": file.filename, "extracted_text": text}

@router.post("/analyze-resume")
async def analyze_resume_endpoint(request: ResumeAnalyzeRequest):
    if not request.resume_text.strip():
         raise HTTPException(status_code=400, detail="Resume text cannot be empty.")
    result = analyze_resume(request.resume_text)
    return result

@router.post("/match-job-description")
async def match_jd_endpoint(request: JDMatchRequest):
    if not request.resume_text.strip() or not request.job_description.strip():
         raise HTTPException(status_code=400, detail="Resume text and Job Description cannot be empty.")
    result = match_job_description(request.resume_text, request.job_description)
    return result

@router.post("/analyze-linkedin")
async def analyze_linkedin_endpoint(request: LinkedInRequest):
    if not request.profile_text.strip():
        raise HTTPException(status_code=400, detail="Profile text cannot be empty.")
    result = analyze_linkedin(request.profile_text)
    return result
