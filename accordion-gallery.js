/**
 * AccordionGallery — Vanilla JS + GSAP port of React Bits <AccordionGallery />
 * Features: GSAP timeline expand/collapse (with smooth CSS fallback if offline),
 * 3D perspective tilt on collapsed panels, internal image parallax drift,
 * grayscale-to-color transition, staggered caption reveal, ResizeObserver,
 * keyboard navigation, and prefers-reduced-motion support.
 */
(function (global) {
  'use strict';

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function createAccordionGallery(mountEl, options = {}) {
    if (!mountEl) return null;

    const config = {
      items: Array.isArray(options.items) ? options.items.slice() : [],
      defaultIndex: options.defaultIndex ?? 0,
      accentColor: options.accentColor || '#34d399',
      overlayColor: options.overlayColor || '#070c0a',
      textColor: options.textColor || '#f1f5f9',
      height: options.height ?? 420,
      gap: options.gap ?? 10,
      radius: options.radius ?? 14,
      expandRatio: options.expandRatio ?? 0.52,
      orientation: options.orientation === 'vertical' ? 'vertical' : 'horizontal',
      duration: options.duration ?? 0.6,
      ease: options.ease || 'power3.out',
      parallax: options.parallax ?? 0.5,
      tilt: options.tilt ?? 8,
      stagger: options.stagger ?? 0.06,
      trigger: options.trigger === 'click' ? 'click' : 'hover',
      showLabels: options.showLabels !== false,
      grayscale: options.grayscale !== false,
      ariaLabel: options.ariaLabel || 'Image accordion gallery',
      className: options.className || '',
      onSelectActive: typeof options.onSelectActive === 'function' ? options.onSelectActive : null
    };

    const vertical = config.orientation === 'vertical';
    const reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const isReducedMotion = () => (reduceQuery ? reduceQuery.matches : false);

    let items = config.items;
    let active = items.length ? clamp(config.defaultIndex, 0, items.length - 1) : 0;
    let mediaSize = 460;
    let firstRun = true;
    let timeline = null;
    let panelNodes = [];
    let mediaNodes = [];
    let barNodes = [];
    let metaNodes = [];

    const root = document.createElement('div');
    root.className = `accordion-gallery${vertical ? ' accordion-gallery--vertical' : ''}${
      config.className ? ` ${config.className}` : ''
    }`;
    root.setAttribute('role', 'list');
    root.setAttribute('aria-label', config.ariaLabel);
    root.style.setProperty('--ag-accent', config.accentColor);
    root.style.setProperty('--ag-overlay', config.overlayColor);
    root.style.setProperty('--ag-text', config.textColor);
    root.style.setProperty('--ag-gap', `${config.gap}px`);
    root.style.setProperty('--ag-radius', `${config.radius}px`);
    root.style.height = vertical ? `${Math.round(config.height * 1.6)}px` : `${config.height}px`;

    mountEl.replaceChildren(root);

    function applyLayout(animate) {
      const count = panelNodes.length;
      if (!count) return;

      const r = clamp(config.expandRatio, 0.2, 0.9);
      const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;
      const gsap = global.gsap;
      const reduce = isReducedMotion();
      const dur = animate && !reduce ? config.duration : 0;

      if (timeline && typeof timeline.kill === 'function') {
        timeline.kill();
        timeline = null;
      }

      if (gsap) {
        root.classList.remove('accordion-gallery--css-fallback');
        const tl = gsap.timeline();

        panelNodes.forEach((panel, i) => {
          const isActive = i === active;
          const media = mediaNodes[i];
          const bar = barNodes[i];
          const meta = metaNodes[i];

          panel.classList.toggle('ag-panel--active', isActive);
          if (isActive) panel.setAttribute('aria-current', 'true');
          else panel.removeAttribute('aria-current');

          const rot = isActive || count === 1 ? 0 : i < active ? config.tilt : -config.tilt;
          const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };

          tl.to(panel, { flexGrow: isActive ? grow : 1, ...rotProp, duration: dur, ease: config.ease }, 0);

          if (media) {
            const drift = clamp(active - i, -1.5, 1.5);
            const shift = drift * config.parallax * mediaSize * 0.06;
            const gray = config.grayscale ? (isActive ? 0 : 1) : 0;
            tl.to(
              media,
              {
                xPercent: -50,
                yPercent: -50,
                x: vertical ? 0 : isActive ? 0 : shift,
                y: vertical ? (isActive ? 0 : shift) : 0,
                '--ag-gray': gray,
                '--ag-dim': isActive ? 0 : 0.38,
                duration: dur,
                ease: config.ease
              },
              0
            );
          }

          if (config.showLabels && bar && meta) {
            if (isActive) {
              tl.to(
                [bar, meta],
                { opacity: 1, x: 0, duration: dur, ease: config.ease, stagger: reduce ? 0 : config.stagger },
                0
              );
            } else {
              tl.to([bar, meta], { opacity: 0, x: -14, duration: dur * 0.6, ease: config.ease }, 0);
            }
          }
        });

        timeline = tl;
        return;
      }

      // Smooth CSS fallback when GSAP is unavailable
      root.classList.add('accordion-gallery--css-fallback');
      panelNodes.forEach((panel, i) => {
        const isActive = i === active;
        const media = mediaNodes[i];
        const bar = barNodes[i];
        const meta = metaNodes[i];

        panel.classList.toggle('ag-panel--active', isActive);
        if (isActive) panel.setAttribute('aria-current', 'true');
        else panel.removeAttribute('aria-current');

        const rot = isActive || count === 1 ? 0 : i < active ? config.tilt : -config.tilt;
        panel.style.flexGrow = String(isActive ? grow : 1);
        panel.style.transform = vertical ? `rotateX(${-rot}deg)` : `rotateY(${rot}deg)`;

        if (media) {
          const drift = clamp(active - i, -1.5, 1.5);
          const shift = drift * config.parallax * mediaSize * 0.06;
          const gray = config.grayscale ? (isActive ? 0 : 1) : 0;
          const tx = vertical ? 0 : isActive ? 0 : shift;
          const ty = vertical ? (isActive ? 0 : shift) : 0;
          media.style.transform = `translate(-50%, -50%) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
          media.style.setProperty('--ag-gray', String(gray));
          media.style.setProperty('--ag-dim', isActive ? '0' : '0.38');
        }

        if (config.showLabels && bar && meta) {
          bar.style.opacity = isActive ? '1' : '0';
          bar.style.transform = isActive ? 'translateX(0)' : 'translateX(-14px)';
          meta.style.opacity = isActive ? '1' : '0';
          meta.style.transform = isActive ? 'translateX(0)' : 'translateX(-14px)';
        }
      });
    }

    function setActive(index, shouldFocus) {
      if (!panelNodes.length) return;
      const next = clamp(index, 0, panelNodes.length - 1);
      if (next !== active) {
        active = next;
        applyLayout(true);
      }
      if (shouldFocus && panelNodes[active]) {
        panelNodes[active].focus();
      }
    }

    function measure() {
      const rect = root.getBoundingClientRect();
      const total = vertical ? rect.height : rect.width;
      if (total <= 0) return;
      const count = Math.max(1, items.length);
      const usable = Math.max(total - config.gap * (count - 1), 160);
      const ratio = count === 1 ? 1 : clamp(config.expandRatio, 0.2, 0.9);
      const size = Math.max(180, usable * ratio * 1.18);
      mediaSize = size;
      root.style.setProperty('--ag-media-size', `${Math.round(size)}px`);
      applyLayout(!firstRun);
      firstRun = false;
    }

    function buildPanels() {
      panelNodes = [];
      mediaNodes = [];
      barNodes = [];
      metaNodes = [];
      root.replaceChildren();

      items.forEach((item, i) => {
        const panel = document.createElement('div');
        panel.className = 'ag-panel';
        panel.style.borderRadius = `${config.radius}px`;
        panel.setAttribute('role', 'listitem');
        panel.setAttribute('tabindex', '0');
        panel.setAttribute('aria-label', item.ariaLabel || item.label || '');
        if (item.id) panel.dataset.projectId = item.id;

        const frame = document.createElement('span');
        frame.className = 'ag-panel__frame';

        const media = document.createElement('span');
        media.className = 'ag-panel__media';

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.alt || item.label || '';
        img.draggable = false;
        img.decoding = 'async';
        media.appendChild(img);

        const overlay = document.createElement('span');
        overlay.className = 'ag-panel__overlay';
        overlay.setAttribute('aria-hidden', 'true');

        frame.append(media, overlay);
        panel.appendChild(frame);

        const indexBadge = document.createElement('span');
        indexBadge.className = 'ag-panel__index';
        indexBadge.setAttribute('aria-hidden', 'true');
        indexBadge.textContent = String(i + 1).padStart(2, '0');
        panel.appendChild(indexBadge);

        let bar = null;
        let meta = null;

        if (config.showLabels) {
          const labelWrap = document.createElement('span');
          labelWrap.className = 'ag-panel__label';

          bar = document.createElement('span');
          bar.className = 'ag-panel__bar';
          bar.setAttribute('aria-hidden', 'true');

          meta = document.createElement('span');
          meta.className = 'ag-panel__meta';

          if (item.tag) {
            const tag = document.createElement('span');
            tag.className = 'ag-panel__tag';
            tag.textContent = item.tag;
            meta.appendChild(tag);
          }

          const title = document.createElement('span');
          title.className = 'ag-panel__text';
          title.textContent = item.label || '';
          meta.appendChild(title);

          if (item.desc) {
            const desc = document.createElement('p');
            desc.className = 'ag-panel__desc';
            desc.textContent = item.desc;
            meta.appendChild(desc);
          }

          if (item.ctaLabel || item.repoUrl) {
            const actions = document.createElement('span');
            actions.className = 'ag-panel__actions';

            if (item.ctaLabel) {
              const ctaBtn = document.createElement('button');
              ctaBtn.type = 'button';
              ctaBtn.className = 'ag-panel__cta';
              ctaBtn.textContent = item.ctaLabel;
              ctaBtn.addEventListener('click', (event) => {
                event.stopPropagation();
                if (config.onSelectActive) config.onSelectActive(item, ctaBtn);
              });
              actions.appendChild(ctaBtn);
            }

            if (item.repoUrl) {
              const repoLink = document.createElement('a');
              repoLink.className = 'ag-panel__repo';
              repoLink.href = item.repoUrl;
              repoLink.target = '_blank';
              repoLink.rel = 'noopener noreferrer';
              repoLink.textContent = `${item.repoLabel || 'GitHub'} ↗`;
              repoLink.addEventListener('click', (event) => {
                event.stopPropagation();
              });
              actions.appendChild(repoLink);
            }

            meta.appendChild(actions);
          }

          labelWrap.append(bar, meta);
          panel.appendChild(labelWrap);
        }

        panel.addEventListener('mouseenter', () => {
          if (config.trigger === 'hover') setActive(i, false);
        });

        panel.addEventListener('focus', () => {
          setActive(i, false);
        });

        panel.addEventListener('click', (event) => {
          if (event.target.closest('a, button')) return;
          if (i !== active) {
            event.preventDefault();
            setActive(i, false);
          } else if (config.onSelectActive) {
            config.onSelectActive(item, panel);
          }
        });

        panel.addEventListener('keydown', (event) => {
          if (event.target !== panel) return;
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
            event.preventDefault();
            setActive((i + 1) % items.length, true);
          } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
            event.preventDefault();
            setActive((i - 1 + items.length) % items.length, true);
          } else if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (i !== active) {
              setActive(i, false);
            } else if (config.onSelectActive) {
              config.onSelectActive(item, panel);
            }
          }
        });

        root.appendChild(panel);
        panelNodes.push(panel);
        mediaNodes.push(media);
        barNodes.push(bar);
        metaNodes.push(meta);
      });

      firstRun = true;
      measure();
    }

    buildPanels();

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(root);
    } else {
      window.addEventListener('resize', measure, { passive: true });
    }

    return {
      setItems(nextItems, nextDefaultIndex) {
        items = Array.isArray(nextItems) ? nextItems.slice() : [];
        const targetIndex = nextDefaultIndex !== undefined ? nextDefaultIndex : active;
        active = items.length ? clamp(targetIndex, 0, items.length - 1) : 0;
        buildPanels();
      },
      setAriaLabel(label) {
        config.ariaLabel = label;
        root.setAttribute('aria-label', label);
      },
      setActive,
      refresh: measure,
      destroy() {
        if (timeline && typeof timeline.kill === 'function') timeline.kill();
        if (ro) ro.disconnect();
        else window.removeEventListener('resize', measure);
        mountEl.replaceChildren();
      }
    };
  }

  global.AccordionGallery = {
    create: createAccordionGallery
  };
})(window);
