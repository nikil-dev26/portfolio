"""
Generates public/resume/Nikil-V-Resume.pdf

Edit the RESUME dict below, then run:   npm run resume
(requires Python 3 and reportlab:  pip install reportlab)

Project technologies/links are intentionally omitted until they are confirmed.
"""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

RESUME = {
    "name": "Nikil V",
    "title": "Full Stack Web Developer",
    "contact": [
        "Erode, Tamil Nadu, India",
        "+91 9787719121",
        '<a href="mailto:nikilvijay2605@gmail.com">nikilvijay2605@gmail.com</a>',
    ],
    "links": [
        '<a href="https://github.com/nikil-dev26">github.com/nikil-dev26</a>',
        '<a href="https://www.linkedin.com/in/nikil2002">linkedin.com/in/nikil2002</a>',
    ],
    "summary": (
        "I am a self-driven and detail-oriented professional with a strong interest in technology and software "
        "development. I enjoy analysing problems and turning ideas into practical, user-focused solutions. I am "
        "committed to continuous learning, adapt quickly to new tools and technologies, and take pride in delivering "
        "high-quality work. My goal is to build meaningful digital products while growing my technical and "
        "professional skills."
    ),
    "skills": [
        ("Language", "JavaScript (ES6+)"),
        ("Frontend", "HTML5, CSS3, React.js, Tailwind CSS, Responsive Web Design"),
        ("Backend", "Node.js, Express.js, REST API Development, Frontend & Backend Integration"),
        ("Database", "MongoDB, Mongoose"),
        ("Design", "Basic UI Design, Responsive Layout Design"),
        ("Tools", "Git, GitHub"),
        ("Additional", "Authentication & Authorization, Web Security Fundamentals, Application Testing & Debugging, "
                       "API Integration, Problem-Solving"),
    ],
    "experience": [
        {
            "role": "Web Developer", "company": "Sorting Society", "duration": "Present",
            "points": ["Recently joined as a Web Developer, focusing on web application development, frontend "
                       "implementation, and practical software development workflows."],
            "tech": None,
        },
        {
            "role": "Web Developer", "company": "Smart Global Solutions", "duration": "3 Months",
            "points": [
                "Contributed to the development of an internal company project.",
                "Built responsive web pages using HTML5, CSS3, and JavaScript.",
                "Implemented backend functionality using PHP.",
                "Managed database operations using MySQL.",
                "Worked on frontend and backend integration.",
                "Performed basic testing and debugging to improve application functionality.",
            ],
            "tech": "HTML5, CSS3, JavaScript, PHP, MySQL",
        },
    ],
    "training": [
        ("MERN Stack Development Training", "4 Months"),
        ("MERN Stack Developer Internship", "3 Months"),
    ],
    "projects": [
        ("WorkSphere", "AI-Powered HRMS, Payroll & Face Recognition Attendance System"),
        ("ResolveX", "Real-Time Customer Support Helpdesk with Live Chat"),
        ("CampusSync", "Student–Staff Management & Attendance Tracking System"),
        ("Real-Time Complaint HUB", "Customer Complaint & Support Management System"),
        ("NexaCart AI", "Intelligent E-Commerce Platform with AI-Powered Product Recommendations"),
        ("Taskora", "Modern Task Management & Productivity Application"),
        ("NexFolio", "Personal Developer Portfolio Website"),
    ],
    "education": [
        ("Master of Computer Applications (MCA)", "Erode Arts and Science College, Erode", "2024", "CGPA 8.1 / 10"),
        ("Bachelor of Science in Computer Science (B.Sc CS)", "Nandha Arts and Science College, Erode", "2022", "CGPA 7.8 / 10"),
        ("Higher Secondary Certificate (HSC)", "Government Boys Higher Secondary School, Perundurai", "2019", "76.2%"),
    ],
    "certifications": [
        ("MERN Stack Development Certification", "Qtree Technologies, Coimbatore", "2026", "Grade A"),
    ],
}

INK = HexColor("#0E1117")
MUTED = HexColor("#585E6E")
ACCENT = HexColor("#E24E24")
RULE = HexColor("#DADDE3")

S = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=26, leading=30, textColor=INK),
    "title": ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=12.5, leading=16, textColor=ACCENT),
    "meta": ParagraphStyle("meta", fontName="Helvetica", fontSize=8.4, leading=12, textColor=MUTED, linkUnderline=0),
    "h": ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=10.2, leading=12, textColor=ACCENT, spaceBefore=6, spaceAfter=2, keepWithNext=1),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=9.2, leading=12.3, textColor=INK, alignment=TA_LEFT),
    "bold": ParagraphStyle("bold", fontName="Helvetica-Bold", fontSize=10.2, leading=13.6, textColor=INK),
    "small": ParagraphStyle("small", fontName="Helvetica", fontSize=9, leading=12.6, textColor=MUTED),
    "right": ParagraphStyle("right", fontName="Helvetica-Bold", fontSize=9.2, leading=13.6, textColor=MUTED, alignment=2),
    "bullet": ParagraphStyle("bullet", fontName="Helvetica", fontSize=9.2, leading=12.2, textColor=INK, leftIndent=11, bulletIndent=1),
}


def section(title):
    rule = HRFlowable(width="100%", thickness=0.6, color=RULE, spaceAfter=4)
    rule.keepWithNext = 1  # never leave a heading alone at the bottom of a page
    return [Paragraph(title.upper(), S["h"]), rule]


def row(left, right, widths=(0.74, 0.26)):
    w = A4[0] - 36 * mm
    t = Table([[left, right]], colWidths=[w * widths[0], w * widths[1]])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                           ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 1)]))
    return t


def build(out_path: Path):
    r = RESUME
    doc = SimpleDocTemplate(str(out_path), pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm,
                            topMargin=12 * mm, bottomMargin=10 * mm, title=f"{r['name']} — Resume",
                            author=r["name"], subject=r["title"])
    f = [
        Paragraph(r["name"], S["name"]),
        Paragraph(r["title"], S["title"]),
        Spacer(1, 4),
        Paragraph("  ·  ".join(r["contact"] + r["links"]), S["meta"]),
        Spacer(1, 2),
    ]

    f += section("Profile")
    f.append(Paragraph(r["summary"], S["body"]))

    f += section("Technical Skills")
    w = A4[0] - 36 * mm
    t = Table([[Paragraph(k, S["bold"]), Paragraph(v, S["body"])] for k, v in r["skills"]], colWidths=[w * 0.14, w * 0.86])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                           ("RIGHTPADDING", (0, 0), (-1, -1), 4), ("TOPPADDING", (0, 0), (-1, -1), 0.6),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 0.6)]))
    f.append(t)

    f += section("Professional Experience")
    for job in r["experience"]:
        block = [row(Paragraph(f"{job['role']} — {job['company']}", S["bold"]), Paragraph(job["duration"], S["right"]))]
        block += [Paragraph(p, S["bullet"], bulletText="•") for p in job["points"]]
        if job["tech"]:
            block.append(Paragraph(f"<b>Technologies:</b> {job['tech']}", S["small"]))
        block.append(Spacer(1, 5))
        f.append(KeepTogether(block))

    f += section("Training & Internship")
    f.append(Paragraph("  ·  ".join(f"<b>{n}</b> ({d})" for n, d in r["training"]), S["body"]))
    f.append(Paragraph("Total professional internship experience: 3 Months", S["small"]))

    f += section("Projects")
    for name, title in r["projects"]:
        f.append(Paragraph(f"<b>{name}</b> — {title}", S["bullet"], bulletText="•"))

    f += section("Education")
    for deg, school, year, score in r["education"]:
        f.append(KeepTogether([
            row(Paragraph(deg, S["bold"]), Paragraph(year, S["right"])),
            Paragraph(f"{school}  ·  {score}", S["small"]),
            Spacer(1, 2),
        ]))

    f += section("Certifications")
    for name, issuer, year, grade in r["certifications"]:
        f.append(row(Paragraph(f"<b>{name}</b> — {issuer}", S["body"]), Paragraph(f"{year} · {grade}", S["right"])))

    doc.build(f)


if __name__ == "__main__":
    out = Path(__file__).resolve().parent.parent / "public" / "resume" / "Nikil-V-Resume.pdf"
    out.parent.mkdir(parents=True, exist_ok=True)
    build(out)
    print(f"Wrote {out}")
