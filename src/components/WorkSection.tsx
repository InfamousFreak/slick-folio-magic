import { useRef, useEffect, useState } from 'react';
import InteractiveBlob from './InteractiveBlob';
import { Github, ExternalLink } from 'lucide-react';


interface Project {
  id: number;
  title: string;
  tech: string;
  description: string;
  year: string;
  sourceUrl?: string;
  liveUrl?: string;
}

const projects: Project[] = [
  {
    id: 6,
    title: 'Real-Time Voice Transcription Platform',
    tech: 'Python, FastAPI, LiveKit, faster-whisper, WebSockets, Redis, Docker, SQLite',
    description: 'Real-time speech-to-text over LiveKit audio rooms with sub-200ms chunk transcription, API-key auth, Redis rate limiting and live monitoring',
    year: '2026',
    sourceUrl: 'https://github.com/InfamousFreak/tts-sdk',
  },
  {
    id: 4,
    title: 'Research Monitor : Live ArXiv Intelligence Engine',
    tech: 'Go, Gemma 4B, Ollama, Nomic Embeddings, Vector Search, Goroutines',
    description: 'Engineered a concurrent ArXiv ingestion system in Go using goroutines and bounded worker pools to fetch, parse, and score research papers across multiple category targets in parallel.',
    year: '2025',
    sourceUrl: 'https://github.com/InfamousFreak/resmon',
    liveUrl: 'https://resmon-74i40n2oe-smarak-choudhurys-projects.vercel.app/',
  },
  {
    id: 2,
    title: 'RAG-Based AI Chat System',
    tech: 'FastAPI, Next.js, FAISS, MongoDB, Docker',
    description: 'Retrieval-augmented generation system with semantic search and persistent chat',
    year: '2025',
    sourceUrl: 'https://github.com/InfamousFreak/GPT-railways',
    liveUrl: 'https://ai-chatbot-lime-one.vercel.app/',
  },
  {
    id: 3,
    title: 'Geospatial Field Tracking App',
    tech: 'Flutter, Supabase, PostgreSQL/PostGIS',
    description: 'Offline-capable GPS tracking with role-based access and proximity analysis',
    year: '2025',
    sourceUrl: 'https://github.com/InfamousFreak/Rail_App',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.nerailways.cablerouteplan&hl=en_IN',
  },
  {
    id: 1,
    title: 'AI-Powered ICU Monitoring System',
    tech: 'FastAPI, WebSockets, scikit-learn, Docker',
    description: 'Real-time patient vitals streaming with AI-based sepsis risk scoring',
    year: '2025',
    sourceUrl: 'https://github.com/InfamousFreak/icuserver',
    liveUrl: 'https://icu-control.vercel.app/',
  },
];


const WorkSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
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
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="min-h-screen px-6 py-24 relative"
    >
      {/* Background interactive element removed */}

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-baseline gap-4 mb-16">
          <h2 className="text-5xl md:text-7xl font-bold text-primary">Featured Projects</h2>
          <span className="text-sm text-muted-foreground font-mono">({String(projects.length).padStart(2, '0')})</span>
        </div>

        <div className="space-y-0">
          {projects.map((project, index) => (
            <div
              key={project.id}
              data-index={index}
              className={`group border-t border-border py-8 cursor-pointer transition-all duration-700 ease-out ${visibleItems.includes(index)
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-8'
                }`}
              style={{ '--transition-delay': `${index * 100}ms` } as React.CSSProperties}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start md:items-center gap-4 md:gap-8 flex-1">
                  <span className="text-sm text-muted-foreground font-mono w-8 pt-1 md:pt-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-xl md:text-3xl font-semibold md:whitespace-nowrap text-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 md:hidden">
                      {project.description}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.4fr)_5rem_10rem_10rem] items-center gap-4 md:gap-8 ml-12 md:ml-16">
                  <span className="hidden md:block text-xs text-muted-foreground">
                    {project.description}
                  </span>
                  <span className="col-span-2 md:col-span-1 text-xs text-foreground font-bold font-mono">
                    {project.tech}
                  </span>
                  <span className="text-sm text-muted-foreground font-mono">
                    {project.year}
                  </span>
                  <div>
                    {project.sourceUrl && (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 px-3 py-2 border border-border bg-transparent hover:bg-foreground/10 transition-all duration-300"
                      >
                        <Github className="w-4 h-4" />
                        <span className="text-xs font-mono hidden md:inline">View Source</span>
                      </a>
                    )}
                  </div>
                  <div>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 px-3 py-2 border border-border bg-transparent hover:bg-foreground/10 transition-all duration-300"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span className="text-xs font-mono hidden md:inline">Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
