import { useRef, useEffect, useState } from 'react';
import { Building2, MapPin, Calendar, TrendingUp } from 'lucide-react';

interface Experience {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  location?: string;
  description?: string;
  achievements?: string[];
  technologies: string[];
}

// Newest first
const experiences: Experience[] = [
  {
    company: 'Skinovation Sciences',
    role: 'Software Developer Intern',
    period: 'Nov 2026 – Present',
    current: true,
    description: 'End-to-end CRM and operations platform',
    achievements: [
      'Built the client’s CRM and operations platform with a React/TypeScript frontend and Django REST API using JWT, Google OAuth, and role-based access.',
      'Designed a 16-stage project pipeline with stage locking, delay tracking, and real-time task reminders over WebSockets with Django Channels.',
      'Built requirement capture with Groq voice transcription, Drive uploads, branded Excel cost proposals, batch records, inventory, and invoicing.'
    ],
    technologies: ['React', 'TypeScript', 'Django REST', 'PostgreSQL', 'Django Channels', 'Vercel', 'Railway']
  },
  {
    company: 'Ezyhelpers',
    role: 'Software Developer Intern',
    period: 'Oct 2026 – Present',
    current: true,
    description: 'Backend reliability, earnings accuracy, and field-officer reporting',
    achievements: [
      'Caught a race condition in withdrawal approvals during a backend review and fixed it with a row-level lock inside a transaction; also flagged a stored-XSS vulnerability. Verified fixes on a local Docker database without touching production.',
      'Fixed an earnings-accuracy bug so only completed jobs count as earned, while running jobs appear as locked.',
      'Corrected field-officer login reports where authentication tokens were counted instead of login events and deactivated users remained listed; added regression tests with no migration.'
    ],
    technologies: ['Flutter', 'Riverpod', 'Django/DRF', 'PostgreSQL', 'Docker']
  },
  {
    company: 'Bintix',
    role: 'Automation & Data Intern',
    period: 'Jun 2026 – Aug 2026',
    description: 'Support triage automation and operational data routing',
    achievements: [
      'Built a multi-stage support triage system as a LangGraph state machine on FastAPI, using lightweight intent classifiers to route tickets and cut LLM token usage.',
      'Implemented deterministic routing with a ≥ 0.75 confidence threshold and tie-breaking nodes; automatically escalated inactive accounts (≥ 60 days) or missing records to a human.',
      'Kept the LLM away from SQL: isolated database services ran parameterized MySQL queries across 10+ operational buckets, with explicit session context managers to prevent connection pool exhaustion.'
    ],
    technologies: ['Python 3.10+', 'FastAPI', 'LangGraph', 'Gemini API', 'MySQL', 'Pydantic', 'Docker']
  },
  {
    company: 'Remote Physios',
    role: 'Backend Intern',
    period: 'May 2026 – Jul 2026',
    description: 'Healthcare systems and video streaming',
    achievements: [
      'Built a WebRTC video conferencing room from scratch in Go/Pion with a custom SFU: video, voice and mute, with no third-party SDK.',
      'Built a multi-language speech-to-text and text-to-speech platform using faster-whisper.',
      'Built the FastAPI and Next.js integration layer for both tools.'
    ],
    technologies: ['FastAPI', 'Hugging Face', 'Go/Pion', 'WebRTC', 'Next.js']
  },
  {
    company: 'LogicBoots',
    role: 'FullStack/AI Intern',
    period: 'Aug 2025 – Jan 2026',
    location: 'India',
    description: 'Building AI products in healthcare',
    achievements: [
      'Developed a Retrieval-Augmented Generation (RAG) system with a FastAPI backend and Next.js frontend, supporting persistent chat history.',
      'Implemented FAISS-based vector search with MongoDB Atlas for hybrid semantic retrieval, achieving sub-second query performance.',
      'Automated pipelines for PDF and DOCX ingestion, embedding generation, and persistent vector storage using Sentence Transformers.',
      'Containerized services with Docker and resolved deployment issues including SSL/TLS, CORS, and dependency conflicts.',
      'Deployed the system on cloud platforms with CI/CD pipelines enabling zero-downtime updates.'
    ],
    technologies: ['Python', 'FastAPI', 'Next.js', 'Flutter', 'FAISS', 'MongoDB Atlas', 'Postgres', 'Sentence Transformers', 'Docker']
  }
];

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const itemObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleItems((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.2 }
    );

    const items = sectionRef.current?.querySelectorAll('[data-index]');
    items?.forEach((item) => itemObserver.observe(item));

    return () => itemObserver.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="min-h-screen px-6 py-24 relative"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-5xl md:text-7xl font-bold text-primary mb-4 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            Experience
          </h2>
          <p
            className={`text-muted-foreground transition-all duration-1000 delay-100 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            Building innovative solutions and driving measurable impact
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-4 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-4">
            {experiences.map((exp, index) => (
              <div
                key={exp.company}
                data-index={index}
                className={`relative pl-8 md:pl-12 transition-all duration-700 ease-out ${visibleItems.includes(index)
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 -translate-x-8'
                  }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-4 top-6 -translate-x-1/2 w-3 h-3 bg-primary rounded-full border-2 border-background" />
                {exp.current && (
                  <div className="absolute left-0 md:left-4 top-6 -translate-x-1/2 w-3 h-3 bg-primary/30 rounded-full animate-ping" />
                )}

                {/* Card: compact by default, expands on hover/focus */}
                <div
                  tabIndex={0}
                  className="group border-l-2 border-primary/50 border-y border-r border-y-border border-r-border bg-transparent backdrop-blur-sm px-6 py-4 hover:border-l-primary focus-visible:border-l-primary outline-none transition-colors duration-300"
                >
                  {/* Compact header: title, role, date */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 border border-border bg-transparent flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground leading-tight">{exp.company}</h3>
                        <p className="text-sm text-muted-foreground">{exp.role}</p>
                      </div>
                    </div>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground font-mono whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                  </div>

                  {/* Expandable details */}
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                    <div className="overflow-hidden">
                      <div className="pt-4 mt-4 border-t border-border opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-500">
                        {exp.location && (
                          <span className="flex items-center gap-1 mb-4 text-sm text-muted-foreground">
                            <MapPin className="w-3.5 h-3.5" />
                            {exp.location}
                          </span>
                        )}

                        {exp.achievements ? (
                          <div className="mb-4">
                            <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                              <TrendingUp className="w-4 h-4 text-primary" />
                              Key Achievements
                            </h4>
                            <ul className="space-y-2">
                              {exp.achievements.map((achievement) => (
                                <li key={achievement} className="flex items-start gap-2 text-sm text-muted-foreground">
                                  <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                                  <span>{achievement}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : (
                          exp.description && (
                            <p className="mb-4 text-sm text-muted-foreground">{exp.description}</p>
                          )
                        )}

                        <div>
                          <h4 className="text-sm font-semibold text-foreground mb-3">Technologies Used</h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 text-xs font-mono border border-border bg-transparent hover:bg-foreground/10 hover:text-foreground transition-colors duration-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
