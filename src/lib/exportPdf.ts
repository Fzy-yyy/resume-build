import { useResumeStore } from "@/store/resumeStore";

export async function exportPdf() {
  const { personal, experience, education, skills } = useResumeStore.getState();
  const data = { personal, experience, education, skills };

  const res = await fetch("/api/export", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "导出失败");
  }

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${personal.name || "简历"}.pdf`;
  a.click();
  URL.revokeObjectURL(url);
}
