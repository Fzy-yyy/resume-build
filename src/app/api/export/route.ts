import { NextRequest, NextResponse } from "next/server";
import { writeFileSync, readFileSync, unlinkSync, existsSync } from "fs";
import { execSync } from "child_process";
import { join } from "path";
import { tmpdir } from "os";
import { randomUUID } from "crypto";

function findTypst(): string {
  if (process.env.TYPST_PATH && existsSync(process.env.TYPST_PATH)) {
    return `"${process.env.TYPST_PATH}"`;
  }
  try {
    execSync("typst --version", { stdio: "pipe" });
    return "typst";
  } catch {}
  return "";
}

export async function POST(req: NextRequest) {
  const id = randomUUID();
  const templatesDir = join(process.cwd(), "templates");
  const dataFile = join(templatesDir, `resume-${id}.json`);
  const outputFile = join(templatesDir, `resume-${id}.pdf`);
  const templateFile = join(templatesDir, "classic.typ");

  try {
    const body = await req.json();
    writeFileSync(dataFile, JSON.stringify(body));

    const typst = findTypst();
    if (!typst) {
      return NextResponse.json(
        { error: "Typst CLI 未安装。请运行: winget install --id Typst.Typst" },
        { status: 500 }
      );
    }

    // Compile
    const cmd = `${typst} compile "${templateFile}" "${outputFile}" --input data-file="resume-${id}.json"`;
    execSync(cmd, { stdio: "pipe", timeout: 15000 });

    if (!existsSync(outputFile)) {
      return NextResponse.json({ error: "PDF 生成失败" }, { status: 500 });
    }

    const pdf = readFileSync(outputFile);

    return new NextResponse(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="resume.pdf"',
      },
    });
  } catch (e: any) {
    const stderr = e?.stderr?.toString?.() || "";
    const msg = e instanceof Error ? e.message : "未知错误";
    return NextResponse.json(
      { error: `导出失败: ${msg}${stderr ? "\n" + stderr : ""}` },
      { status: 500 }
    );
  } finally {
    // Cleanup
    try { unlinkSync(dataFile); } catch {}
    try { unlinkSync(outputFile); } catch {}
  }
}
