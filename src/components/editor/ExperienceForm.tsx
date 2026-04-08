"use client";

import { useResumeStore } from "@/store/resumeStore";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function ExperienceForm() {
  const experience = useResumeStore((s) => s.experience);
  const add = useResumeStore((s) => s.addExperience);
  const update = useResumeStore((s) => s.updateExperience);
  const remove = useResumeStore((s) => s.removeExperience);

  return (
    <div className="space-y-4">
      {experience.map((exp) => (
        <div key={exp.id} className="space-y-2 border rounded-md p-3 relative">
          <Button variant="ghost" size="sm" className="absolute top-1 right-1 text-muted-foreground h-6 w-6 p-0" onClick={() => remove(exp.id)}>✕</Button>
          <div>
            <Label>公司名称</Label>
            <Input value={exp.company} onChange={(e) => update(exp.id, "company", e.target.value)} placeholder="公司名称" />
          </div>
          <div>
            <Label>职位</Label>
            <Input value={exp.position} onChange={(e) => update(exp.id, "position", e.target.value)} placeholder="职位名称" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label>开始时间</Label>
              <Input type="month" value={exp.startDate} onChange={(e) => update(exp.id, "startDate", e.target.value)} />
            </div>
            <div>
              <Label>结束时间</Label>
              <Input value={exp.endDate} onChange={(e) => update(exp.id, "endDate", e.target.value)} placeholder="YYYY-MM 或 至今" />
            </div>
          </div>
          <div>
            <Label>工作描述</Label>
            <textarea
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[80px] resize-y"
              value={exp.description}
              onChange={(e) => update(exp.id, "description", e.target.value)}
              placeholder="每行一条，描述工作内容和成果"
            />
          </div>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={add} className="w-full">+ 添加工作经历</Button>
    </div>
  );
}
