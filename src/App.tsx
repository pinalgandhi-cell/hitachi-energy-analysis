import { useState } from "react";

const data = [
  {
    group: "Grid & Energy Management Systems (SCADA/EMS/GMS)",
    description: "Core power grid control software — their flagship product area. SCADA, Energy Management Systems, and Generation Management Systems used by utilities worldwide.",
    roles: ["R&D Senior Software Engineer", "Senior SCADA EMS Application Developer", "Lead DevOps Engineer", "Senior DevOps/CM Engineer", "DevOps Engineer"],
    locations: ["Västerås (Sweden)", "Krakow (Poland)", "Bangalore (India)", "Houston & San Jose (USA)"],
    languages: ["C#/.NET 6-8", "C++", "Rust", "Python", "SQL"],
    frameworks: ["ASP.NET Core", "REST APIs", "Entity Framework Core", "PyTest"],
    infrastructure: ["Azure (AKS)", "Docker", "Kubernetes", "Kafka", "Terraform", "Ansible", "Helm"],
    databases: ["PostgreSQL", "SQL Server", "Oracle"],
    tools: ["Azure DevOps", "Git", "Jenkins", "Prometheus", "Grafana", "Loki", "SonarQube", "BlackDuck"],
    cosineAngle: "Massive microservice codebase in C#, C++, and Rust processing millions of messages/sec via Kafka. Greenfield architecture being built from scratch alongside legacy SCADA modernisation. Cosine is optimised for C#/.NET and can accelerate code generation, refactoring, and test automation across these globally distributed teams."
  },
  {
    group: "Asset & Work Management (Field Service Software)",
    description: "Three-tier microservice-based software that powers field technicians managing power, gas, and essential services globally. Customer-facing SaaS product.",
    roles: ["Senior Full Stack Developer (React & .NET)", "Full Stack Developer (React & .NET)", "Software Engineer"],
    locations: ["Bangalore (India)", "Chennai (India)"],
    languages: ["C#/.NET Core", "TypeScript", "JavaScript", "SQL"],
    frameworks: ["React", "ASP.NET Core", "Entity Framework Core", "REST APIs"],
    infrastructure: ["Microsoft Azure", "Kubernetes", "Docker", "CI/CD Pipelines"],
    databases: ["PostgreSQL", "SQL Server"],
    tools: ["Azure DevOps", "Git", "GitHub Actions"],
    cosineAngle: "Full-stack React + .NET microservices — Cosine excels at this stack. Multiple seniority levels being hired (3+ to 8+ years), suggesting team scaling. Cosine can accelerate feature delivery, code reviews, and test coverage across the full stack."
  },
  {
    group: "Transformer Design Software (R&D / Factory)",
    description: "Electrical design and engineering software used directly in transformer manufacturing factories. Modernising legacy .NET codebases to .NET Core.",
    roles: ["R&D Software Developer - Transformers", "Design System Developer Engineer"],
    locations: ["Raleigh, NC (USA)", "Jefferson City, MO (USA)"],
    languages: ["C#/.NET (VB.NET legacy)", ".NET Core", "SQL"],
    frameworks: [".NET Framework → .NET Core migration", "CI/CD Pipelines"],
    infrastructure: ["Azure DevOps", "Git"],
    databases: ["MS SQL Server"],
    tools: ["Azure DevOps", "Git"],
    cosineAngle: "Active legacy modernisation from VB.NET/.NET Framework to .NET Core. Cosine dramatically reduces migration time through automated refactoring, code translation, and regression test generation."
  },
  {
    group: "Full-Stack Java / Spring Boot Platform",
    description: "Java-based application development for energy platform services, including backend APIs and modern frontend interfaces.",
    roles: ["Full-Stack Java Developer", "Junior Java Software Engineer", "Java Backend Engineer"],
    locations: ["Chennai (India)", "Denver, CO (USA)"],
    languages: ["Java", "JavaScript", "HTML5/CSS3", "SQL"],
    frameworks: ["Spring Boot", "JPA/Hibernate", "RESTful APIs", "Microservices"],
    infrastructure: ["CI/CD", "Agile/Scrum"],
    databases: ["SQL (relational)", "NoSQL"],
    tools: ["Git", "Jenkins", "Azure DevOps"],
    cosineAngle: "Standard enterprise Java/Spring Boot — Cosine is optimised for Java and can accelerate API development, boilerplate reduction, and test scaffolding significantly."
  },
  {
    group: "SAP S/4HANA & Enterprise Platform",
    description: "Large-scale SAP transformation programme covering analytics, finance (R2R), BTP development, CDS views, and enterprise architecture. Central to their business operations.",
    roles: ["CDS Developer", "SAP BTP Developer", "Analytics Solution Architect", "SAP Product & Technology Specialist", "SAP Solution Architect"],
    locations: ["Krakow (Poland)", "Bangalore (India)", "Dublin (Ireland)"],
    languages: ["ABAP on HANA", "CDS Views", "OData", "JavaScript (Fiori)"],
    frameworks: ["SAP S/4HANA", "SAP BTP", "SAP Fiori", "SAP Datasphere", "Mulesoft"],
    infrastructure: ["SAP Cloud", "CI/CD for BTP", "SAP AI Core"],
    databases: ["SAP HANA"],
    tools: ["PlanViz", "SAP Build", "SAP Integration Suite"],
    cosineAngle: "High-volume, pattern-based development. Cosine is optimised for SAP ABAP language and can accelerate CDS view creation, ABAP modernisation, and Fiori app building. SAP BTP low-code and AI services exploration is explicitly mentioned — a natural entry point for Cosine."
  },
  {
    group: "Embedded Systems & Industrial IoT",
    description: "Embedded software for grid automation hardware — protection relays, substation controllers, and industrial communication devices.",
    roles: ["Senior Embedded Developer", "Senior Embedded C++ Developer"],
    locations: ["Krakow (Poland)"],
    languages: ["Embedded C", "C++", "C#", "Python"],
    frameworks: ["Embedded Linux", "IEC/IEEE standards"],
    infrastructure: ["GitLab", "Azure DevOps", "Jenkins", "Build automation for embedded DUTs"],
    databases: [],
    tools: ["Azure DevOps", "GitLab CI"],
    cosineAngle: "Embedded C/C++ with strict standards compliance (IEC, IEEE). Cosine can assist with constrained code generation, automated test harness creation, and standards-compliant documentation."
  },
  {
    group: "Cloud Infrastructure & DevOps Platform",
    description: "Cross-cutting DevOps and cloud platform team supporting all product lines. Building CI/CD pipelines, container orchestration, monitoring, and AI/MLOps capabilities.",
    roles: ["DevOps Engineer", "Lead DevOps Engineer", "Senior DevOps Integration Engineer", "Senior Cloud Infrastructure Engineer"],
    locations: ["Krakow (Poland)", "Chennai (India)", "Bangalore (India)"],
    languages: ["Python", "Bash", "PowerShell", "C#"],
    frameworks: ["Terraform (IaC)", "Ansible", "Helm"],
    infrastructure: ["Azure (AKS)", "Docker", "Kubernetes", "AWS/GCP (secondary)", "VMware"],
    databases: ["PostgreSQL"],
    tools: ["Azure DevOps Pipelines", "Jenkins", "Prometheus", "Grafana", "Loki", "SonarQube", "BlackDuck", "MSBuild", "CMake", "Bazel"],
    cosineAngle: "IaC templates, pipeline definitions, and Helm charts are prime targets for Cosine-generated boilerplate. MLOps is explicitly called out as desirable — Cosine can bridge the gap between DevOps and AI/ML workloads."
  },
  {
    group: "Cybersecurity (OT/IT)",
    description: "Industrial cybersecurity for operational technology environments — protecting critical power grid infrastructure from threats.",
    roles: ["Industrial Cybersecurity Operations Specialist"],
    locations: ["Krakow (Poland)"],
    languages: ["Python", "Bash", "PowerShell"],
    frameworks: ["OT Security frameworks", "Network security"],
    infrastructure: ["Windows/Linux", "Network devices"],
    databases: [],
    tools: ["SIEM tools", "Vulnerability scanners"],
    cosineAngle: "Growing area as grid digitalisation increases attack surface. Cosine can assist with security policy codification, vulnerability analysis scripting, and compliance documentation."
  }
];

const summary = {
  topLanguages: [
    { name: "C# / .NET", count: 7, pct: 88 },
    { name: "SQL", count: 6, pct: 75 },
    { name: "Python", count: 5, pct: 63 },
    { name: "TypeScript / JS", count: 4, pct: 50 },
    { name: "C / C++", count: 4, pct: 50 },
    { name: "Java", count: 2, pct: 25 },
    { name: "ABAP / CDS", count: 1, pct: 13 },
    { name: "Rust", count: 1, pct: 13 },
  ],
};

export default function App() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", minHeight: "100vh", padding: "32px 16px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <h1 style={{ color: "#f8fafc", fontSize: 28, fontWeight: 700, marginBottom: 4 }}>
          Hitachi Energy — Software Engineering Hiring Landscape
        </h1>
        <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 32 }}>
          Tech stacks, business areas & the Cosine acceleration opportunity
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 32 }}>
          {[
            { label: "Open Engineering Roles", value: "1,350+" },
            { label: "IT / Software Roles", value: "149+" },
            { label: "Countries Hiring", value: "60+" },
          ].map((s, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: "16px 20px", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ color: "#e2e8f0", fontSize: 24, fontWeight: 700 }}>{s.value}</div>
              <div style={{ color: "#64748b", fontSize: 12 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: 24, border: "1px solid rgba(255,255,255,0.08)", marginBottom: 32 }}>
          <h2 style={{ color: "#e2e8f0", fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Language & Platform Prevalence Across Business Areas</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {summary.topLanguages.map((l, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 120, color: "#cbd5e1", fontSize: 13, flexShrink: 0 }}>{l.name}</div>
                <div style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: 6, height: 24, overflow: "hidden" }}>
                  <div style={{
                    width: `${l.pct}%`, height: "100%",
                    background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
                    borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 8,
                    transition: "width 0.5s ease"
                  }}>
                    <span style={{ color: "#fff", fontSize: 11, fontWeight: 600 }}>{l.pct}%</span>
                  </div>
                </div>
                <div style={{ color: "#64748b", fontSize: 11, width: 80, textAlign: "right" }}>{l.count}/8 areas</div>
              </div>
            ))}
          </div>
        </div>

        <h2 style={{ color: "#e2e8f0", fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Business Areas & Tech Stacks</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {data.map((g, i) => {
            const isOpen = expanded === i;
            return (
              <div key={i} style={{
                background: "rgba(255,255,255,0.04)", borderRadius: 12,
                border: isOpen ? "1px solid rgba(255,255,255,0.15)" : "1px solid rgba(255,255,255,0.06)",
                overflow: "hidden", transition: "all 0.2s"
              }}>
                <div
                  onClick={() => setExpanded(isOpen ? null : i)}
                  style={{ padding: "16px 20px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
                >
                  <div>
                    <div style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 600 }}>{g.group}</div>
                    <div style={{ color: "#64748b", fontSize: 12, marginTop: 2 }}>{g.description.slice(0, 100)}...</div>
                  </div>
                  <div style={{ color: "#64748b", fontSize: 18, transform: isOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>▼</div>
                </div>

                {isOpen && (
                  <div style={{ padding: "0 20px 20px" }}>
                    <div style={{ color: "#94a3b8", fontSize: 13, marginBottom: 16 }}>{g.description}</div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                      <div>
                        <div style={{ color: "#64748b", fontSize: 11, fontWeight: 600, textTransform: "uppercase", marginBottom: 6 }}>Languages</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                          {g.languages.map((t, j) => (
                            <span key={j} style={{ background: "rgba(59,130,246,0.15)", color: "#93c5fd", fontSize: 12, padding: "3px 8px", borderRadius: 6 }}>{t}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div style={{ color: "#64748b", fontSize: 11, fontWeight: 600, textTransform: "uppercase", marginBottom: 6 }}>Frameworks</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                          {g.frameworks.map((t, j) => (
                            <span key={j} style={{ background: "rgba(16,185,129,0.15)", color: "#6ee7b7", fontSize: 12, padding: "3px 8px", borderRadius: 6 }}>{t}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div style={{ color: "#64748b", fontSize: 11, fontWeight: 600, textTransform: "uppercase", marginBottom: 6 }}>Infrastructure</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                          {g.infrastructure.map((t, j) => (
                            <span key={j} style={{ background: "rgba(168,85,247,0.15)", color: "#c4b5fd", fontSize: 12, padding: "3px 8px", borderRadius: 6 }}>{t}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div style={{ color: "#64748b", fontSize: 11, fontWeight: 600, textTransform: "uppercase", marginBottom: 6 }}>Locations</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                          {g.locations.map((t, j) => (
                            <span key={j} style={{ background: "rgba(255,255,255,0.06)", color: "#94a3b8", fontSize: 12, padding: "3px 8px", borderRadius: 6 }}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {g.databases.length > 0 && (
                      <div style={{ marginBottom: 16 }}>
                        <div style={{ color: "#64748b", fontSize: 11, fontWeight: 600, textTransform: "uppercase", marginBottom: 6 }}>Databases</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                          {g.databases.map((t, j) => (
                            <span key={j} style={{ background: "rgba(251,191,36,0.15)", color: "#fcd34d", fontSize: 12, padding: "3px 8px", borderRadius: 6 }}>{t}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div style={{ color: "#64748b", fontSize: 11, fontWeight: 600, textTransform: "uppercase", marginBottom: 6 }}>Example Roles</div>
                    <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 16 }}>{g.roles.join(" · ")}</div>

                    <div style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 8, padding: 14 }}>
                      <div style={{ color: "#60a5fa", fontSize: 11, fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>🚀 Cosine Acceleration Opportunity</div>
                      <div style={{ color: "#93c5fd", fontSize: 13 }}>{g.cosineAngle}</div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ background: "rgba(59,130,246,0.06)", border: "1px solid rgba(59,130,246,0.15)", borderRadius: 12, padding: 24, marginTop: 32 }}>
          <h2 style={{ color: "#60a5fa", fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Key Takeaways for the Cosine Pitch</h2>
          <div style={{ color: "#cbd5e1", fontSize: 13, lineHeight: 1.7 }}>
            <p style={{ marginBottom: 10 }}><strong style={{ color: "#f1f5f9" }}>1. Dominant stack is C#/.NET + Azure + Kubernetes</strong> — present in nearly every business area. Cosine is optimised for C#/.NET and can deliver code generation, refactoring, and test automation at scale.</p>
            <p style={{ marginBottom: 10 }}><strong style={{ color: "#f1f5f9" }}>2. Active legacy modernisation</strong> — VB.NET → .NET Core migrations (Transformer factory software), SCADA codebase evolution. Cosine dramatically accelerates these migration patterns.</p>
            <p style={{ marginBottom: 10 }}><strong style={{ color: "#f1f5f9" }}>3. Massive global hiring pressure</strong> — 1,350+ engineering roles across 60 countries. Cosine acts as a force multiplier, making existing teams more productive rather than solely relying on headcount growth.</p>
            <p style={{ marginBottom: 10 }}><strong style={{ color: "#f1f5f9" }}>4. Greenfield microservice architecture at scale</strong> — Kafka processing millions of messages/sec, Kubernetes orchestration. Boilerplate-heavy patterns where Cosine delivers immediate productivity gains.</p>
            <p style={{ marginBottom: 10 }}><strong style={{ color: "#f1f5f9" }}>5. SAP enterprise transformation underway</strong> — Heavy CDS view, ABAP, and Fiori development. Cosine is optimised for SAP ABAP and can reduce cycle times across these repetitive development patterns.</p>
            <p><strong style={{ color: "#f1f5f9" }}>6. Already investing in AI/ML</strong> — MLOps, SAP AI Core, and AI-based grid software explicitly mentioned in job descriptions. They're primed for Cosine's AI-augmented development workflows.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
