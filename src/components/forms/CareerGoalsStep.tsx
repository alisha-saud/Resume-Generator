import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { ResumeFormData } from "@/types/resume";

interface CareerGoalsStepProps {
  data: Pick<ResumeFormData, 'careerLevel' | 'targetJobTitle' | 'industry'>;
  onChange: (data: Partial<ResumeFormData>) => void;
}

const careerLevels = [
  { value: 'student', label: 'Student' },
  { value: 'fresher', label: 'Fresher / Entry Level' },
  { value: 'mid-level', label: 'Mid-Level Professional' },
  { value: 'senior', label: 'Senior Professional' },
  { value: 'career-switcher', label: 'Career Switcher' },
];

const industries = [
  'Technology',
  'Finance & Banking',
  'Healthcare',
  'Marketing & Advertising',
  'Education',
  'Consulting',
  'E-commerce & Retail',
  'Manufacturing',
  'Government & Public Sector',
  'Non-profit',
  'Legal',
  'Real Estate',
  'Media & Entertainment',
  'Other',
];

export function CareerGoalsStep({ data, onChange }: CareerGoalsStepProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-serif font-semibold text-foreground">Career Goals</h2>
        <p className="text-muted-foreground">Tell us about your target role and experience level.</p>
      </div>

      <div className="grid gap-5">
        <div className="grid gap-2">
          <Label htmlFor="careerLevel">Career Level *</Label>
          <Select
            value={data.careerLevel}
            onValueChange={(value) => onChange({ careerLevel: value as ResumeFormData['careerLevel'] })}
          >
            <SelectTrigger className="h-11">
              <SelectValue placeholder="Select your career level" />
            </SelectTrigger>
            <SelectContent>
              {careerLevels.map((level) => (
                <SelectItem key={level.value} value={level.value}>
                  {level.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="targetJobTitle">Target Job Title *</Label>
          <Input
            id="targetJobTitle"
            placeholder="e.g., Software Engineer, Marketing Manager"
            value={data.targetJobTitle}
            onChange={(e) => onChange({ targetJobTitle: e.target.value })}
            className="h-11"
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="industry">Target Industry *</Label>
          <Select
            value={data.industry}
            onValueChange={(value) => onChange({ industry: value })}
          >
            <SelectTrigger className="h-11">
              <SelectValue placeholder="Select your target industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map((industry) => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
