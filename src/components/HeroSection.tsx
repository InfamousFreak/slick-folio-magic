import { useEffect, useState } from 'react';
import InteractiveBlob from './InteractiveBlob';
import { Linkedin, Github, Code2, FileCode2 } from 'lucide-react';
import { Sun, Moon } from 'lucide-react'; 

const socialLinks = [
  { name: 'Resume', icon: FileCode2, url: 'https://drive.google.com/file/d/1HU-LTcGM5qGKgWa5Ji_eeemD1GgF5XQJ/view?usp=sharing' },
  { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/smarak-choudhury-423b39280/' },
  { name: 'GitHub', icon: Github, url: 'https://github.com/InfamousFreak' },
  { name: 'LeetCode', icon: Code2, url: 'https://leetcode.com/u/csmarak141/' },
];

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen relative overflow-hidden pt-24 px-6">
      {/* Content */}
      <div className="relative z-10">
        {/* Tagline */}
        <p 
          className={`text-sm md:text-base text-muted-foreground max-w-md mt-8 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Backend & AI engineer. Go, Python, FastAPI. RAG systems, real-time WebRTC, geospatial apps.
        </p>

        {/* Main Typography */}
        <div className="mt-12 md:mt-20">
          <h1
            className="text-[10vw] md:text-[10vw] font-bold leading-[0.85] tracking-tight text-primary"
            style={{ fontFamily: "'Agrandir', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif" }}
          >
            <span 
              className={`block transition-all duration-1000 delay-200 ease-out ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
            >
              SMARAK
            </span>
            <span 
              className={`block transition-all duration-1000 delay-400 ease-out ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
            >
              CHOUDHURY
            </span>
          </h1>
        </div>

        {/* Social Buttons */}
        <div 
          className={`flex flex-wrap gap-3 mt-12 transition-all duration-1000 delay-500 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-4 py-2.5 border backdrop-blur-sm transition-all duration-300 group ${
                  social.name === 'Resume'
                    ? 'border-foreground bg-foreground text-primary-foreground font-semibold hover:bg-foreground/85'
                    : 'border-border bg-transparent hover:bg-foreground/10'
                }`}
              >
                <Icon className={`w-4 h-4 transition-colors ${social.name === 'Resume' ? '' : 'text-muted-foreground group-hover:text-accent-foreground'}`} />
                <span className={`text-sm transition-colors ${social.name === 'Resume' ? '' : 'text-foreground group-hover:text-accent-foreground'}`}>
                  {social.name}
                </span>
              </a>
            );
          })}
        </div>

        {/* CTA Box */}
        <div 
          className={`absolute top-28 right-6 md:right-12 lg:right-24 max-w-xs transition-all duration-1000 delay-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        >
          <div className="p-4 border border-border bg-transparent backdrop-blur-sm">
            <a 
              href="mailto:smkchoudhury@yahoo.com" 
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors group"
            >
              <span className="w-6 h-6 border border-foreground flex items-center justify-center group-hover:bg-foreground group-hover:text-primary-foreground transition-all duration-300">
                ↗
              </span>
              <span className="relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-foreground after:transition-all after:duration-300 group-hover:after:w-full">
                Get in touch
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
