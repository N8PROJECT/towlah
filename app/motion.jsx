'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Clock, Menu, Phone, X } from 'lucide-react';
import { name, navigation, phone, tel } from './business';

function NavLinks({ active, onSelect }) {
  return <ul>{navigation.map(([label, id]) =>
    <li key={id}><a href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => onSelect?.(id)}>{label}</a></li>
  )}</ul>;
}

export function Header({ brand }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (position) => setScrolled(position > 32));

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  function select(id) {
    setActive(id);
    setOpen(false);
  }

  return <>
    <div className="utility"><div className="container utility-inner">
      <span className="utility-label"><Clock className="icon" aria-hidden="true" /> 24/7 <span className="utility-extra">Roadside Assistance</span></span>
      <a href={tel}><Phone className="icon" aria-hidden="true" />{phone}<span className="utility-hours">24/7</span></a>
    </div></div>
    <motion.header className={`site-header ${open ? 'menu-open' : ''}`} initial={false} animate={{ boxShadow: scrolled ? '0 3px 12px rgba(0,0,0,0.08)' : '0 1px 0 rgba(0,0,0,0.06)' }} transition={{ duration: reduced ? 0 : 0.24 }}>
      <div className="container header-main">
        <a href="#home" className="brand" aria-label={`${name} home`} onClick={() => select('home')}>{brand}</a>
        <nav className="main-nav desktop-nav" aria-label="Main navigation"><NavLinks active={active} onSelect={select} /><a className="button" href={tel}>Call Now</a></nav>
        <button id="menu-toggle" type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls={open ? 'mobile-navigation' : undefined} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <AnimatePresence initial={false}>
          {open && <motion.nav id="mobile-navigation" className="main-nav mobile-nav" aria-label="Mobile navigation"
            initial={reduced ? false : { opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -4 }} transition={{ duration: 0.2 }}>
            <NavLinks active={active} onSelect={select} />
            <a className="button" href={tel}>Call Now</a>
          </motion.nav>}
        </AnimatePresence>
      </div>
    </motion.header>
  </>;
}

export function Reveal({ children, className, hero = false }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false}
    {...(reduced ? {} : hero ? { animate: { opacity: [0.94, 1], y: [4, 0] } } : { whileInView: { opacity: [0.94, 1], y: [6, 0] }, viewport: { amount: 0.12 } })}
    transition={{ duration: 0.28, ease: 'easeOut' }}>{children}</motion.div>;
}
