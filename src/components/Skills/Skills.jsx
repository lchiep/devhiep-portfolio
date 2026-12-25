import skills from "../../data/skills.json"
import "./Skills.css"
import { useContext } from "react"
import { LanguageContext } from "../../context/LanguageContext"
import vn from "../../i18n/vn.json"
import en from "../../i18n/en.json"

// Lucide icons
import {
  Server,
  Database,
  Globe,
  Code,
  Cpu,
  Atom,
  Layout,
  FileCode,
  Wind,
  Layers,
  ShieldCheck,
  Send,
  KeyRound,
  Table,
  Coffee,
  GitBranch,
  Play,
  Cloud,
  Brain,
  Bot,
  Sparkles,
  Search,
  Workflow,
  Wand2,
  Blocks
} from "lucide-react"

const iconMap = {
  "React.js": Atom,
  "Next.js": Layout,
  "TypeScript": FileCode,
  "JavaScript": Code,
  "Tailwind CSS": Wind,
  "TanStack Query": Layers,
  "React Hook Form": Blocks,
  "Zod": ShieldCheck,
  "Node.js": Server,
  "Express.js": Cpu,
  "REST API": Globe,
  "Axios": Send,
  "JWT": KeyRound,
  "Supabase": Database,
  "Java": Coffee,
  "PostgreSQL": Database,
  "MongoDB": Database,
  "Neon": Database,
  "SQL": Table,
  "Claude": Brain,
  "ChatGPT": Bot,
  "Gemini": Sparkles,
  "Perplexity": Search,
  "n8n": Workflow,
  "LLM APIs": Cpu,
  "Prompt Engineering": Wand2,
  "Git": GitBranch,
  "GitHub Actions": Play,
  "Postman": Send,
  "Vercel": Cloud,
  "Render": Cloud
}

const groups = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend & API" },
  { key: "database", label: "Database" },
  { key: "ai", label: "AI" },
  { key: "automation", label: "Automation" },
  { key: "tools", label: "Tools" }
]

const Skills = () => {
  const { lang } = useContext(LanguageContext)
  const t = lang === "vn" ? vn : en

  return (
    <section className="skills-section" id="skills">
      {/* TITLE */}
      <div className="skills-title-wrapper">
        <span className="skills-icon">💡</span>
        <h2 className="skills-title">{t.skillsTitle || "Skills"}</h2>
        <span className="skills-icon">💡</span>
      </div>

      {groups.map(group => {
        const items = skills.filter(skill => skill.type === group.key)
        if (items.length === 0) return null

        return (
          <div key={group.key} className="skill-group">
            <h3 className="skill-group-title">{group.label}</h3>

            <div className="skills-grid">
              {items.map(skill => {
                const Icon = iconMap[skill.name] || Code

                return (
                  <div key={skill.id} className="skill-card">
                    <div className="skill-glow" />

                    <div className="skill-icon">
                      <Icon size={24} />
                    </div>

                    <h4 className="skill-name">{skill.name}</h4>
                    <p className="skill-level">{skill.level}</p>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </section>
  )
}

export default Skills
