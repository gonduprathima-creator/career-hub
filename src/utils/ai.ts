export interface ATSAnalysisResult {
  score: number;
  missingKeywords: string[];
  grammarSuggestions: string[];
  skillSuggestions: string[];
  projectSuggestions: string[];
}

export async function analyzeResumeWithAI(resumeText: string, targetRole: string): Promise<ATSAnalysisResult> {
  const response = await fetch("/api/gemini/analyze-resume", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ resumeText, targetRole }),
  });

  if (!response.ok) {
    throw new Error("Failed to analyze resume with AI");
  }

  const result = await response.json();
  return result.data;
}

export async function generateLinkedInPost(title: string, details: string, type: 'project' | 'certificate'): Promise<string> {
  const response = await fetch("/api/gemini/generate-linkedin", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, details, type }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate LinkedIn post with AI");
  }

  const result = await response.json();
  return result.post;
}

export async function generateCertificateDescription(certTitle: string, organization: string): Promise<string> {
  const response = await fetch("/api/gemini/generate-cert-description", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ certTitle, organization }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate certificate description with AI");
  }

  const result = await response.json();
  return result.description;
}
