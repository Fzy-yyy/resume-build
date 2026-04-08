"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useResumeStore } from "@/store/resumeStore";
import { isStorageAvailable } from "@/lib/storage";
import { exportPdf } from "@/lib/exportPdf";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import PersonalForm from "@/components/editor/PersonalForm";
import ExperienceForm from "@/components/editor/ExperienceForm";
import EducationForm from "@/components/editor/EducationForm";
import SkillsForm from "@/components/editor/SkillsForm";
import ResumePreview from "@/components/preview/ResumePreview";

export default function EditorPage() {
  const loadSaved = useResumeStore((s) => s.loadSaved);
  const [storageOk, setStorageOk] = useState(true);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    loadSaved();
    setStorageOk(isStorageAvailable());
  }, [loadSaved]);

  const handleExport = async () => {
    const name = useResumeStore.getState().personal.name;
    if (!name.trim()) {
      alert("请先填写姓名");
      return;
    }
    setExporting(true);
    try {
      await exportPdf();
    } catch {
      alert("导出失败，请确认已安装 Typst CLI");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {!storageOk && (
        <div className="bg-yellow-50 text-yellow-800 text-sm text-center py-1">
          当前模式下数据不会被保存
        </div>
      )}

      {/* Toolbar */}
      <div className="border-b px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-muted-foreground hover:text-foreground text-sm">← 首页</Link>
          <span className="text-sm font-medium">我的简历</span>
        </div>
        <Button size="sm" onClick={handleExport} disabled={exporting}>
          {exporting ? "导出中..." : "导出 PDF"}
        </Button>
      </div>

      {/* Main: Editor + Preview */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left: Editor */}
        <div className="w-full md:w-[40%] border-r overflow-auto p-4">
          <Accordion defaultValue={[0, 1, 2, 3]}>
            <AccordionItem>
              <AccordionTrigger>个人信息</AccordionTrigger>
              <AccordionContent><PersonalForm /></AccordionContent>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>工作经历</AccordionTrigger>
              <AccordionContent><ExperienceForm /></AccordionContent>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>教育背景</AccordionTrigger>
              <AccordionContent><EducationForm /></AccordionContent>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>技能特长</AccordionTrigger>
              <AccordionContent><SkillsForm /></AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Right: Preview */}
        <div className="flex-1 overflow-hidden">
          <ResumePreview />
        </div>
      </div>
    </div>
  );
}
