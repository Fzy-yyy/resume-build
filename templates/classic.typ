// Typst classic resume template
// Reads resume data from a JSON file passed via --input flag

#let data = json(sys.inputs.at("data-file"))

#set page(paper: "a4", margin: (top: 2cm, bottom: 2cm, left: 2cm, right: 2cm))
#set text(font: ("Microsoft YaHei", "SimHei", "PingFang SC", "Noto Sans CJK SC", "sans-serif"), size: 10pt)
#set par(leading: 0.8em)

// Header: name centered
#align(center)[
  #text(size: 20pt, weight: "bold", tracking: 0.1em)[#data.personal.name]
]

// Contact info
#let contact = (data.personal.title, data.personal.phone, data.personal.email, data.personal.city).filter(x => x != "")
#if contact.len() > 0 {
  align(center)[
    #text(size: 8pt, fill: gray)[#contact.join(" | ")]
  ]
}

#v(0.5cm)

// Helper: section heading
#let section-heading(title) = {
  v(0.3cm)
  line(length: 100%, stroke: 1.5pt)
  v(0.2cm)
  text(size: 9pt, weight: "bold", tracking: 0.15em)[#upper(title)]
  v(0.2cm)
}

// Experience
#if data.experience.len() > 0 {
  section-heading("工作经历")
  for exp in data.experience {
    grid(
      columns: (1fr, auto),
      text(weight: "bold")[#exp.company],
      text(size: 8pt, fill: gray)[#exp.startDate #if exp.endDate != "" [- #exp.endDate]],
    )
    if exp.position != "" {
      text(size: 9pt, fill: gray)[#exp.position]
      linebreak()
    }
    if exp.description != "" {
      let lines = exp.description.split("\n").filter(x => x != "")
      for line in lines {
        [- #text(size: 9pt)[#line]]
        linebreak()
      }
    }
    v(0.2cm)
  }
}

// Education
#if data.education.len() > 0 {
  section-heading("教育背景")
  for edu in data.education {
    grid(
      columns: (1fr, auto),
      text(weight: "bold")[#edu.school],
      text(size: 8pt, fill: gray)[#edu.startDate #if edu.endDate != "" [- #edu.endDate]],
    )
    let detail = (edu.major, edu.degree).filter(x => x != "")
    if detail.len() > 0 {
      text(size: 9pt, fill: gray)[#detail.join(" · ")]
      linebreak()
    }
    v(0.15cm)
  }
}

// Skills
#if data.skills.len() > 0 {
  section-heading("技能特长")
  let skill-boxes = data.skills.map(s => {
    box(
      fill: luma(240),
      inset: (x: 6pt, y: 3pt),
      radius: 2pt,
      text(size: 8pt)[#s]
    )
  })
  skill-boxes.join(h(4pt))
}
