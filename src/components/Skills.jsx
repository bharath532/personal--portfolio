import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPostman,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { Braces } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import './Skills.css'

/** Skill groups with their accent colour and brand icon metadata. */
const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    accent: '#61DAFB',
    skills: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
    ],
  },
  {
    title: 'Backend',
    accent: '#339933',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, color: '#000000' },
      { name: 'REST API', icon: Braces, color: '#4d4d4d' },
    ],
  },
  {
    title: 'Database',
    accent: '#47A248',
    skills: [{ name: 'MongoDB', icon: SiMongodb, color: '#47A248' }],
  },
  {
    title: 'Tools',
    accent: '#7928CA',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#181717' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
    ],
  },
]

/** Staggered entrance for the category wells. */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
}

/** Fade-up entrance for an individual category well. */
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
}

/**
 * Skills section: responsive bento wells grouped by category, each containing
 * brand-coloured technology chips with a cursor-tracked spotlight.
 */
export default function Skills() {
  const shouldReduceMotion = useReducedMotion()
  const container = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : containerVariants
  const item = shouldReduceMotion ? { hidden: {}, visible: {} } : itemVariants

  /**
   * Move a category well's spotlight to the pointer position.
   * Mouse-only and skipped when the user prefers reduced motion.
   */
  const handleCategoryPointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return

    const card = event.currentTarget
    const rect = card.getBoundingClientRect()

    card.style.setProperty(
      '--x',
      `${((event.clientX - rect.left) / rect.width) * 100}%`,
    )
    card.style.setProperty(
      '--y',
      `${((event.clientY - rect.top) / rect.height) * 100}%`,
    )
  }

  /** Clear the spotlight variables when the pointer leaves a well. */
  const handleCategoryPointerLeave = (event) => {
    const card = event.currentTarget
    card.style.removeProperty('--x')
    card.style.removeProperty('--y')
  }

  return (
    <motion.section
      className="skills"
      id="skills"
      data-scroll-section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={container}
    >
      <div className="container">
        <p className="section-eyebrow">Skills</p>
        <h2 className="section-title">Technologies I Work With</h2>

        <div className="tech-wall">
          {SKILL_CATEGORIES.map((category) => (
            <motion.div
              key={category.title}
              className="tech-category"
              style={{ '--well-accent': category.accent }}
              variants={item}
              onPointerMove={handleCategoryPointerMove}
              onPointerLeave={handleCategoryPointerLeave}
            >
              <div className="tech-category-header">
                <h3 className="tech-category-title">{category.title}</h3>
                <span className="tech-category-count" aria-hidden="true">
                  {String(category.skills.length).padStart(2, '0')}
                </span>
              </div>

              <div className="tech-chips">
                {category.skills.map((skill) => {
                  const Icon = skill.icon
                  return (
                    <span
                      key={skill.name}
                      className="tech-chip"
                      data-skill={skill.name
                        .toLowerCase()
                        .replace(/[^a-z]/g, '')}
                      style={{ '--skill-color': skill.color }}
                    >
                      <Icon className="tech-chip-icon" />
                      <span className="tech-chip-name">{skill.name}</span>
                    </span>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
