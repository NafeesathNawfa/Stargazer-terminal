import { useState } from 'react'
import { motion } from 'motion/react'
import aboutMeSpread from '../assets/cards/about_me.webp'
import noteCard from '../assets/cards/note-card.webp'
import waxSeal from '../assets/cards/wax-seal.webp'
import bgImage from '../assets/bg.webp'
import profilePhoto from '../assets/photo.jpeg'

const TABS = [
  { id: 'about', label: 'About me' },
  { id: 'projects', label: 'Projects' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'connect', label: 'Connect' },
]

export default function AboutMeCodex({ onReplayIntro }) {
  const [activeTab, setActiveTab] = useState('about')

  return (
    <motion.main
      className="relative min-h-screen w-screen overflow-hidden bg-[#0B1A30]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <img
        src={bgImage}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="fixed inset-0 z-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-[#0B1A30]/35 backdrop-blur-[2px]"
      />

      <button
        type="button"
        onClick={onReplayIntro}
        className="fixed top-5 right-5 z-30 cursor-pointer select-none rounded-sm border border-[#E2BA6F]/60 bg-[#0B1A30]/85 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#E2BA6F] backdrop-blur-sm transition-colors hover:bg-[#0B1A30] hover:text-[#F6E28C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6E28C]/80 sm:top-7 sm:right-7"
      >
        Replay Intro
      </button>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-3 py-6 sm:px-6">
        <div
          className="relative mx-auto w-[min(95vw,1240px)] select-none aspect-[16/9]"
          style={{
            '--photo-top': '23.6%',
            '--photo-left': '22.9%',
            '--photo-width': '19.5%',
            '--photo-height': '52.0%',
            '--seal-top': '66.5%',
            '--seal-left': '19.2%',
            '--seal-width': '7.8%',
          }}
        >
          <img
            src={aboutMeSpread}
            alt="About me codex"
            draggable={false}
            className="pointer-events-none block h-full w-full object-contain drop-shadow-[0_22px_55px_rgba(11,26,48,0.7)]"
          />

          {/* Layer 1: Photo inside left portrait frame */}
          <div
            className="absolute z-10 overflow-hidden"
            style={{
              top: 'var(--photo-top)',
              left: 'var(--photo-left)',
              width: 'var(--photo-width)',
              height: 'var(--photo-height)',
            }}
          >
            <img
              src={profilePhoto}
              alt="Nafeesath"
              draggable={false}
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Layer 2: Wax seal on top of photo corner */}
          <img
            src={waxSeal}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute z-20 h-auto select-none drop-shadow-[0_4px_10px_rgba(19,36,38,0.35)]"
            style={{
              top: 'var(--seal-top)',
              left: 'var(--seal-left)',
              width: 'var(--seal-width)',
            }}
          />

          {/* Top note card */}
          <section
            aria-labelledby="about-introduction"
            className="absolute z-10"
            style={{
              top: '22.5%',
              left: '57.6%',
              width: '29.4%',
              height: '25.5%',
            }}
          >
            <img
              src={noteCard}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none h-full w-full select-none object-fill"
            />
            <div className="absolute inset-0 flex flex-col justify-center px-[7%] py-[6%]">
              <h2
                id="about-introduction"
                className="mb-1 pr-7 font-serif font-bold leading-tight text-[#132426] text-[clamp(13px,1.35vw,19px)]"
              >
                Introduction
              </h2>
              <p className="font-sans text-[#132426] text-[clamp(9.5px,0.88vw,12.5px)] leading-[1.36]">
                Hi, I&apos;m Nafeesath. I started out teaching myself game development in Godot 4, and
                that&apos;s where I first learned to care about how a player moves through a screen. That
                instinct now carries into UI/UX design in Figma and into frontend code in React, where I
                build the screens I designed. I&apos;m a computer science student, and I&apos;m most
                interested in work where the interface and the engineering have to fit together, with the
                user in mind from the first sketch.
              </p>
            </div>
          </section>

          {/* Bottom note card */}
          <section
            aria-labelledby="about-what-i-bring"
            className="absolute z-10"
            style={{
              top: '51.5%',
              left: '57.6%',
              width: '29.4%',
              height: '28.0%',
            }}
          >
            <img
              src={noteCard}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none h-full w-full select-none object-fill"
            />
            <div className="absolute inset-0 flex flex-col justify-center px-[7%] py-[6%]">
              <h2
                id="about-what-i-bring"
                className="mb-1 pr-7 font-serif font-bold leading-tight text-[#132426] text-[clamp(13px,1.35vw,19px)]"
              >
                What I bring
              </h2>
              <ul className="space-y-1 font-sans text-[#132426] text-[clamp(9px,0.83vw,11.8px)] leading-[1.3]">
                <li>
                  <span className="font-semibold text-[#132426]">Titanium&apos;27 website, frontend team:</span>{' '}
                  Part of the team that built the frontend for my college&apos;s national-level tech fest
                  website.
                </li>
                <li>
                  <span className="font-semibold text-[#132426]">
                    E-waste reuse platform, top 15 of 2,000 teams:
                  </span>{' '}
                  Built the frontend in React and Node.js for a campus marketplace where students list and
                  buy spare electronic components, with project suggestions based on what&apos;s available.
                </li>
                <li>
                  <span className="font-semibold text-[#132426]">DriftCheck, VIT Hackathon:</span>{' '}
                  A React website that tracks a patient&apos;s biomarker readings over time and flags sudden
                  changes or gradual drift, not just values outside the normal range.
                </li>
              </ul>
            </div>
          </section>

          {/* Invisible ribbon hitboxes over painted ribbons */}
          {TABS.map((tab, index) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                aria-label={tab.label}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setActiveTab(tab.id)}
                className="absolute z-20 cursor-pointer bg-transparent transition-colors hover:bg-[#F4EFE6]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6E28C]/80"
                style={{
                  left: '2.2%',
                  width: '15.5%',
                  top: `${20.8 + index * 11.8}%`,
                  height: '10.5%',
                }}
              >
                <span className="sr-only">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </motion.main>
  )
}
