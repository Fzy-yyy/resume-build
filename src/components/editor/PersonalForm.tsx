"use client";

import { useResumeStore } from "@/store/resumeStore";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PersonalForm() {
  const personal = useResumeStore((s) => s.personal);
  const update = useResumeStore((s) => s.updatePersonal);

  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="name">姓名 *</Label>
        <Input id="name" value={personal.name} onChange={(e) => update("name", e.target.value)} placeholder="请输入姓名" />
      </div>
      <div>
        <Label htmlFor="title">职位</Label>
        <Input id="title" value={personal.title} onChange={(e) => update("title", e.target.value)} placeholder="如：前端工程师" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="phone">手机号</Label>
          <Input id="phone" value={personal.phone} onChange={(e) => update("phone", e.target.value)} placeholder="手机号" />
        </div>
        <div>
          <Label htmlFor="email">邮箱</Label>
          <Input id="email" type="email" value={personal.email} onChange={(e) => update("email", e.target.value)} placeholder="邮箱" />
        </div>
      </div>
      <div>
        <Label htmlFor="city">城市</Label>
        <Input id="city" value={personal.city} onChange={(e) => update("city", e.target.value)} placeholder="如：北京" />
      </div>
    </div>
  );
}
