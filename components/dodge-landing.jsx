"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CirclePlay, Gamepad2, Layers3, Menu, MoveRight, Pause, Play, RotateCcw, Shield, Sparkles, Trophy, WifiOff, Zap } from "lucide-react"

const playUrl = "https://play.google.com/store/apps/details?id=com.Web3Task.Dodge"
const rise = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

const ballSkins = [
  {
    id: "chrome",
    name: "Chrome",
    price: "EQUIPPED",
    gradient: "radial-gradient(circle at 32% 24%, #ffffff 0 10%, #dfe3ec 42%, #8e96a8 78%, #474e5e 100%)",
    glow: "0 0 28px rgba(255,255,255,0.45)",
    pattern: "none",
  },
  {
    id: "toxic",
    name: "Toxic",
    price: "300",
    gradient: "radial-gradient(circle at 32% 24%, #d9ffe0 0 8%, #4ade80 38%, #15803d 78%, #09361a 100%)",
    glow: "0 0 28px rgba(74,222,128,0.55)",
    pattern: "star",
  },
  {
    id: "storm",
    name: "Storm",
    price: "300",
    gradient: "radial-gradient(circle at 32% 24%, #dbeafe 0 8%, #3b82f6 38%, #1d4ed8 76%, #0f172a 100%)",
    glow: "0 0 28px rgba(59,130,246,0.6)",
    pattern: "bolt",
  },
  {
    id: "moon",
    name: "Moon",
    price: "300",
    gradient: "radial-gradient(circle at 32% 24%, #ffffff 0 12%, #e2e8f0 48%, #94a3b8 82%, #475569 100%)",
    glow: "0 0 26px rgba(226,232,240,0.45)",
    pattern: "crack",
  },
  {
    id: "frost",
    name: "Frost",
    price: "300",
    gradient: "radial-gradient(circle at 32% 24%, #ffffff 0 10%, #bae6fd 42%, #60a5fa 78%, #1e3a8a 100%)",
    glow: "0 0 28px rgba(186,230,253,0.55)",
    pattern: "rings",
  },
  {
    id: "inferno",
    name: "Inferno",
    price: "300",
    gradient: "radial-gradient(circle at 32% 24%, #fef08a 0 10%, #fb923c 42%, #ea580c 78%, #7c2d12 100%)",
    glow: "0 0 32px rgba(251,146,60,0.65)",
    pattern: "rings",
  },
]

const trackThemes = [
  { id: "neon-towers", name: "Neon Towers", price: "EQUIPPED", style: "lines" },
  { id: "chevron", name: "Chevron", price: "300", style: "chevron" },
  { id: "crystal", name: "Crystal", price: "300", style: "diagonal" },
  { id: "circuit", name: "Circuit", price: "300", style: "grid" },
  { id: "glass", name: "Glass", price: "300", style: "lines" },
  { id: "pillars", name: "Pillars", price: "300", style: "chevron" },
]

const gameplayStories = [
  {
    number: "01",
    label: "FIND YOUR LINE",
    title: ["READ THE", "ROAD."],
    body: "One ball, one winding sky-track. Watch the glowing rails and line up your next move before the curve drops away.",
    image: "/figma/shot-1.png",
    alt: "Inferno ball rolling along a winding indigo sky-track with directional chevron hazards",
    tag: "CURVE TRACK",
  },
  {
    number: "02",
    label: "DODGE THE DROP",
    title: ["MOVE WITH", "THE CURVE."],
    body: "Slide cleanly between lanes to slip past directional gates and crimson spikes. One tap separates a close call from a crash.",
    image: "/figma/shot-2.png",
    alt: "Ball weaving past pink chevron gates on the DODGE track",
    tag: "LANE SWITCH",
  },
  {
    number: "03",
    label: "POWER UP",
    title: ["SHIELD &", "2X BOOST."],
    body: "Grab 2x score multipliers and shield power-ups mid-run while collecting golden stars to unlock new balls and tracks.",
    image: "/figma/shot-4.png",
    alt: "Sunset-to-magenta sky track with 2x multiplier orb, golden star pickups, and red triangle spikes",
    tag: "POWER-UPS",
  },
  {
    number: "04",
    label: "CHASE THE RECORD",
    title: ["BEAT YOUR", "BEST RUN."],
    body: "Track your live score against your personal best in a crisp cosmic HUD built for instant one-more-run flow.",
    image: "/figma/gameplay-ui.png",
    alt: "DODGE live gameplay HUD showing score 14, Best 28, Shield and 2x buttons",
    tag: "ARCADE HUD",
  },
]

const features = [
  {
    number: "01",
    icon: Zap,
    title: "REFLEXES,\nON THE EDGE.",
    body: "One tap changes everything. Switch lanes, read the road, and dodge before the spike hits.",
  },
  {
    number: "02",
    icon: Shield,
    title: "SHIELD & 2X\nPOWER-UPS.",
    body: "Activate Shield protection or double your star pickups with 2x boosts right when the track heats up.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "6 BALLS &\n6 TRACKS.",
    body: "Unlock Chrome, Toxic, Storm, Moon, Frost, and Inferno balls alongside custom track styles in the Shop.",
  },
  {
    number: "04",
    icon: Trophy,
    title: "DAILY REWARDS\n& RECORDS.",
    body: "Claim daily star bonuses, climb the rankings, and beat your Best score offline or on the go.",
  },
]

const uiScreens = [
  { src: "/figma/home-ui.png", label: "HOME", tag: "01" },
  { src: "/figma/gameplay-ui.png", label: "GAMEPLAY", tag: "02" },
  { src: "/figma/shop-balls-ui.png", label: "SHOP", tag: "03" },
  { src: "/figma/gameover-ui.png", label: "CONTINUE", tag: "04" },
]

function Mark() {
  return (
    <a href="#top" className="brand" aria-label="Dodge home">
      <span className="brand-mark">D</span>
      <span>DODGE<span className="brand-dot">.</span></span>
    </a>
  )
}

function PlayButton({ children = "PLAY ON GOOGLE PLAY" }) {
  return (
    <a className="play-button" href={playUrl} target="_blank" rel="noreferrer">
      <span className="play-icon"><ArrowUpRight size={17} /></span>
      <span>{children}</span>
    </a>
  )
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Mark />
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#gameplay">THE GAME</a>
          <a href="#features">FEATURES</a>
          <a href="#skins">SHOP</a>
          <a href="#screens">SCREENS</a>
        </nav>
        <a href={playUrl} target="_blank" rel="noreferrer" className="header-cta">
          GET THE GAME <ArrowUpRight size={14} />
        </a>
        <a className="mobile-menu" href="#gameplay" aria-label="Jump to gameplay">
          <Menu />
        </a>
      </div>
    </header>
  )
}

function BallPattern({ pattern }) {
  if (pattern === "none") return null
  if (pattern === "star") {
    return (
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-75">
        <path d="M50 18 L50 82 M22 34 L78 66 M78 34 L22 66" stroke="#dcfce7" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  }
  if (pattern === "bolt") {
    return (
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-80">
        <path d="M48 16 L36 48 L58 52 L44 84" fill="none" stroke="#eff6ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (pattern === "crack") {
    return (
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-55">
        <path d="M52 10 L44 38 L56 58 L46 90" fill="none" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-75">
      <circle cx="50" cy="50" r="18" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="70 30" />
      <circle cx="50" cy="50" r="32" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeDasharray="110 45" />
    </svg>
  )
}

function TrackThumb({ style }) {
  return (
    <div className="flex gap-2 items-center justify-center h-14">
      {[0, 1].map((col) => (
        <div key={col} className="w-5 h-12 rounded bg-gradient-to-b from-sky-400/80 to-indigo-900/90 border border-sky-200/40 relative overflow-hidden">
          {style === "lines" && (
            <div className="absolute inset-1 flex justify-between px-0.5">
              <span className="w-px h-full bg-white/60" />
              <span className="w-px h-full bg-white/60" />
              <span className="w-px h-full bg-white/60" />
            </div>
          )}
          {style === "chevron" && (
            <div className="absolute inset-0 flex flex-col items-center justify-around py-1 text-[8px] leading-none text-white/80 font-bold">
              <span>⌄</span>
              <span>⌄</span>
              <span>⌄</span>
            </div>
          )}
          {style === "diagonal" && (
            <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "repeating-linear-gradient(125deg, transparent, transparent 5px, #fff 5px, #fff 6px)" }} />
          )}
          {style === "grid" && (
            <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "6px 8px" }} />
          )}
        </div>
      ))}
    </div>
  )
}

function TrackScene() {
  const [lane, setLane] = useState(1)
  const [score, setScore] = useState(14)
  const [coins, setCoins] = useState(5)
  const [paused, setPaused] = useState(false)
  const [shieldActive, setShieldActive] = useState(false)
  const [multiplierActive, setMultiplierActive] = useState(false)

  const moveBall = useCallback((direction) => {
    if (paused) return
    const next = Math.max(0, Math.min(2, lane + direction))
    if (next !== lane) {
      setLane(next)
      const step = multiplierActive ? 2 : 1
      setScore((value) => value + step)
      setCoins((value) => value + step)
    }
  }, [lane, paused, multiplierActive])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") moveBall(-1)
      if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") moveBall(1)
      if (event.key === " " && event.target.tagName !== "BUTTON") {
        event.preventDefault()
        setPaused((value) => !value)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [moveBall])

  return (
    <div className={`track-scene ${paused ? "is-paused" : ""}`} aria-label="Interactive Dodge gameplay preview">
      <div className="hud-top">
        <div className="hud-pill">
          <span className="hud-pill-star">✦</span>
          <span>{coins}</span>
        </div>
        <div className="hud-score">
          <strong>{score}</strong>
          <span>Best 28</span>
        </div>
        <button
          type="button"
          className="hud-pause"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? "Resume preview" : "Pause preview"}
          aria-pressed={paused}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>

      <div className="track-outer">
        <div className="track-inner">
          <div className="lane-line lane-one" />
          <div className="lane-line lane-two" />
          <div className="track-glow" />
          <motion.div
            className={`game-ball ${shieldActive ? "has-shield" : ""}`}
            style={{ left: `${[35, 50, 65][lane]}%` }}
            animate={paused ? { y: 0 } : { y: [0, -10, 0] }}
            transition={{ duration: 2.2, repeat: paused ? 0 : Infinity, ease: "easeInOut" }}
          >
            <span />
          </motion.div>
          <div className="coin coin-a">✦</div>
          <div className="coin coin-b">✦</div>
          <div className="obstacle obstacle-a" />
          <div className="obstacle obstacle-b" />
        </div>
      </div>

      <div className="powerup-row">
        <button
          type="button"
          className={`powerup-btn ${shieldActive ? "active" : ""}`}
          onClick={() => setShieldActive((v) => !v)}
          aria-label="Toggle Shield power-up"
          aria-pressed={shieldActive}
        >
          <Shield size={18} />
        </button>
        <button
          type="button"
          className={`powerup-btn ${multiplierActive ? "active" : ""}`}
          onClick={() => setMultiplierActive((v) => !v)}
          aria-label="Toggle 2x multiplier power-up"
          aria-pressed={multiplierActive}
        >
          2x
        </button>
      </div>

      <div className="scene-controls">
        <button type="button" onClick={() => moveBall(-1)} aria-label="Move ball left" disabled={paused}>
          <ArrowLeft size={16} />
        </button>
        <span>{paused ? "PAUSED" : "TAP OR A / D"}</span>
        <button type="button" onClick={() => moveBall(1)} aria-label="Move ball right" disabled={paused}>
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="scene-caption">
        <span>{multiplierActive ? "2X SCORE ACTIVE" : "INTERACTIVE HUD"}</span>
        <span>{shieldActive ? "SHIELD ON" : "LIVE DEMO"}</span>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <motion.div {...rise} className="eyebrow">
            <span className="eyebrow-line" /> AN ENDLESS ARCADE RUN
          </motion.div>
          <motion.h1 {...rise} transition={{ ...rise.transition, delay: 0.08 }}>
            READY.<br />
            <span>SET.</span> <em>DODGE!</em>
          </motion.h1>
          <motion.div {...rise} transition={{ ...rise.transition, delay: 0.16 }} className="hero-bottom">
            <p>
              One ball. No brakes. Just you against a winding cosmic track. Dodge crimson hazards,
              trigger Shield &amp; 2x boosts, and chase your next personal best.
            </p>
            <div className="hero-actions">
              <PlayButton />
              <a href="#gameplay" className="secondary-pill">
                EXPLORE GAMEPLAY <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="hero-pills">
              <span className="hero-stat-chip"><b>06</b> BALL SKINS</span>
              <span className="hero-stat-chip"><b>06</b> TRACK THEMES</span>
              <span className="hero-stat-chip"><b>2X</b> POWER-UPS</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.18 }}
        >
          <TrackScene />
        </motion.div>
      </div>
    </section>
  )
}

function ScrollPath() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] })
  const ballPosition = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <section className="scroll-path-section" ref={sectionRef} aria-label="Follow the ball along the winding track as you scroll">
      <div className="scroll-path-sticky">
        <div className="scroll-path-art" aria-hidden="true">
          <svg className="scroll-path-svg" viewBox="0 0 1600 900" preserveAspectRatio="none">
            <defs>
              <linearGradient id="road-surface" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#211461" />
                <stop offset="55%" stopColor="#453396" />
                <stop offset="100%" stopColor="#165e85" />
              </linearGradient>
              <radialGradient id="ball-metal" cx="32%" cy="25%">
                <stop offset="0%" stopColor="#fff" />
                <stop offset="40%" stopColor="#e8f4ff" />
                <stop offset="75%" stopColor="#8596b7" />
                <stop offset="100%" stopColor="#29334c" />
              </radialGradient>
              <filter id="path-glow">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="ball-shadow">
                <feGaussianBlur stdDeviation="14" />
              </filter>
            </defs>
            <path className="scroll-road-shadow" d="M 55 870 C 440 450 850 1100 1570 10" />
            <path className="scroll-road-rail" d="M 55 870 C 440 450 850 1100 1570 10" />
            <path className="scroll-road" d="M 55 870 C 440 450 850 1100 1570 10" />
            <path className="scroll-road-trusses" d="M 55 870 C 440 450 850 1100 1570 10" />
            <g className="scroll-hazards">
              <path d="m240 690 155-83-22 178z" />
              <path d="m700 630 145-28-65 145z" />
              <path d="m1270 330 145-60-50 155z" />
            </g>
            <g className="scroll-pickups">
              <path d="m535 700 11 21 23 3-17 15 4 23-21-11-21 11 4-23-17-15 23-3z" />
              <path d="m990 515 9 18 20 3-15 14 4 20-18-10-18 10 4-20-15-14 20-3z" />
              <path d="m1380 300 7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" />
            </g>
            <g className="scroll-stars">
              <path d="m180 445 7 13 13 7-13 7-7 13-7-13-13-7 13-7z" />
              <path d="m690 365 6 11 11 6-11 6-6 11-6-11-11-6 11-6z" />
              <path d="m1100 510 5 9 9 5-9 5-5 9-5-9-9-5 9-5z" />
              <path d="m1120 205 5 9 9 5-9 5-5 9-5-9-9-5 9-5z" />
            </g>
            <ellipse className="scroll-path-endpoint-shadow" cx="55" cy="870" rx="26" ry="9" />
            <circle className="scroll-path-endpoint" cx="55" cy="870" r="8" />
            <circle className="scroll-path-endpoint end" cx="1570" cy="10" r="8" />
            <motion.g className="scroll-path-ball" style={{ offsetPath: 'path("M 55 870 C 440 450 850 1100 1570 10")', offsetDistance: ballPosition }}>
              <ellipse className="scroll-path-ball-shadow" cx="0" cy="31" rx="35" ry="12" />
              <circle cx="0" cy="0" r="31" fill="url(#ball-metal)" />
              <ellipse cx="-10" cy="-13" rx="8" ry="4" fill="#fff" opacity=".75" />
            </motion.g>
          </svg>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  return (
    <div className="ticker" aria-label="Game highlights">
      <div className="ticker-track">
        {Array.from({ length: 2 }).map((_, i) => (
          <div className="ticker-set" key={i}>
            <span>NO FINISH LINE</span>
            <Zap size={14} />
            <span>SHIELD &amp; 2X BOOSTS</span>
            <Zap size={14} />
            <span>6 BALLS &amp; 6 TRACKS</span>
            <Zap size={14} />
            <span>JUST ONE MORE RUN</span>
            <Zap size={14} />
          </div>
        ))}
      </div>
    </div>
  )
}

function Gameplay() {
  const storyRef = useRef(null)
  const [activeStory, setActiveStory] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const updateActiveStory = () => {
      if (!storyRef.current) return
      const scrollRange = storyRef.current.offsetHeight - window.innerHeight
      const progress = scrollRange > 0 ? Math.max(0, Math.min(0.999, -storyRef.current.getBoundingClientRect().top / scrollRange)) : 0
      const nextStory = Math.min(gameplayStories.length - 1, Math.floor(progress * gameplayStories.length))
      setActiveStory((current) => (current === nextStory ? current : nextStory))
    }

    updateActiveStory()
    window.addEventListener("scroll", updateActiveStory, { passive: true })
    window.addEventListener("resize", updateActiveStory)
    return () => {
      window.removeEventListener("scroll", updateActiveStory)
      window.removeEventListener("resize", updateActiveStory)
    }
  }, [])

  const scrollToStory = (index) => {
    const section = storyRef.current
    if (!section) return
    const scrollRange = section.offsetHeight - window.innerHeight
    const progress = (index + 0.5) / gameplayStories.length
    window.scrollTo({
      top: window.scrollY + section.getBoundingClientRect().top + scrollRange * progress,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    })
  }

  const story = gameplayStories[activeStory]

  return (
    <section className="gameplay-scroll" id="gameplay" ref={storyRef}>
      <div className="gameplay-sticky">
        <div className="gameplay-story-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> IN-GAME FOOTAGE</div>
            <h2>THE ROAD <span>DOESN&apos;T WAIT.</span></h2>
          </div>
          <span className="story-count">{story.number}<i> / 04</i></span>
        </div>

        <div className="gameplay-story-layout">
          <div className="story-media">
            <AnimatePresence mode="wait">
              <motion.img
                key={story.number}
                className="gameplay-story-image"
                src={story.image}
                alt={story.alt}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <div className="story-media-hud">
              <span>SHOT / {story.number}</span>
              <span className="story-live-dot">LIVE RUN</span>
            </div>
            <div className="story-image-caption">
              DODGE <span>{story.tag}</span>
            </div>
          </div>

          <div className="gameplay-story-copy">
            <AnimatePresence mode="wait">
              <motion.div
                key={story.number}
                className="story-copy-panel"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="story-label"><span>{story.number}</span> {story.label}</div>
                <h3>{story.title[0]}<br /><em>{story.title[1]}</em></h3>
                <p>{story.body}</p>
                <a href={playUrl} target="_blank" rel="noreferrer" className="text-link">
                  GET IN THE GAME <MoveRight size={16} />
                </a>
              </motion.div>
            </AnimatePresence>

            <nav className="story-nav" aria-label="Gameplay chapters">
              {gameplayStories.map((item, index) => (
                <button
                  key={item.number}
                  type="button"
                  className={`story-nav-item ${index === activeStory ? "active" : ""}`}
                  aria-current={index === activeStory ? "step" : undefined}
                  onClick={() => scrollToStory(index)}
                >
                  <span className="story-nav-number">{item.number}</span>
                  <span className="story-nav-label">{item.label}</span>
                  <span className="story-nav-track"><i /></span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="features-section" id="features">
      <div className="section-wrap">
        <motion.div {...rise} className="features-intro">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> BUILT TO KEEP YOU MOVING</div>
            <h2>SMALL GAME.<br /><span>BIG ENERGY.</span></h2>
          </div>
          <p>Easy to pick up. Unreasonably hard to put down. Built for quick reflexes and endless runs.</p>
        </motion.div>

        <div className="feature-grid">
          {features.map(({ number, icon: Icon, title, body }, index) => (
            <motion.article
              {...rise}
              transition={{ ...rise.transition, delay: index * 0.06 }}
              className="feature-card"
              key={number}
            >
              <div className="feature-top">
                <span>{number} / 04</span>
                <Icon size={20} />
              </div>
              <h3>{title.split("\n").map((line, i) => <span key={i}>{line}<br /></span>)}</h3>
              <p>{body}</p>
              <span className="feature-arrow"><ArrowUpRight size={17} /></span>
            </motion.article>
          ))}
        </div>

        <div className="offline-note">
          <WifiOff size={15} />
          <span>NO SIGNAL? NO PROBLEM.</span>
          <span>THE RUN IS YOURS — ONLINE OR OFF.</span>
        </div>
      </div>
    </section>
  )
}

function SecondChance() {
  return (
    <section className="second-chance">
      <div className="second-grid" />
      <div className="second-content">
        <motion.div {...rise} className="eyebrow">
          <span className="eyebrow-line" /> CRASHED? NOT OUT YET
        </motion.div>
        <motion.h2 {...rise}>
          ONE MORE<br /><em>CHANCE.</em>
        </motion.h2>
        <motion.p {...rise}>
          Hit a spike? Watch a quick continue to jump right back onto the track with brief invincibility and keep your streak alive.
        </motion.p>
        <motion.div {...rise} className="countdown">
          <span>3</span><i>:</i><span>2</span><i>:</i><span>1</span><b>GO!</b>
        </motion.div>
        <motion.div {...rise} className="invincible-tag">
          <RotateCcw size={15} /> INVINCIBILITY: ACTIVATED
        </motion.div>
      </div>
    </section>
  )
}

function Customization() {
  const [tab, setTab] = useState("balls")
  const [selectedBall, setSelectedBall] = useState(ballSkins[0])
  const [selectedTrack, setSelectedTrack] = useState(trackThemes[0])

  return (
    <section className="customization section-wrap" id="skins">
      <motion.div {...rise} className="custom-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> THE DODGE SHOP</div>
        <h2>ROLL<br />WITH <em>STYLE.</em></h2>
        <p>
          Collect golden stars on every run and spend them in the Shop. Equip 6 distinct ball skins
          and 6 custom track themes to make every run yours.
        </p>
        <a href={playUrl} target="_blank" rel="noreferrer" className="text-link">
          UNLOCK IN GAME <MoveRight size={16} />
        </a>
      </motion.div>

      <motion.div {...rise} className="shop-panel">
        <div className="shop-tabs" role="tablist" aria-label="Shop categories">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "balls"}
            className={`shop-tab ${tab === "balls" ? "active" : ""}`}
            onClick={() => setTab("balls")}
          >
            Balls
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "tracks"}
            className={`shop-tab ${tab === "tracks" ? "active" : ""}`}
            onClick={() => setTab("tracks")}
          >
            Tracks
          </button>
        </div>

        <div className="skin-stage">
          <div className="skin-ring" />
          <div className="skin-ring ring-b" />
          {tab === "balls" ? (
            <div
              className="skin-ball"
              style={{ background: selectedBall.gradient, boxShadow: selectedBall.glow }}
            >
              <BallPattern pattern={selectedBall.pattern} />
              <span />
            </div>
          ) : (
            <div className="scale-150">
              <TrackThumb style={selectedTrack.style} />
            </div>
          )}
          <span className="stage-caption">
            {tab === "balls" ? "BALL PREVIEW // 06" : "TRACK PREVIEW // 06"}
          </span>
          <span className="stage-name">
            {tab === "balls" ? selectedBall.name.toUpperCase() : selectedTrack.name.toUpperCase()}
          </span>
        </div>

        {tab === "balls" ? (
          <div className="shop-grid">
            {ballSkins.map((ball) => {
              const isSelected = selectedBall.id === ball.id
              return (
                <button
                  type="button"
                  key={ball.id}
                  onClick={() => setSelectedBall(ball)}
                  className={`shop-card ${isSelected ? "selected" : ""}`}
                  aria-pressed={isSelected}
                >
                  <div
                    className="relative w-12 h-12 rounded-full overflow-hidden"
                    style={{ background: ball.gradient, boxShadow: ball.glow }}
                  >
                    <BallPattern pattern={ball.pattern} />
                  </div>
                  <span className="shop-card-name">{ball.name}</span>
                  <span className="shop-card-badge">
                    {isSelected ? <><Check size={10} /> EQUIPPED</> : <>✦ {ball.price}</>}
                  </span>
                </button>
              )
            })}
          </div>
        ) : (
          <div className="shop-grid">
            {trackThemes.map((track) => {
              const isSelected = selectedTrack.id === track.id
              return (
                <button
                  type="button"
                  key={track.id}
                  onClick={() => setSelectedTrack(track)}
                  className={`shop-card ${isSelected ? "selected" : ""}`}
                  aria-pressed={isSelected}
                >
                  <TrackThumb style={track.style} />
                  <span className="shop-card-name">{track.name}</span>
                  <span className="shop-card-badge">
                    {isSelected ? <><Check size={10} /> EQUIPPED</> : <>✦ {track.price}</>}
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </motion.div>
    </section>
  )
}

function ScreensShowcase() {
  return (
    <section className="screens-showcase section-wrap" id="screens">
      <motion.div {...rise} className="features-intro">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> DIRECT FROM FIGMA</div>
          <h2>INSIDE THE <span>ARCADE.</span></h2>
        </div>
        <p>Every screen crafted for speed—from the cosmic Home launchpad to the Shop and instant Continue flow.</p>
      </motion.div>

      <div className="screens-grid">
        {uiScreens.map((screen, index) => (
          <motion.div
            {...rise}
            transition={{ ...rise.transition, delay: index * 0.06 }}
            className="screen-card"
            key={screen.label}
          >
            <img src={screen.src} alt={`DODGE ${screen.label} screen`} loading="lazy" />
            <div className="screen-card-label">
              <span>{screen.label}</span>
              <span className="text-cyan-400">{screen.tag}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Challenge() {
  return (
    <section className="challenge">
      <motion.div {...rise} className="challenge-inner">
        <span className="challenge-kicker">
          <span className="eyebrow-line" /> YOUR BEST ISN&apos;T YOUR LIMIT
        </span>
        <h2>HOW FAR<br />CAN <em>YOU</em> GO?</h2>
        <div className="challenge-foot">
          <p>
            There&apos;s always one more lane.<br />
            One more star. One more run.
          </p>
          <a href={playUrl} target="_blank" rel="noreferrer" className="challenge-button">
            <Gamepad2 size={18} /> TAKE THE CHALLENGE <ArrowUpRight size={17} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Mark />
          <p>Made for the ones who<br />always go one more.</p>
        </div>
        <div className="footer-links">
          <div>
            <span className="footer-title">THE GAME</span>
            <a href="#gameplay">Gameplay</a>
            <a href="#features">Features</a>
            <a href="#skins">Shop</a>
            <a href="#screens">Screens</a>
          </div>
          <div>
            <span className="footer-title">LINKS</span>
            <a href={playUrl} target="_blank" rel="noreferrer">Google Play <ArrowUpRight size={13} /></a>
            <a href="#top">Back to top <ArrowUpRight size={13} /></a>
          </div>
        </div>
        <div className="footer-cta">
          <span>READY WHEN YOU ARE.</span>
          <PlayButton>DOWNLOAD DODGE</PlayButton>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 DODGE. KEEP MOVING.</span>
        <span>BUILT WITH FIGMA ASSETS</span>
      </div>
    </footer>
  )
}

export default function DodgeLanding() {
  return (
    <main className="dodge-page">
      <Header />
      <Hero />
      <ScrollPath />
      <Marquee />
      <Gameplay />
      <Features />
      <SecondChance />
      <Customization />
      <ScreensShowcase />
      <Challenge />
      <Footer />
    </main>
  )
}
