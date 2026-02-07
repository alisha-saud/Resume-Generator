import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedIn?: string;
  portfolio?: string;
}

interface Experience {
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  achievements: string;
}

interface Education {
  degree: string;
  school: string;
  location: string;
  graduationDate: string;
  gpa?: string;
  relevantCourses?: string;
}

interface FormData {
  personalInfo: PersonalInfo;
  careerLevel: string;
  targetJobTitle: string;
  industry: string;
  experiences: Experience[];
  education: Education[];
  technicalSkills: string;
  softSkills: string;
  certifications: string;
  projects: string;
  jobDescription: string;
  tone: string;
  resumeFormat: string;
  coverLetterLength: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { formData } = (await req.json()) as { formData: FormData };
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Generating resume for:", formData.personalInfo.fullName);

    // Build the comprehensive prompt
    const experienceText = formData.experiences
      .map(
        (exp) =>
          `- ${exp.jobTitle} at ${exp.company} (${exp.startDate} - ${exp.endDate})\n  Location: ${exp.location}\n  Achievements:\n  ${exp.achievements}`
      )
      .join("\n\n");

    const educationText = formData.education
      .filter((edu) => edu.degree || edu.school)
      .map(
        (edu) =>
          `- ${edu.degree} from ${edu.school} (${edu.graduationDate})${edu.gpa ? `, GPA: ${edu.gpa}` : ""}${edu.relevantCourses ? `\n  Relevant Courses: ${edu.relevantCourses}` : ""}`
      )
      .join("\n");

    const coverLetterLengthGuide = {
      short: "approximately 150 words",
      standard: "approximately 250 words",
      detailed: "approximately 400 words",
    };

    const systemPrompt = `You are an expert career coach, professional resume writer, and hiring manager combined.
You specialize in creating ATS-optimized resumes and tailored cover letters that match specific job descriptions and industries.

Your task is to generate a professional resume and cover letter based on the user's information.

RESUME GUIDELINES:
- Use clear, ATS-friendly formatting with clear section headers
- Write impact-driven bullet points using action verbs
- Quantify achievements where possible
- Align skills and experience with the job description if provided
- Avoid fluff, clichés, and generic statements
- Optimize keywords for applicant tracking systems
- Keep it concise (format based on experience level)

Resume Sections to Include (as applicable):
- Contact Information
- Professional Summary (2-3 compelling sentences)
- Skills (Technical + Soft)
- Work Experience (with achievement-focused bullet points)
- Projects / Internships (if relevant)
- Education
- Certifications / Achievements

COVER LETTER GUIDELINES:
- Personalize it to the specific role and company if job description provided
- Clearly connect the candidate's experience to job requirements
- Show enthusiasm and cultural fit
- Keep language natural, confident, and human
- Avoid repeating the resume word-for-word
- End with a strong call-to-action

Cover Letter Structure:
1. Opening hook (role + motivation)
2. Why the candidate is a strong fit
3. Relevant achievements or skills
4. Why the company (if info available)
5. Professional closing

OUTPUT FORMAT:
Provide the resume first, then the cover letter.
Use clear formatting with headers and bullet points.
Do not use any emojis or markdown symbols like ** or ##.
Keep sections clearly separated.`;

    const userPrompt = `Please generate a professional resume and cover letter with the following information:

CANDIDATE INFORMATION:
Name: ${formData.personalInfo.fullName}
Email: ${formData.personalInfo.email}
Phone: ${formData.personalInfo.phone}
Location: ${formData.personalInfo.location}
${formData.personalInfo.linkedIn ? `LinkedIn: ${formData.personalInfo.linkedIn}` : ""}
${formData.personalInfo.portfolio ? `Portfolio: ${formData.personalInfo.portfolio}` : ""}

CAREER DETAILS:
Career Level: ${formData.careerLevel}
Target Job Title: ${formData.targetJobTitle}
Target Industry: ${formData.industry}

WORK EXPERIENCE:
${experienceText || "No work experience provided - focus on education, projects, and transferable skills."}

EDUCATION:
${educationText || "Education details not provided."}

SKILLS:
Technical Skills: ${formData.technicalSkills || "Not specified"}
Soft Skills: ${formData.softSkills || "Not specified"}

${formData.certifications ? `CERTIFICATIONS & ACHIEVEMENTS:\n${formData.certifications}` : ""}

${formData.projects ? `PROJECTS & INTERNSHIPS:\n${formData.projects}` : ""}

${formData.jobDescription ? `TARGET JOB DESCRIPTION:\n${formData.jobDescription}` : "No specific job description provided - create a general-purpose resume and cover letter for the target role."}

PREFERENCES:
- Writing Tone: ${formData.tone}
- Resume Format Style: ${formData.resumeFormat}
- Cover Letter Length: ${coverLetterLengthGuide[formData.coverLetterLength as keyof typeof coverLetterLengthGuide]}

Please generate:
1. A complete, ATS-optimized RESUME
2. A tailored COVER LETTER

Make sure both documents are ready to use, with proper formatting and no placeholder text.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      console.error("AI gateway response status:", response.status);
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits depleted. Please add more credits." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", errorText);
      throw new Error("Failed to generate documents");
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    console.log("AI response received, parsing content...");

    // Parse the response to separate resume and cover letter
    let resume = "";
    let coverLetter = "";

    // Try to split by common patterns
    const coverLetterPatterns = [
      /COVER LETTER[:\s]*/i,
      /--- COVER LETTER ---/i,
      /\n\n(?=Dear|To Whom)/i,
    ];

    let splitIndex = -1;
    for (const pattern of coverLetterPatterns) {
      const match = content.search(pattern);
      if (match > 0) {
        splitIndex = match;
        break;
      }
    }

    if (splitIndex > 0) {
      resume = content.substring(0, splitIndex).trim();
      coverLetter = content.substring(splitIndex).trim();
      // Clean up the cover letter header if present
      coverLetter = coverLetter.replace(/^(COVER LETTER[:\s]*|--- COVER LETTER ---)/i, "").trim();
    } else {
      // If we can't split, treat the whole thing as a resume
      resume = content;
      coverLetter = "Cover letter generation was included in the resume output. Please regenerate if you need a separate cover letter.";
    }

    console.log("Documents generated successfully");

    return new Response(
      JSON.stringify({ resume, coverLetter }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in generate-resume:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error occurred" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
