import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
  Bot,
  Building2,
  GalleryHorizontalEnd,
  Mail,
  MapPin,
  Package,
  Palette,
  Phone,
  Sparkles,
} from 'lucide-react';
import './styles.css';

const contacts = {
  phone: '15900810694',
  email: 'odelecai@126.com',
};

const assetPath = (path) => `${import.meta.env.BASE_URL}${path}`;
const caseImages = (folder, count) =>
  Array.from({ length: count }, (_, index) => `assets/cases/v2/${folder}/${String(index + 1).padStart(2, '0')}.jpg`);
const imagePath = (path) => assetPath(path);
const thumbPath = (path) => path.replace('assets/cases/v2/', 'assets/cases/v2-thumbs/');

const chapters = [
  {
    id: 'campaign',
    number: '01',
    icon: GalleryHorizontalEnd,
    titleEn: 'Integrated Visual Campaigns',
    titleCn: '视觉（品牌）活动全案',
    navEn: 'Campaign',
    navCn: '视觉（品牌）活动全案',
    noteEn: 'Brand events, launch visuals, expo systems, campaign touchpoints.',
    noteCn: '品牌活动、展会主视觉、营销传播与全渠道延展。',
    images: caseImages('campaign', 23),
    layout: 'campaign',
  },
  {
    id: 'theme',
    number: '02',
    icon: Building2,
    titleEn: 'Theme Park Visual Design',
    titleCn: '主题乐园快闪视觉',
    navEn: 'Theme Park',
    navCn: '主题乐园/快闪视觉',
    noteEn: 'Spatial identity, IP scenes, retail environments, on-site graphics.',
    noteCn: '空间视觉、IP场景、门店形象与落地物料。',
    images: caseImages('theme', 9),
    layout: 'stage',
  },
  {
    id: 'identity',
    number: '03',
    icon: Palette,
    titleEn: 'Brand Identity Systems',
    titleCn: '品牌标志设计',
    navEn: 'Brand',
    navCn: '品牌标志',
    noteEn: 'Logo systems, brand extension, type, color and identity assets.',
    noteCn: 'LOGO、品牌延展、字体色彩与识别系统。',
    images: caseImages('identity', 9),
    layout: 'identity',
  },
  {
    id: 'ip',
    number: '04',
    icon: Bot,
    titleEn: 'IP Products / Scenography / AIGC',
    titleCn: 'IP产品设计 / 美陈 / 策划 / AIGC',
    navEn: 'IP/Product/Display/AIGC',
    navCn: 'IP产品/美陈/策划/AIGC',
    noteEn: 'IP merchandise, display concepts, seasonal gifting, AI-assisted ideation.',
    noteCn: 'IP衍生、主题美陈、礼盒策划与AI辅助创意。',
    images: caseImages('ip', 17),
    layout: 'product',
  },
  {
    id: 'graphic',
    number: '05',
    icon: Package,
    titleEn: 'Packaging / Illustration / Marketing / Guide Map',
    titleCn: '包装 / 插画 / 营销 / 导览图',
    navEn: 'Packaging',
    navCn: '包装/营销图/表情',
    noteEn: 'Packaging visuals, illustration systems, marketing pages and visitor maps.',
    noteCn: '包装视觉、插画系统、营销图与导览地图。',
    images: caseImages('graphic', 12),
    layout: 'editorial',
  },
];

function HeroVideo() {
  return (
    <video className="hero-video" autoPlay muted playsInline loop preload="metadata" aria-hidden="true">
      <source src={assetPath('assets/bg.mp4')} type="video/mp4" />
    </video>
  );
}

function animateNode(node, frames, options = {}) {
  if (!node) return null;
  return node.animate(frames, {
    duration: 1180,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    fill: 'both',
    ...options,
  });
}

function Reveal({ children, className = '' }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function usePortfolioMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      document.body.classList.add('motion-reduced');
      return undefined;
    }

    document.body.classList.add('motion-enhanced');
    const animations = [];
    const timeouts = [];
    const observers = [];
    let raf = 0;

    const play = (node, frames, options) => {
      const animation = animateNode(node, frames, options);
      if (animation) animations.push(animation);
      return animation;
    };

    const delay = (callback, ms) => {
      const id = window.setTimeout(callback, ms);
      timeouts.push(id);
    };

    play(document.querySelector('.opening-wipe'), [
      { clipPath: 'inset(0 0 0 0)', transform: 'translate3d(0, 0, 0)' },
      { clipPath: 'inset(0 0 0 100%)', transform: 'translate3d(8vw, 0, 0)' },
    ], { duration: 1450, delay: 180 });

    play(document.querySelector('.site-nav'), [
      { opacity: 0, transform: 'translate3d(-50%, -120px, 0) scaleX(0.84)' },
      { opacity: 1, transform: 'translate3d(-50%, 0, 0) scaleX(1)' },
    ], { duration: 1200, delay: 760 });

    play(document.querySelector('.hero-video'), [
      { opacity: 0.35, transform: 'scale(1.14)' },
      { opacity: 1, transform: 'scale(1)' },
    ], { duration: 2200, delay: 140 });

    document.querySelectorAll('.hero-title .title-line').forEach((line, index) => {
      play(line, [
        {
          opacity: 0,
          clipPath: 'inset(0 100% 0 0)',
          transform: `translate3d(${index ? -90 : 120}px, 70px, 0) scaleX(0.72)`,
          letterSpacing: '-0.12em',
        },
        {
          opacity: 1,
          clipPath: 'inset(0 0% 0 0)',
          transform: 'translate3d(0, 0, 0) scaleX(1)',
          letterSpacing: '-0.055em',
        },
      ], { duration: 1650, delay: 560 + index * 180 });
    });

    [
      ...document.querySelectorAll('.hero-kicker span'),
      document.querySelector('.hero-bottom p'),
      document.querySelector('.primary-cta'),
    ].filter(Boolean).forEach((node, index) => {
      play(node, [
        { opacity: 0, transform: 'translate3d(0, 52px, 0)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
      ], { duration: 1150, delay: 980 + index * 95 });
    });

    document.querySelectorAll('.home-directory a').forEach((node, index) => {
      play(node, [
        { opacity: 0, clipPath: 'inset(100% 0 0 0)', transform: 'translate3d(0, 76px, 0) scaleY(0.82)' },
        { opacity: 1, clipPath: 'inset(0% 0 0 0)', transform: 'translate3d(0, 0, 0) scaleY(1)' },
      ], { duration: 1250, delay: 1320 + index * 110 });
    });

    const revealSection = (section) => {
      if (section.dataset.motionPlayed) return;
      section.dataset.motionPlayed = 'true';

      const h2 = section.querySelector('.chapter-head h2, .contact h2');
      const number = section.querySelector('.chapter-number');
      const eyebrow = section.querySelector('.eyebrow');
      const copy = section.querySelector('.chapter-head > p, .contact .reveal small');
      const cover = section.querySelector('.showcase-cover .project-image');
      const panel = section.querySelector('.showcase-panel');
      const previews = section.querySelectorAll('.showcase-previews .preview, .showcase-previews .preview-more');
      const contactItems = section.querySelectorAll('.contact-actions > *');

      play(number, [
        { opacity: 0, transform: 'translate3d(-80px, 110px, 0) scale(1.22)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
      ], { duration: 1350 });

      play(eyebrow, [
        { opacity: 0, transform: 'translate3d(0, 34px, 0)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
      ], { duration: 900, delay: 120 });

      play(h2, [
        {
          opacity: 0,
          clipPath: 'inset(0 0 100% 0)',
          transform: 'translate3d(0, 145px, 0) scaleX(0.76)',
          letterSpacing: '-0.09em',
        },
        {
          opacity: 1,
          clipPath: 'inset(0 0 0% 0)',
          transform: 'translate3d(0, 0, 0) scaleX(1)',
          letterSpacing: '-0.052em',
        },
      ], { duration: 1450, delay: 80 });

      play(copy, [
        { opacity: 0, transform: 'translate3d(0, 42px, 0)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
      ], { duration: 980, delay: 420 });

      play(cover, [
        { opacity: 0, clipPath: 'inset(0 0 100% 0)', transform: 'translate3d(0, 96px, 0) scale(0.96)' },
        { opacity: 1, clipPath: 'inset(0 0 0% 0)', transform: 'translate3d(0, 0, 0) scale(1)' },
      ], { duration: 1300, delay: 420 });

      [panel, ...previews, ...contactItems].filter(Boolean).forEach((node, index) => {
        play(node, [
          { opacity: 0, transform: 'translate3d(0, 78px, 0) scale(0.96)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        ], { duration: 1050, delay: 620 + index * 95 });
      });
    };

    document.querySelectorAll('.chapter, .contact').forEach((section) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            revealSection(section);
            observer.unobserve(section);
          }
        },
        { threshold: 0.18, rootMargin: '0px 0px -12% 0px' }
      );
      observer.observe(section);
      observers.push(observer);
    });

    const updateParallax = () => {
      raf = 0;
      const viewportHeight = window.innerHeight || 1;
      document.querySelectorAll('.showcase-cover .project-image img').forEach((img) => {
        const rect = img.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > viewportHeight) return;
        const progress = (rect.top + rect.height * 0.5 - viewportHeight * 0.5) / viewportHeight;
        const offset = Math.max(-26, Math.min(26, progress * -42));
        img.style.transform = `translate3d(0, ${offset}px, 0) scale(1.035)`;
      });
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateParallax);
    };

    delay(updateParallax, 1200);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      animations.forEach((animation) => animation.cancel());
      timeouts.forEach((id) => window.clearTimeout(id));
      observers.forEach((observer) => observer.disconnect());
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
      document.body.classList.remove('motion-enhanced');
    };
  }, []);
}

function ProjectImage({ number, title, onClick, className = '', priority = false, thumb = false }) {
  return (
    <button className={`project-image ${className}`} type="button" onClick={onClick}>
      <img
        src={imagePath(thumb ? thumbPath(number) : number)}
        alt={`${title} slide ${number}`}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </button>
  );
}

function Chapter({ chapter, onOpenLightbox, onOpenGallery }) {
  const Icon = chapter.icon;
  const mode = ['stage', 'product'].includes(chapter.layout) ? 'float' : 'bento';
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentNumber = chapter.images[currentIndex];

  const moveImage = (direction) => {
    setCurrentIndex((value) => (value + direction + chapter.images.length) % chapter.images.length);
  };

  return (
    <section className={`chapter chapter-${chapter.layout}`} id={chapter.id}>
      <div className="page-shell">
        <Reveal className="chapter-head">
          <span className="chapter-number">{chapter.number}</span>
          <div>
            <p className="eyebrow">
              <Icon size={16} />
              {chapter.titleCn}
            </p>
            <h2>{chapter.titleEn}</h2>
            <small>{chapter.noteCn}</small>
          </div>
          <p>{chapter.noteEn}</p>
        </Reveal>

        <div className={`chapter-showcase showcase-${chapter.layout} mode-${mode}`}>
          <Reveal className="showcase-cover">
            <ProjectImage
              key={currentNumber}
              number={currentNumber}
              title={chapter.titleEn}
              priority={chapter.id === 'campaign' && currentIndex === 0}
              onClick={() => onOpenLightbox(chapter, currentIndex)}
            />
            <button
              type="button"
              className="showcase-arrow showcase-prev"
              onClick={() => moveImage(-1)}
              aria-label="Previous work"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              className="showcase-arrow showcase-next"
              onClick={() => moveImage(1)}
              aria-label="Next work"
            >
              <ChevronRight size={24} />
            </button>
          </Reveal>

          <button type="button" className="floating-gallery-trigger" onClick={() => onOpenGallery(chapter, currentIndex)}>
            <span>{chapter.number}</span>
            Open case room
            <ArrowUpRight size={18} />
          </button>

          <div className="showcase-previews">
            {chapter.images.map((number, index) => (
              <Reveal className={`preview preview-${index + 1}`} key={`${chapter.id}-${number}`}>
                <ProjectImage
                  number={number}
                  title={chapter.titleEn}
                  className={index === currentIndex ? 'is-active' : ''}
                  thumb
                  onClick={() => setCurrentIndex(index)}
                />
              </Reveal>
            ))}
            <Reveal className="preview-more">
              <button type="button" onClick={() => onOpenGallery(chapter, currentIndex)}>
                All
                <span>Open case room</span>
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseRoom({ active, onClose }) {
  const [index, setIndex] = useState(active?.index || 0);
  const wheelLock = useRef(0);
  const chapter = active?.chapter;
  if (!chapter) return null;
  const current = chapter.images[index];
  const move = (direction) => {
    setIndex((value) => (value + direction + chapter.images.length) % chapter.images.length);
  };
  const handleWheel = (event) => {
    if (Math.abs(event.deltaY) < 10) return;
    event.preventDefault();
    const now = window.Date.now();
    if (now - wheelLock.current < 360) return;
    wheelLock.current = now;
    move(event.deltaY > 0 ? 1 : -1);
  };

  return (
    <div className="case-room" role="dialog" aria-modal="true" onWheel={handleWheel}>
      <div className="case-room-head">
        <div>
          <span>{chapter.number}</span>
          <h3>{chapter.titleEn}</h3>
          <small>{chapter.titleCn}</small>
        </div>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
      <div className="case-room-stage">
        <button type="button" className="case-room-arrow case-room-prev" onClick={() => move(-1)} aria-label="Previous case">
          <ChevronLeft size={26} />
        </button>
        <img src={imagePath(current)} alt={`${chapter.titleEn} ${current}`} />
        <button type="button" className="case-room-arrow case-room-next" onClick={() => move(1)} aria-label="Next case">
          <ChevronRight size={26} />
        </button>
      </div>
      <div className="case-room-strip">
        {chapter.images.map((number, itemIndex) => (
          <button
            type="button"
            className={itemIndex === index ? 'is-active' : ''}
            key={number}
            onClick={() => setIndex(itemIndex)}
          >
            <img src={imagePath(thumbPath(number))} alt={`${chapter.titleEn} thumbnail ${number}`} loading="lazy" decoding="async" />
            <span>{String(itemIndex + 1).padStart(2, '0')}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Lightbox({ active, onClose, onMove }) {
  const wheelLock = useRef(0);
  if (!active) return null;
  const { chapter, index } = active;
  const number = chapter.images[index];

  const handleWheel = (event) => {
    if (Math.abs(event.deltaY) < 10) return;
    event.preventDefault();
    const now = window.Date.now();
    if (now - wheelLock.current < 360) return;
    wheelLock.current = now;
    onMove(event.deltaY > 0 ? 1 : -1);
  };

  return (
    <div className="lightbox" role="dialog" aria-modal="true" onClick={onClose} onWheel={handleWheel}>
      <button type="button" className="lightbox-close" aria-label="Close preview">
        Close
      </button>
      <button
        type="button"
        className="lightbox-arrow lightbox-prev"
        aria-label="Previous preview"
        onClick={(event) => {
          event.stopPropagation();
          onMove(-1);
        }}
      >
        <ChevronLeft size={28} />
      </button>
      <img
        src={imagePath(number)}
        alt={`${chapter.titleEn} preview ${number}`}
        onClick={(event) => event.stopPropagation()}
      />
      <button
        type="button"
        className="lightbox-arrow lightbox-next"
        aria-label="Next preview"
        onClick={(event) => {
          event.stopPropagation();
          onMove(1);
        }}
      >
        <ChevronRight size={28} />
      </button>
      <div className="lightbox-count">
        {String(index + 1).padStart(2, '0')} / {String(chapter.images.length).padStart(2, '0')}
      </div>
    </div>
  );
}

function App() {
  usePortfolioMotion();
  const [activeImage, setActiveImage] = useState(null);
  const [activeChapter, setActiveChapter] = useState(null);
  const openLightbox = (chapter, index) => setActiveImage({ chapter, index });
  const moveLightbox = (direction) => {
    setActiveImage((active) => {
      if (!active) return active;
      const count = active.chapter.images.length;
      return {
        ...active,
        index: (active.index + direction + count) % count,
      };
    });
  };

  return (
    <main>
      <header className="site-nav">
        <a className="brand" href="#home" aria-label="Back to home">
          <span>CT</span>
          <small>
            <em>视觉作品案例</em>
            Visual Portfolio
          </small>
        </a>
        <nav>
          {chapters.map((chapter) => (
            <a href={`#${chapter.id}`} key={chapter.id}>
              <b>{chapter.number}</b>
              <span>{chapter.navCn}</span>
              <small>{chapter.navEn}</small>
            </a>
          ))}
        </nav>
        <a className="nav-contact" href={`mailto:${contacts.email}`}>
          <Mail size={17} />
          Contact
        </a>
      </header>

      <section className="hero section-screen" id="home">
        <HeroVideo />
        <div className="noise" />
        <div className="opening-wipe" aria-hidden="true" />
        <div className="hero-inner page-shell">
          <div className="hero-kicker">
            <span>
              <small>蔡婷婷</small>
              Collection 2026
            </span>
            <span>
              <small>作品集</small>
              Visual / Brand / AI Design
            </span>
          </div>
          <h1 className="hero-title">
            <span className="title-line hero-name-cai">CAI</span>
            <span className="title-line title-line-offset hero-name-tingting">TINGTING</span>
          </h1>
          <div className="hero-bottom">
            <p>
              Portfolio for visual systems and commercial storytelling.
              <small>视觉系统与商业创意作品集</small>
            </p>
            <a className="primary-cta" href="#campaign">
              Enter Work
              <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="home-directory">
            {chapters.map((chapter) => (
              <a href={`#${chapter.id}`} key={chapter.id}>
                <b>{chapter.number}</b>
                <span>{chapter.titleEn}</span>
                <small>{chapter.titleCn}</small>
              </a>
            ))}
          </div>
        </div>
      </section>

      {chapters.map((chapter) => (
        <Chapter
          chapter={chapter}
          key={chapter.id}
          onOpenLightbox={openLightbox}
          onOpenGallery={(chapter, index = 0) => setActiveChapter({ chapter, index })}
        />
      ))}

      <section className="contact section-screen" id="contact">
        <div className="contact-marquee" aria-hidden="true">
          <span>VISUAL SYSTEMS • BRAND STORIES • AI DESIGN • </span>
          <span>VISUAL SYSTEMS • BRAND STORIES • AI DESIGN • </span>
        </div>
        <div className="page-shell contact-inner">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h2>Eager to cooperate.</h2>
            <small>期待共事</small>
          </Reveal>
          <Reveal className="contact-actions">
            <a className="big-link" href={`mailto:${contacts.email}`}>
              <Mail size={24} />
              {contacts.email}
            </a>
            <a className="big-link" href={`tel:${contacts.phone}`}>
              <Phone size={24} />
              {contacts.phone}
            </a>
            <span className="location">
              <MapPin size={20} />
              Shanghai / China
            </span>
          </Reveal>
          <div className="contact-footer">
            <span>Cai Tingting · Visual / Brand / AI Design</span>
            <a href={assetPath('assets/source/resume.pdf')} target="_blank" rel="noreferrer">
              <BadgeCheck size={17} />
              Resume
            </a>
          </div>
        </div>
        <Sparkles className="contact-spark" size={108} />
      </section>

      <Lightbox active={activeImage} onClose={() => setActiveImage(null)} onMove={moveLightbox} />

      {activeChapter && (
        <CaseRoom
          active={activeChapter}
          onClose={() => setActiveChapter(null)}
        />
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
