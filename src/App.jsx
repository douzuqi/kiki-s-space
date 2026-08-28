import { useEffect, useRef, useState } from 'react'
import GlowCursor from './GlowCursor.jsx'

const projects = [
  {
    id: '01',
    type: 'ANIMATION PILOT',
    title: '星海日记',
    subtitle: '原创动画短片 · 01:28',
    description: '一个关于离家、星际漂流与重新找到朋友的原创动画序章。',
    className: 'project-video',
    tone: 'coral',
  },
  {
    id: '02',
    type: 'CHARACTER DESIGN',
    title: '橘子汽水社',
    subtitle: '角色设定集 · 2026',
    description: '四位少女、一个放学后的秘密基地，以及永远喝不完的夏天。',
    className: 'project-poster',
    tone: 'sun',
  },
  {
    id: '03',
    type: 'INTERACTIVE MANGA',
    title: '梦境放映室',
    subtitle: '互动漫画 · 2026',
    description: '读者可以改变分镜顺序，让同一个梦走向不同的结尾。',
    className: 'project-archive',
    tone: 'pearl',
  },
]

const experiments = {
  DREAM: {
    label: 'SCENE / 01',
    title: '移动镜头',
    copy: '拖动光球，寻找这个动画镜头里最有情绪的构图。',
    color: '#ff7a3d',
    accent: '#ffd36e',
  },
  TRACE: {
    label: 'LINE / 02',
    title: '追逐线稿',
    copy: '移动指针，让散落的线索像逐帧动画一样跟随你的方向。',
    color: '#ffb347',
    accent: '#ff8f73',
  },
  BLOOM: {
    label: 'MAGIC / 03',
    title: '释放魔法',
    copy: '点击场景，唤醒角色身边的光与色，让幻想开始发生。',
    color: '#f46b3f',
    accent: '#ffe49a',
  },
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeExperiment, setActiveExperiment] = useState('DREAM')
  const [fieldPoint, setFieldPoint] = useState({ x: 54, y: 45 })
  const [time, setTime] = useState('')
  const fieldRef = useRef(null)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))
    }
    updateTime()
    const timer = window.setInterval(updateTime, 30000)
    return () => window.clearInterval(timer)
  }, [])

  const moveField = (event) => {
    const rect = fieldRef.current?.getBoundingClientRect()
    if (!rect) return
    const pointer = 'touches' in event ? event.touches[0] : event
    setFieldPoint({
      x: Math.max(8, Math.min(92, ((pointer.clientX - rect.left) / rect.width) * 100)),
      y: Math.max(10, Math.min(90, ((pointer.clientY - rect.top) / rect.height) * 100)),
    })
  }

  const closeMenu = () => setMenuOpen(false)
  const experiment = experiments[activeExperiment]

  return (
    <>
      <GlowCursor
        color="#ffe59b"
        secondaryColor="#ff6d36"
        trailLength={22}
        trailWidth={5}
        followSpeed={0.18}
        glowIntensity={1.15}
        opacity={0.82}
      />
      <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回顶部">
          <span className="brand-mark">J</span>
          <span>jack</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="打开导航"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="主导航">
          <a href="#about" onClick={closeMenu}>角色介绍</a>
          <a href="#work" onClick={closeMenu}>作品案例</a>
          <a href="#lab" onClick={closeMenu}>互动体验</a>
          <a href="#contact" onClick={closeMenu}>联系方式</a>
        </nav>

        <div className="header-status">
          <span className="status-dot" /> AVAILABLE FOR PROJECTS · {time}
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">ANIME CREATOR · ORIGINAL WORLDS / SINCE 2026</p>
          <h1>
            <span>Draw a world</span>
            <span className="hero-line-indent">worth <i>dreaming</i> in.</span>
          </h1>
          <div className="hero-intro">
            <span className="index">( 00 )</span>
            <p>画角色，也画他们生活的世界。<br />欢迎来到 jack 的动漫宇宙。</p>
          </div>
        </div>

        <div className="hero-media" aria-label="主视觉视频占位区域">
          {/* REPLACE_MEDIA: Replace this .hero-media content with your <video autoPlay muted loop playsInline>. */}
          <div className="aurora aurora-one" />
          <div className="aurora aurora-two" />
          <div className="glass-orbit orbit-one" />
          <div className="glass-orbit orbit-two" />
          <div className="anime-sprite sprite-star hero-character" aria-hidden="true" />
          <span className="spark spark-one">✦</span>
          <span className="spark spark-two">✧</span>
          <div className="hero-grain" />
          <div className="media-label">
            <span>ORIGINAL ANIMATION / PILOT FILM</span>
            <span className="play-icon">▶</span>
            <span>00:42</span>
          </div>
          <span className="replace-note">VIDEO PLACEHOLDER · DROP REEL HERE</span>
        </div>

        <a className="scroll-cue" href="#about">
          <span>SCROLL TO DISCOVER</span>
          <span>↓</span>
        </a>
      </section>

      <section className="about section-shell" id="about">
        <div className="section-marker">
          <span>01</span>
          <span>WHO I AM</span>
        </div>
        <div className="about-heading">
          <p className="mini-label">MY ROLE / 我的角色</p>
          <h2>动漫不只是画面，<br />而是通往另一个<span>世界。</span></h2>
        </div>
        <div className="about-grid">
          <div className="portrait-placeholder" aria-label="设计师肖像占位区域">
            {/* REPLACE_MEDIA: Add portrait image here. */}
            <div className="portrait-silhouette">
              <span className="portrait-head" />
              <span className="portrait-body" />
            </div>
            <div className="anime-sprite sprite-magic about-character" aria-hidden="true" />
            <span className="replace-note dark">PORTRAIT PLACEHOLDER</span>
          </div>
          <div className="about-copy">
            <p className="lead">你好，我是 jack，一个喜欢创造角色、故事和幻想世界的动漫创作者。</p>
            <p>我着迷于分镜之间的呼吸、角色眼神里的潜台词，以及色彩如何让一段普通日常变成值得记住的瞬间。</p>
            <p>我的创作横跨角色设定、漫画分镜、动画短片与互动叙事。从一张随手涂鸦开始，慢慢搭建出拥有天气、声音与秘密的完整世界。</p>
            <div className="capabilities">
              <span>CHARACTER DESIGN</span>
              <span>STORYBOARD</span>
              <span>ANIMATION & FILM</span>
              <span>INTERACTIVE MANGA</span>
            </div>
          </div>
        </div>
      </section>

      <section className="works section-shell" id="work">
        <div className="section-marker light">
          <span>02</span>
          <span>SELECTED WORK</span>
        </div>
        <div className="works-header">
          <h2>Selected <i>stories.</i></h2>
          <p>关于宇宙、夏天与梦境的三个原创动漫企划。</p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className={`project-card ${project.className}`} key={project.id}>
              <div className={`project-visual tone-${project.tone}`}>
                {/* REPLACE_MEDIA: Replace each visual placeholder with project image/video. */}
                {project.id === '01' && (
                  <>
                    <div className="signal-core" />
                    <div className="signal-ring ring-a" />
                    <div className="signal-ring ring-b" />
                    <div className="visual-word">星海<br />日记</div>
                    <span className="project-play">▶</span>
                  </>
                )}
                {project.id === '02' && (
                  <>
                    <div className="poster-sheet sheet-one"><b>橘子</b><small>SODA CLUB / 01</small></div>
                    <div className="poster-sheet sheet-two"><b>夏日</b><small>CHARACTER FILE</small></div>
                    <div className="poster-sun" />
                    <div className="anime-sprite sprite-summer project-character" aria-hidden="true" />
                  </>
                )}
                {project.id === '03' && (
                  <>
                    <div className="archive-window window-one"><span>DREAM PANEL_024</span></div>
                    <div className="archive-window window-two"><span>ENDING B UNLOCKED</span></div>
                    <div className="archive-glow" />
                  </>
                )}
                <span className="replace-note">MEDIA {project.id}</span>
              </div>
              <div className="project-meta">
                <div><span>{project.id}</span><span>{project.type}</span></div>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <div><span>{project.subtitle}</span><span className="project-arrow">↗</span></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="lab section-shell" id="lab">
        <div className="section-marker">
          <span>03</span>
          <span>PLAYGROUND</span>
        </div>
        <div className="lab-heading">
          <p className="mini-label">INTERACTIVE EXPERIENCE / 互动体验</p>
          <h2>Touch the scene.<br /><i>The story responds.</i></h2>
        </div>

        <div className="lab-console">
          <div className="experiment-copy">
            <span className="experiment-label">{experiment.label}</span>
            <h3>{experiment.title}</h3>
            <p>{experiment.copy}</p>
            <div className="experiment-tabs" role="tablist" aria-label="选择互动模式">
              {Object.keys(experiments).map((key) => (
                <button
                  type="button"
                  key={key}
                  role="tab"
                  aria-selected={activeExperiment === key}
                  className={activeExperiment === key ? 'active' : ''}
                  onClick={() => setActiveExperiment(key)}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`interactive-field mode-${activeExperiment.toLowerCase()}`}
            ref={fieldRef}
            onPointerMove={moveField}
            onPointerDown={moveField}
            style={{ '--point-x': `${fieldPoint.x}%`, '--point-y': `${fieldPoint.y}%`, '--field-color': experiment.color, '--field-accent': experiment.accent }}
          >
            <div className="field-grid" />
            <div className="responsive-orb">
              <div className="orb-glass" />
              <div className="orb-core" />
            </div>
            <div className="anime-sprite sprite-archive field-character" aria-hidden="true" />
            <div className="satellite satellite-a" />
            <div className="satellite satellite-b" />
            <div className="coordinate">X {Math.round(fieldPoint.x)} / Y {Math.round(fieldPoint.y)}</div>
            <div className="field-instruction">MOVE / TOUCH TO SHIFT THE FIELD</div>
          </div>
        </div>
      </section>

      <footer className="contact" id="contact">
        <div className="contact-top section-shell">
          <div className="section-marker light">
            <span>04</span>
            <span>GET IN TOUCH</span>
          </div>
          <p className="contact-kicker">想一起创造一个从未存在过的动漫世界？</p>
          <h2>Let’s draw<br /><i>the next world.</i></h2>
          <a className="contact-button" href="mailto:hello@jack.space">
            <span>START A CONVERSATION</span><span>↗</span>
          </a>
        </div>
        <div className="contact-bottom section-shell">
          <a href="mailto:hello@jack.space">hello@jack.space</a>
          <a href="tel:+8613800000000">+86 138 0000 0000</a>
          <div className="social-links"><a href="#top">INSTAGRAM ↗</a><a href="#top">BEHANCE ↗</a></div>
          <div className="footer-meta"><span>CHINA · CN</span><span>© 2026 jack</span></div>
        </div>
        <div className="footer-wordmark">jack</div>
      </footer>
      </main>
    </>
  )
}

export default App
