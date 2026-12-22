/**
 * Shared navigation island. Keep route, section-scroll, and diagnostic
 * behavior here; visual styling lives in systembar.css.
 */

import { useState, useEffect, useCallback } from 'react';
import { clsx } from 'clsx';
import { siteConfig } from '../config/site';

function isInteractiveElement(el: Element | null): boolean {
  if (!el) return false;
  const tag = el.tagName.toLowerCase();
  return (
    tag === 'input' ||
    tag === 'textarea' ||
    tag === 'select' ||
    (el as HTMLElement).isContentEditable
  );
}

export default function SystemBar() {
  const [activeSection, setActiveSection] = useState<'work' | 'research' | 'architecture' | 'about'>('work');

  // Diagnostic trigger handler
  const triggerDiagnostic = useCallback(() => {
    window.dispatchEvent(new CustomEvent('open-webdrift-installer'));
  }, []);

  // Global keyboard shortcut: Shift+Alt+D
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isInteractiveElement(document.activeElement)) return;

      // Shift+Alt+D: Trigger diagnostic
      if (e.shiftKey && e.altKey && (e.key === 'D' || e.key === 'd')) {
        e.preventDefault();
        triggerDiagnostic();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerDiagnostic]);

  // Section observer to update active nav pill
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const checkActiveSection = () => {
      const pathname = window.location.pathname;
      if (pathname === '/about' || pathname === '/about/') {
        setActiveSection('about');
        return;
      }

      const methodEl = document.getElementById('methodology');
      const researchEl = document.getElementById('research');
      const workEl = document.getElementById('work');

      if (methodEl) {
        const rect = methodEl.getBoundingClientRect();
        if (rect.top <= 250 && rect.bottom >= 100) {
          setActiveSection('architecture');
          return;
        }
      }

      if (researchEl) {
        const rect = researchEl.getBoundingClientRect();
        if (rect.top <= 250 && rect.bottom >= 100) {
          setActiveSection('research');
          return;
        }
      }

      if (workEl) {
        const rect = workEl.getBoundingClientRect();
        if (rect.top <= 250 && rect.bottom >= 100) {
          setActiveSection('work');
          return;
        }
      }

      setActiveSection('work');
    };

    checkActiveSection();
    window.addEventListener('scroll', checkActiveSection, { passive: true });
    window.addEventListener('popstate', checkActiveSection);
    document.addEventListener('astro:page-load', checkActiveSection);

    return () => {
      window.removeEventListener('scroll', checkActiveSection);
      window.removeEventListener('popstate', checkActiveSection);
      document.removeEventListener('astro:page-load', checkActiveSection);
    };
  }, []);

  // Smooth scroll handler for anchor links
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (typeof window === 'undefined') return;
    const isHomePage = window.location.pathname === '/' || window.location.pathname === '';

    if (isHomePage && targetId !== '/about') {
      const id = targetId.replace('/#', '').replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', `#${id}`);
        setActiveSection(id === 'methodology' ? 'architecture' : (id as any));
      }
    }
  };

  // CTA button click handler -> scrolls to contact drawer
  const handleBookCall = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window === 'undefined') return;
    const isHomePage = window.location.pathname === '/' || window.location.pathname === '';
    const el = document.getElementById('contact-drawer');

    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', '#contact-drawer');
      const input = document.getElementById('contact-name');
      if (input) input.focus();
    } else if (!isHomePage) {
      e.preventDefault();
      window.location.href = '/#contact-drawer';
    }
  };

  const navLinks = siteConfig.navLinks;

  return (
    <>
      <header className="systembar" role="banner" aria-label="System floating navigation" data-node-id="7:54">
        <div className="systembar__inner" data-node-id="7:55">
          {/* Identity & Brand (data-node-id="7:56") */}
          <a href="/" className="systembar__brand" aria-label="Fotios Pastrakis — homepage">
            <div className="systembar__brand-logo-wrap" data-node-id="32:5">
              <img
                src="/images/fotisp-logo.png"
                alt="Fotios Pastrakis Logo"
                className="systembar__brand-logo"
                width={44}
                height={48}
                data-node-id="32:6"
              />
            </div>
            <span className="systembar__brand-text" data-node-id="33:8">
              Fotios Pastrakis
            </span>
          </a>

          {/* Segmented Navigation (data-node-id="7:59") */}
          <nav className="systembar__nav" aria-label="Primary navigation" data-node-id="7:59">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={clsx('systembar__nav-link', isActive && 'is-active')}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  data-name="Navigation item"
                >
                  <span className="systembar__nav-text">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Actions & Utilities (Right) */}
          <div className="systembar__actions">
            {/* Primary Action Button (data-node-id="33:13") */}
            <a
              href="/#contact-drawer"
              className="systembar__cta-btn"
              onClick={handleBookCall}
              data-node-id="33:13"
              data-name="Button / Primary"
            >
              <span className="systembar__cta-text" data-node-id="33:14">
                Book a Call
              </span>
            </a>

            {/* Diagnostic control */}
            <div className="systembar__utilities" aria-label="System utilities">
              <button
                type="button"
                className="systembar__diag-btn"
                onClick={triggerDiagnostic}
                aria-label="Run System Diagnostic (⇧⌥D)"
                title="Run System Diagnostic (⇧⌥D)"
              >
                ⇧⌥D
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
