import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import type { Experience } from "@/types/resume";

interface ExperienceStepProps {
  experiences: Experience[];
  onChange: (experiences: Experience[]) => void;
}

export function ExperienceStep({ experiences, onChange }: ExperienceStepProps) {
  const addExperience = () => {
    const newExp: Experience = {
      id: crypto.randomUUID(),
      jobTitle: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      achievements: "",
    };
    onChange([...experiences, newExp]);
  };

  const removeExperience = (id: string) => {
    onChange(experiences.filter((exp) => exp.id !== id));
  };

  const updateExperience = (id: string, field: keyof Experience, value: string | boolean) => {
    onChange(
      experiences.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-serif font-semibold text-foreground">Work Experience</h2>
        <p className="text-muted-foreground">Add your relevant work experiences with key achievements.</p>
      </div>

      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div
            key={exp.id}
            className="p-5 border rounded-lg bg-card space-y-4 relative"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Experience {index + 1}
              </span>
              {experiences.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeExperience(exp.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Job Title *</Label>
                <Input
                  placeholder="Software Engineer"
                  value={exp.jobTitle}
                  onChange={(e) => updateExperience(exp.id, "jobTitle", e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>Company *</Label>
                <Input
                  placeholder="Tech Corp"
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Location</Label>
              <Input
                placeholder="San Francisco, CA"
                value={exp.location}
                onChange={(e) => updateExperience(exp.id, "location", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Start Date</Label>
                <Input
                  placeholder="Jan 2022"
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>End Date</Label>
                <Input
                  placeholder="Present"
                  value={exp.endDate}
                  onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                  disabled={exp.current}
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id={`current-${exp.id}`}
                checked={exp.current}
                onCheckedChange={(checked) => {
                  updateExperience(exp.id, "current", checked as boolean);
                  if (checked) {
                    updateExperience(exp.id, "endDate", "Present");
                  }
                }}
              />
              <Label htmlFor={`current-${exp.id}`} className="text-sm font-normal">
                I currently work here
              </Label>
            </div>

            <div className="grid gap-2">
              <Label>Key Achievements & Responsibilities</Label>
              <Textarea
                placeholder="• Led development of a new feature that increased user engagement by 30%&#10;• Mentored 3 junior developers&#10;• Reduced API response time by 50%"
                value={exp.achievements}
                onChange={(e) => updateExperience(exp.id, "achievements", e.target.value)}
                rows={4}
              />
              <p className="text-xs text-muted-foreground">
                Use bullet points to list your achievements. Include metrics when possible.
              </p>
            </div>
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          onClick={addExperience}
          className="w-full h-12 border-dashed"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Experience
        </Button>
      </div>
    </div>
  );
}
