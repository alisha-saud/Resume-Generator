export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedIn?: string;
  portfolio?: string;
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  achievements: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  location: string;
  graduationDate: string;
  gpa?: string;
  relevantCourses?: string;
}

export interface ResumeFormData {
  personalInfo: PersonalInfo;
  careerLevel: 'student' | 'fresher' | 'mid-level' | 'senior' | 'career-switcher';
  targetJobTitle: string;
  industry: string;
  experiences: Experience[];
  education: Education[];
  technicalSkills: string;
  softSkills: string;
  certifications: string;
  projects: string;
  jobDescription: string;
  tone: 'professional' | 'confident' | 'friendly' | 'concise';
  resumeFormat: 'modern' | 'classic' | 'minimal';
  coverLetterLength: 'short' | 'standard' | 'detailed';
}

export interface GeneratedContent {
  resume: string;
  coverLetter: string;
}
