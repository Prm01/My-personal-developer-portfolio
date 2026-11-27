import { useState, useEffect, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Mail, FolderGit2, GitBranch } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import { PROFILE } from '../lib/profile';

const Hero3D = lazy(() => import('./Hero3D'));

export default function Hero() {
  const [avatarUrl, setAvatarUrl] = useState(null);

  useEffect(() => {
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setAvatarUrl(d?.avatar_url || null))
      .catch(() => setAvatarUrl(null));
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-40 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* 3D Interactive Scene Background */}
      <Suspense fallback={null}>
        <Hero3D />
      </Suspense>

      {/* 3D grid floor receding to a horizon */}
      <div className="grid-floor-wrap absolute inset-x-0 bottom-0 h-[34%] overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="grid-floor" />
        <div className="absolute inset-x-0 top-0 h-px bg-black/30 dark:bg-white/30" />
      </div>


      {/* Hero Content Overlay */}
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-12 lg:gap-8 items-center">
          {/* Main Info Column */}
          <div className="text-center lg:text-left">
            {/* Status Pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-6"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-black/20 dark:border-white/25 bg-white/80 dark:bg-black/60 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold shadow-sm backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-black dark:bg-white" aria-hidden="true" />
                <span>B.Tech Mathematics &amp; Computing @ RGIPT (2027)</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-black/20 dark:border-white/25 bg-white/80 dark:bg-black/60 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold shadow-sm backdrop-blur-md">
                <GitBranch size={13} />
                <span>Creator of Recura · Open Source Contributor</span>
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-purple-500 via-amber-400 to-emerald-400 bg-clip-text text-transparent">
                Pramod Yadav
              </span>
            </motion.h1>

            {/* Typing animation: Full Stack & AI Developer, Backend Engineer, Open Source Contributor */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-3 text-xl sm:text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-200 min-h-[38px] flex items-center justify-center lg:justify-start"
            >
              <TypeAnimation
                sequence={[
                  'Full Stack & AI Developer',
                  1800,
                  'Backend Engineer',
                  1800,
                  'Open Source Contributor',
                  1800
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="bg-gradient-to-r from-purple-500 via-amber-400 to-emerald-400 bg-clip-text text-transparent font-bold"
              />
            </motion.div>

            {/* One-line value statement */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Final-year Math &amp; Computing student building AI infrastructure and full-stack apps. Creator of Recura, an open-source LLM gateway in Go, with merged PRs in Learning Unlimited and Neutralinojs.
            </motion.p>

            {/* Action Buttons: View Projects, Contact */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3.5 justify-center lg:justify-start items-center"
            >
              <a
                href="#projects"
                className="btn-accent"
                aria-label="View Featured Projects"
              >
                <FolderGit2 size={18} aria-hidden="true" />
                <span>View Projects</span>
              </a>

              <a
                href="#contact"
                className="btn-secondary"
                aria-label="Scroll to Contact section"
              >
                <Mail size={18} aria-hidden="true" />
                <span>Contact</span>
              </a>
            </motion.div>
          </div>

          {/* Profile Card / Avatar Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex justify-center"
          >
            <div className="group [perspective:900px]">
              {/* Profile card, tilted in 3D; straightens on hover */}
              <div className="relative p-5 sm:p-6 rounded-3xl card-glass flex flex-col items-center text-center max-w-[280px] sm:max-w-[300px] transition-transform duration-500 ease-out [transform:rotateY(-14deg)_rotateX(6deg)] group-hover:[transform:rotateY(0deg)_rotateX(0deg)] motion-reduce:[transform:none]">
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border border-black dark:border-white/60 bg-neutral-100 dark:bg-neutral-900 mb-4 grid-pattern">
                  <img
                    src={avatarUrl || `https://github.com/${PROFILE.githubUsername}.png`}
                    alt="Pramod Yadav profile portrait"
                    className="w-full h-full object-cover"
                    loading="eager"
                    width="192"
                    height="192"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://avatars.githubusercontent.com/u/148766723?v=4';
                    }}
                  />
                </div>

                <div className="w-full space-y-1">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    Pramod Yadav
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Mathematics &amp; Computing, RGIPT 2027
                  </p>
                  <div className="mt-3 pt-3 border-t border-dashed border-black/20 dark:border-white/20 flex items-center justify-center gap-2 text-xs text-slate-700 dark:text-slate-200">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <span>Open to full-time roles, 2027</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
