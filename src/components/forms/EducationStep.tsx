import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Education } from "@/types/resume";

interface EducationStepProps {
  education: Education[];
  onChange: (education: Education[]) => void;
}

export function EducationStep({ education, onChange }: EducationStepProps) {
  const addEducation = () => {
    const newEdu: Education = {
      id: crypto.randomUUID(),
      degree: "",
      school: "",
      location: "",
      graduationDate: "",
      gpa: "",
      relevantCourses: "",
    };
    onChange([...education, newEdu]);
  };

  const removeEducation = (id: string) => {
    onChange(education.filter((edu) => edu.id !== id));
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange(
      education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-serif font-semibold text-foreground">Education</h2>
        <p className="text-muted-foreground">Add your educational background.</p>
      </div>

      <div className="space-y-6">
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className="p-5 border rounded-lg bg-card space-y-4 relative"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Education {index + 1}
              </span>
              {education.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeEducation(edu.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="grid gap-2">
              <Label>Degree / Certification *</Label>
              <Input
                placeholder="Bachelor of Science in Computer Science"
                value={edu.degree}
                onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>School / University *</Label>
                <Input
                  placeholder="Stanford University"
                  value={edu.school}
                  onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>Location</Label>
                <Input
                  placeholder="Stanford, CA"
                  value={edu.location}
                  onChange={(e) => updateEducation(edu.id, "location", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Graduation Date</Label>
                <Input
                  placeholder="May 2022"
                  value={edu.graduationDate}
                  onChange={(e) => updateEducation(edu.id, "graduationDate", e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>GPA (optional)</Label>
                <Input
                  placeholder="3.8 / 4.0"
                  value={edu.gpa || ""}
                  onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Relevant Courses (optional)</Label>
              <Input
                placeholder="Data Structures, Machine Learning, Algorithms"
                value={edu.relevantCourses || ""}
                onChange={(e) => updateEducation(edu.id, "relevantCourses", e.target.value)}
              />
            </div>
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          onClick={addEducation}
          className="w-full h-12 border-dashed"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Education
        </Button>
      </div>
    </div>
  );
}
