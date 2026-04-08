"use client";

import { useResumeStore } from "@/store/resumeStore";
import { ResumeData } from "@/types/resume";

function ClassicTemplate({ data }: { data: ResumeData }) {
  const { personal, experience, education, skills } = data;

  return (
    <div className="p-10 text-gray-800 text-sm leading-relaxed">
      {/* Header */}
      <div className="text-center mb-4">
        <div className="text-2xl font-bold tracking-wide">{personal.name || "你的姓名"}</div>
        {(personal.title || personal.phone || personal.email || personal.city) && (
          <div className="text-xs text-gray-500 mt-1">
            {[personal.title, personal.phone, personal.email, personal.city].filter(Boolean).join(" | ")}
          </div>
        )}
      </div>

      {/* Experience */}
      {experience.length > 0 && (
        <div className="border-t-2 border-black pt-3 mb-4">
          <div className="font-bold text-xs tracking-[0.15em] uppercase mb-2">工作经历</div>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div className="flex justify-between">
                <span className="font-semibold">{exp.company}</span>
                <span className="text-xs text-gray-400">{exp.startDate}{exp.endDate ? ` - ${exp.endDate}` : ""}</span>
              </div>
              {exp.position && <div className="text-xs text-gray-500">{exp.position}</div>}
              {exp.description && (
                <ul className="list-disc list-inside text-xs text-gray-600 mt-1 space-y-0.5">
                  {exp.description.split("\n").filter(Boolean).map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="border-t-2 border-black pt-3 mb-4">
          <div className="font-bold text-xs tracking-[0.15em] uppercase mb-2">教育背景</div>
          {education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <div className="flex justify-between">
                <span className="font-semibold">{edu.school}</span>
                <span className="text-xs text-gray-400">{edu.startDate}{edu.endDate ? ` - ${edu.endDate}` : ""}</span>
              </div>
              <div className="text-xs text-gray-500">
                {[edu.major, edu.degree].filter(Boolean).join(" · ")}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="border-t-2 border-black pt-3">
          <div className="font-bold text-xs tracking-[0.15em] uppercase mb-2">技能特长</div>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span key={skill} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded">{skill}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ClassicTemplateWrapper() {
  const personal = useResumeStore((s) => s.personal);
  const experience = useResumeStore((s) => s.experience);
  const education = useResumeStore((s) => s.education);
  const skills = useResumeStore((s) => s.skills);

  return <ClassicTemplate data={{ personal, experience, education, skills }} />;
}
