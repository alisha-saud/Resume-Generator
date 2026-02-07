import { useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StepIndicator } from "@/components/StepIndicator";
import { PersonalInfoStep } from "@/components/forms/PersonalInfoStep";
import { CareerGoalsStep } from "@/components/forms/CareerGoalsStep";
import { ExperienceStep } from "@/components/forms/ExperienceStep";
import { EducationStep } from "@/components/forms/EducationStep";
import { SkillsStep } from "@/components/forms/SkillsStep";
import { JobDescriptionStep } from "@/components/forms/JobDescriptionStep";
import { DocumentPreview } from "@/components/DocumentPreview";
import { toast } from "sonner";
import type { ResumeFormData, GeneratedContent } from "@/types/resume";

const STEPS = ["Personal", "Career", "Experience", "Education", "Skills", "Job Details"];

const initialFormData: ResumeFormData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedIn: "",
    portfolio: "",
  },
  careerLevel: "mid-level",
  targetJobTitle: "",
  industry: "",
  experiences: [],
  education: [
    {
      id: crypto.randomUUID(),
      degree: "",
      school: "",
      location: "",
      graduationDate: "",
      gpa: "",
      relevantCourses: "",
    },
  ],
  technicalSkills: "",
  softSkills: "",
  certifications: "",
  projects: "",
  jobDescription: "",
  tone: "professional",
  resumeFormat: "modern",
  coverLetterLength: "standard",
};

export function ResumeBuilder() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<ResumeFormData>(initialFormData);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent>({
    resume: "",
    coverLetter: "",
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const updateFormData = (updates: Partial<ResumeFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleGenerate = async () => {
    if (!formData.personalInfo.fullName || !formData.targetJobTitle) {
      toast.error("Please fill in at least your name and target job title");
      return;
    }

    setIsGenerating(true);
    setGeneratedContent({ resume: "", coverLetter: "" });

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-resume`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ formData }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 429) {
          throw new Error("Rate limit exceeded. Please try again in a moment.");
        }
        if (response.status === 402) {
          throw new Error("AI credits depleted. Please add more credits to continue.");
        }
        throw new Error(errorData.error || "Failed to generate documents");
      }

      const data = await response.json();
      setGeneratedContent({
        resume: data.resume || "",
        coverLetter: data.coverLetter || "",
      });
      toast.success("Documents generated successfully!");
    } catch (error) {
      console.error("Generation error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to generate documents");
    } finally {
      setIsGenerating(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <PersonalInfoStep
            data={formData.personalInfo}
            onChange={(personalInfo) => updateFormData({ personalInfo })}
          />
        );
      case 1:
        return (
          <CareerGoalsStep
            data={{
              careerLevel: formData.careerLevel,
              targetJobTitle: formData.targetJobTitle,
              industry: formData.industry,
            }}
            onChange={updateFormData}
          />
        );
      case 2:
        return (
          <ExperienceStep
            experiences={formData.experiences}
            onChange={(experiences) => updateFormData({ experiences })}
          />
        );
      case 3:
        return (
          <EducationStep
            education={formData.education}
            onChange={(education) => updateFormData({ education })}
          />
        );
      case 4:
        return (
          <SkillsStep
            data={{
              technicalSkills: formData.technicalSkills,
              softSkills: formData.softSkills,
              certifications: formData.certifications,
              projects: formData.projects,
            }}
            onChange={updateFormData}
          />
        );
      case 5:
        return (
          <JobDescriptionStep
            data={{
              jobDescription: formData.jobDescription,
              tone: formData.tone,
              resumeFormat: formData.resumeFormat,
              coverLetterLength: formData.coverLetterLength,
            }}
            onChange={updateFormData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-hero text-primary-foreground py-8 px-4">
        <div className="container max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight">
            AI Resume & Cover Letter Generator
          </h1>
          <p className="mt-2 text-primary-foreground/80 text-lg">
            Create ATS-optimized, professional documents tailored to your dream job
          </p>
        </div>
      </header>

      <div className="container max-w-7xl mx-auto px-4 py-8">
        {/* Step Indicator */}
        <div className="mb-8">
          <StepIndicator steps={STEPS} currentStep={currentStep} />
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-card rounded-xl border shadow-sm p-6 lg:p-8">
            <div className="min-h-[400px]">{renderStep()}</div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={handlePrev}
                disabled={currentStep === 0}
                className="gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>

              <div className="flex gap-3">
                {currentStep === STEPS.length - 1 ? (
                  <Button
                    variant="hero"
                    size="lg"
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    {isGenerating ? "Generating..." : "Generate Documents"}
                  </Button>
                ) : (
                  <Button onClick={handleNext} className="gap-2">
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div className="bg-card rounded-xl border shadow-sm p-6 lg:p-8 min-h-[600px]">
            <h2 className="text-xl font-serif font-semibold text-foreground mb-4">Document Preview</h2>
            <DocumentPreview content={generatedContent} isLoading={isGenerating} />
          </div>
        </div>
      </div>
    </div>
  );
}
