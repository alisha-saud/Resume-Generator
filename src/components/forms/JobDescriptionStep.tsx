import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { ResumeFormData } from "@/types/resume";

interface JobDescriptionStepProps {
  data: Pick<ResumeFormData, 'jobDescription' | 'tone' | 'resumeFormat' | 'coverLetterLength'>;
  onChange: (data: Partial<ResumeFormData>) => void;
}

const tones = [
  { value: 'professional', label: 'Professional', desc: 'Formal and business-appropriate' },
  { value: 'confident', label: 'Confident', desc: 'Bold and assertive' },
  { value: 'friendly', label: 'Friendly', desc: 'Warm and approachable' },
  { value: 'concise', label: 'Concise', desc: 'Brief and to-the-point' },
];

const formats = [
  { value: 'modern', label: 'Modern', desc: 'Clean and contemporary design' },
  { value: 'classic', label: 'Classic', desc: 'Traditional and timeless' },
  { value: 'minimal', label: 'Minimal', desc: 'Simple and elegant' },
];

const lengths = [
  { value: 'short', label: 'Short', desc: '~150 words' },
  { value: 'standard', label: 'Standard', desc: '~250 words' },
  { value: 'detailed', label: 'Detailed', desc: '~400 words' },
];

export function JobDescriptionStep({ data, onChange }: JobDescriptionStepProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-serif font-semibold text-foreground">Target Job & Preferences</h2>
        <p className="text-muted-foreground">Paste the job description and choose your preferred style.</p>
      </div>

      <div className="grid gap-5">
        <div className="grid gap-2">
          <Label htmlFor="jobDescription">Job Description (Highly Recommended)</Label>
          <Textarea
            id="jobDescription"
            placeholder="Paste the full job description here. This helps us tailor your resume and cover letter to match the specific requirements of the role..."
            value={data.jobDescription}
            onChange={(e) => onChange({ jobDescription: e.target.value })}
            rows={8}
            className="resize-none"
          />
          <p className="text-xs text-muted-foreground">
            Including the job description helps us optimize your documents for ATS systems and highlight relevant experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="grid gap-2">
            <Label>Writing Tone</Label>
            <Select
              value={data.tone}
              onValueChange={(value) => onChange({ tone: value as ResumeFormData['tone'] })}
            >
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Select tone" />
              </SelectTrigger>
              <SelectContent>
                {tones.map((tone) => (
                  <SelectItem key={tone.value} value={tone.value}>
                    <div>
                      <div className="font-medium">{tone.label}</div>
                      <div className="text-xs text-muted-foreground">{tone.desc}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label>Resume Format</Label>
            <Select
              value={data.resumeFormat}
              onValueChange={(value) => onChange({ resumeFormat: value as ResumeFormData['resumeFormat'] })}
            >
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                {formats.map((format) => (
                  <SelectItem key={format.value} value={format.value}>
                    <div>
                      <div className="font-medium">{format.label}</div>
                      <div className="text-xs text-muted-foreground">{format.desc}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label>Cover Letter Length</Label>
            <Select
              value={data.coverLetterLength}
              onValueChange={(value) => onChange({ coverLetterLength: value as ResumeFormData['coverLetterLength'] })}
            >
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Select length" />
              </SelectTrigger>
              <SelectContent>
                {lengths.map((length) => (
                  <SelectItem key={length.value} value={length.value}>
                    <div>
                      <div className="font-medium">{length.label}</div>
                      <div className="text-xs text-muted-foreground">{length.desc}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
