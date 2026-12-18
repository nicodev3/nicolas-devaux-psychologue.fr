import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { buttonClasses } from './ui/button';

const LINKS = [
  { href: '/psychotherapie/', label: 'Psychothérapie intégrative' },
  { href: '/therapie-cognitive-et-comportementale/', label: 'TCC' },
  { href: '/therapie-acceptation-et-engagement/', label: 'Thérapie ACT' },
  { href: '/tcc-troisieme-vague/', label: 'TCC de 3e vague' },
  { href: '/psychologue-en-ligne/', label: 'Consultations en ligne' },
] as const;

const easeMenu = [0.16, 1, 0.3, 1] as const;

function ApproachesDropdown() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const mouseInside = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 80);
  }, [cancelClose]);

  useEffect(() => () => cancelClose(), [cancelClose]);

  useEffect(() => {
    if (!open) return;

    const onDocMouseDown = (e: MouseEvent) => {
      const root = rootRef.current;
      if (root && !root.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // Le lien qui a le focus va disparaître : on rend le focus au bouton.
      if (rootRef.current?.contains(document.activeElement)) triggerRef.current?.focus();
      setOpen(false);
    };

    document.addEventListener('mousedown', onDocMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const triggerClasses = buttonClasses({
    variant: 'ghost',
    size: 'md',
    className:
      '!h-auto !min-h-0 !font-medium normal-case rounded-md !px-1.5 !py-2 gap-1 tracking-wide text-ink-secondary hover:text-ink-primary whitespace-nowrap shrink-0 2xl:!px-2',
  });

  const linkClasses =
    'font-ui mx-1 block rounded-lg px-3 py-2.5 text-sm text-ink-secondary transition-colors duration-150 hover:bg-surface-muted hover:text-ink-primary focus-visible:bg-surface-muted focus-visible:text-ink-primary focus-visible:-outline-offset-2';

  const variants = reduced
    ? {
        hidden: { opacity: 0, transition: { duration: 0.12, ease: easeMenu } },
        visible: { opacity: 1, transition: { duration: 0.18, ease: easeMenu } },
      }
    : {
        hidden: { opacity: 0, y: 4, transition: { duration: 0.12, ease: easeMenu } },
        visible: { opacity: 1, y: 0, transition: { duration: 0.18, ease: easeMenu } },
      };

  return (
    <div
      ref={rootRef}
      className="relative hidden md:block"
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return;
        mouseInside.current = true;
        cancelClose();
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return;
        mouseInside.current = false;
        scheduleClose();
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`${triggerClasses} ${open ? 'text-ink-primary' : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={(e) => {
          // À la souris, le survol a déjà ouvert le menu : le clic ne doit pas le refermer.
          const isKeyboard = e.detail === 0;
          setOpen((v) => (mouseInside.current && !isKeyboard ? true : !v));
        }}
      >
        Approches
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* Alignement du panneau sur le bord gauche du conteneur (= bord gauche du bouton déclencheur) */}
      {/* Léger chevauchement pour éviter un trou mort souris entre le bouton et le panneau */}
      <div className="absolute left-0 top-full z-50 -mt-1 w-52 pt-1">
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="approaches-panel"
              variants={variants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="origin-top rounded-xl border border-border-subtle bg-surface-raised/92 py-1 shadow-[var(--shadow-menu-panel)] backdrop-blur-md"
            >
              {LINKS.map(({ href, label }) => (
                <a key={href} href={href} className={linkClasses}>
                  {label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default ApproachesDropdown;
