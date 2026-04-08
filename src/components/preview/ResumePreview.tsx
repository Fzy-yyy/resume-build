"use client";

import { useResumeStore } from "@/store/resumeStore";
import ClassicTemplateWrapper from "@/components/templates/ClassicTemplate";

export default function ResumePreview() {
  const personal = useResumeStore((s) => s.personal);
  const experience = useResumeStore((s) => s.experience);
  const education = useResumeStore((s) => s.education);
  const skills = useResumeStore((s) => s.skills);

  const isEmpty = !personal.name && experience.length === 0 && education.length === 0 && skills.length === 0;

  return (
    <div className="h-full bg-gray-100 overflow-auto p-6 flex justify-center">
      <div id="resume-preview" className="bg-white shadow-md w-[595px] min-h-[842px] rounded-sm">
        {isEmpty ? (
          <div className="flex items-center justify-center h-[842px] text-muted-foreground">
            开始填写你的简历
          </div>
        ) : (
          <ClassicTemplateWrapper />
        )}
      </div>
    </div>
  );
}
