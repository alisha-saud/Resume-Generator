import { useState } from "react";
import { Copy, Download, Check, FileText, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import type { GeneratedContent } from "@/types/resume";

interface DocumentPreviewProps {
  content: GeneratedContent;
  isLoading: boolean;
}

export function DocumentPreview({ content, isLoading }: DocumentPreviewProps) {
  const [copiedResume, setCopiedResume] = useState(false);
  const [copiedCover, setCopiedCover] = useState(false);

  const copyToClipboard = async (text: string, type: 'resume' | 'cover') => {
    await navigator.clipboard.writeText(text);
    if (type === 'resume') {
      setCopiedResume(true);
      setTimeout(() => setCopiedResume(false), 2000);
    } else {
      setCopiedCover(true);
      setTimeout(() => setCopiedCover(false), 2000);
    }
    toast.success(`${type === 'resume' ? 'Resume' : 'Cover letter'} copied to clipboard!`);
  };

  const downloadAsText = (text: string, filename: string) => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`${filename} downloaded!`);
  };

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative w-16 h-16 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-muted" />
            <div className="absolute inset-0 rounded-full border-4 border-accent border-t-transparent animate-spin" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Generating your documents...</p>
            <p className="text-sm text-muted-foreground mt-1">Our AI is crafting your professional resume and cover letter</p>
          </div>
        </div>
      </div>
    );
  }

  if (!content.resume && !content.coverLetter) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center space-y-4 px-8">
          <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center">
            <FileText className="w-8 h-8 text-muted-foreground" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Your documents will appear here</p>
            <p className="text-sm text-muted-foreground mt-1">
              Fill in your information and click "Generate" to create your professional resume and cover letter
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Tabs defaultValue="resume" className="h-full flex flex-col">
      <TabsList className="grid w-full grid-cols-2 mb-4">
        <TabsTrigger value="resume" className="flex items-center gap-2">
          <FileText className="w-4 h-4" />
          Resume
        </TabsTrigger>
        <TabsTrigger value="cover" className="flex items-center gap-2">
          <Mail className="w-4 h-4" />
          Cover Letter
        </TabsTrigger>
      </TabsList>

      <TabsContent value="resume" className="flex-1 flex flex-col mt-0">
        <div className="flex gap-2 mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => copyToClipboard(content.resume, 'resume')}
          >
            {copiedResume ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
            {copiedResume ? 'Copied!' : 'Copy'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadAsText(content.resume, 'resume.txt')}
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        </div>
        <div className="flex-1 document-paper rounded-lg p-8 overflow-auto">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-paper-foreground">
            {content.resume}
          </pre>
        </div>
      </TabsContent>

      <TabsContent value="cover" className="flex-1 flex flex-col mt-0">
        <div className="flex gap-2 mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => copyToClipboard(content.coverLetter, 'cover')}
          >
            {copiedCover ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
            {copiedCover ? 'Copied!' : 'Copy'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadAsText(content.coverLetter, 'cover-letter.txt')}
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        </div>
        <div className="flex-1 document-paper rounded-lg p-8 overflow-auto">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-paper-foreground">
            {content.coverLetter}
          </pre>
        </div>
      </TabsContent>
    </Tabs>
  );
}
