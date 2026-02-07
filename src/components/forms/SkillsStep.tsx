import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ResumeFormData } from "@/types/resume";

interface SkillsStepProps {
  data: Pick<ResumeFormData, 'technicalSkills' | 'softSkills' | 'certifications' | 'projects'>;
  onChange: (data: Partial<ResumeFormData>) => void;
}

export function SkillsStep({ data, onChange }: SkillsStepProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-serif font-semibold text-foreground">Skills & Qualifications</h2>
        <p className="text-muted-foreground">Highlight your technical and soft skills, certifications, and projects.</p>
      </div>

      <div className="grid gap-5">
        <div className="grid gap-2">
          <Label htmlFor="technicalSkills">Technical Skills *</Label>
          <Textarea
            id="technicalSkills"
            placeholder="JavaScript, TypeScript, React, Node.js, Python, SQL, AWS, Docker, Git"
            value={data.technicalSkills}
            onChange={(e) => onChange({ technicalSkills: e.target.value })}
            rows={3}
          />
          <p className="text-xs text-muted-foreground">
            List your technical skills, programming languages, frameworks, and tools.
          </p>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="softSkills">Soft Skills</Label>
          <Textarea
            id="softSkills"
            placeholder="Leadership, Communication, Problem-solving, Team collaboration, Time management"
            value={data.softSkills}
            onChange={(e) => onChange({ softSkills: e.target.value })}
            rows={2}
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="certifications">Certifications & Achievements</Label>
          <Textarea
            id="certifications"
            placeholder="AWS Certified Solutions Architect, Google Cloud Professional, PMP Certified"
            value={data.certifications}
            onChange={(e) => onChange({ certifications: e.target.value })}
            rows={2}
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="projects">Notable Projects / Internships</Label>
          <Textarea
            id="projects"
            placeholder="• Built a real-time chat application using React and Firebase&#10;• Developed an ML model for sentiment analysis with 92% accuracy&#10;• Led a team of 4 to create a mobile-first e-commerce platform"
            value={data.projects}
            onChange={(e) => onChange({ projects: e.target.value })}
            rows={4}
          />
          <p className="text-xs text-muted-foreground">
            Include personal projects, open-source contributions, or internship experiences.
          </p>
        </div>
      </div>
    </div>
  );
}
