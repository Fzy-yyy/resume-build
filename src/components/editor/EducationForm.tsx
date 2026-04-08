"use client";

import { useResumeStore } from "@/store/resumeStore";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function EducationForm() {
  const education = useResumeStore((s) => s.education);
  const add = useResumeStore((s) => s.addEducation);
  const update = useResumeStore((s) => s.updateEducation);
  const remove = useResumeStore((s) => s.removeEducation);

  return (
    <div className="space-y-4">
      {education.map((edu) => (
        <div key={edu.id} className="space-y-2 border rounded-md p-3 relative">
          <Button variant="ghost" size="sm" className="absolute top-1 right-1 text-muted-foreground h-6 w-6 p-0" onClick={() => remove(edu.id)}>✕</Button>
          <div>
            <Label>学校</Label>
            <Input value={edu.school} onChange={(e) => update(edu.id, "school", e.target.value)} placeholder="学校名称" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label>专业</Label>
              <Input value={edu.major} onChange={(e) => update(edu.id, "major", e.target.value)} placeholder="专业" />
            </div>
            <div>
              <Label>学历</Label>
              <Input value={edu.degree} onChange={(e) => update(edu.id, "degree", e.target.value)} placeholder="如：本科" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label>开始时间</Label>
              <Input type="month" value={edu.startDate} onChange={(e) => update(edu.id, "startDate", e.target.value)} />
            </div>
            <div>
              <Label>结束时间</Label>
              <Input type="month" value={edu.endDate} onChange={(e) => update(edu.id, "endDate", e.target.value)} />
            </div>
          </div>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={add} className="w-full">+ 添加教育背景</Button>
    </div>
  );
}
