/**
 * Magnet — Vanilla JS port of the React Bits <Magnet /> spring-physics engine.
 * Preserves shared pointer arbitration (exclusive mode), 120Hz sub-stepped spring
 * integration, 3D perspective tilt, scale, data-magnet-active state, touch skip,
 * and prefers-reduced-motion support.
 */
(function (global) {
  'use strict';

  const DEFAULT_SPRING = { stiffness: 170, damping: 16, mass: 1 };

  const smoothstep = (edge0, edge1, value) => {
    const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };

  const registry = new Set();
  const field = { pointer: null, owner: null };
  let detachGlobal = null;

  const reach = (rect, pointer) => {
    const dx = pointer.x - (rect.left + rect.width / 2);
    const dy = pointer.y - (rect.top + rect.height / 2);
    const outside = Math.hypot(
      Math.max(0, Math.abs(dx) - rect.width / 2),
      Math.max(0, Math.abs(dy) - rect.height / 2)
    );
    return { dx, dy, outside };
  };

  const isVisibleRect = (rect) => rect.width > 0 && rect.height > 0;

  const arbitrate = () => {
    let winner = null;
    let nearest = Infinity;
    let closest = Infinity;

    for (const entry of registry) {
      const s = entry.settings;
      let near = null;

      if (field.pointer && !s.disabled && !entry.reduce) {
        const rect = entry.wrapper.getBoundingClientRect();
        if (isVisibleRect(rect)) {
          near = reach(rect, field.pointer);
          if (near.outside > s.padding) near = null;
        }
      }

      if (!s.exclusive) {
        if (near || entry.active) entry.wake();
        continue;
      }

      if (!near) continue;

      const center = Math.hypot(near.dx, near.dy);
      if (near.outside < nearest || (near.outside === nearest && center < closest)) {
        winner = entry;
        nearest = near.outside;
        closest = center;
      }
    }

    const previous = field.owner;
    field.owner = winner;
    if (previous && previous !== winner) previous.wake();
    if (winner) winner.wake();
  };

  const attachGlobal = () => {
    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      field.pointer = { x: event.clientX, y: event.clientY };
      arbitrate();
    };

    const onLeave = () => {
      field.pointer = null;
      arbitrate();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', arbitrate, { passive: true, capture: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', arbitrate, { capture: true });
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  };

  function normalizeSettings(options = {}) {
    const spring = options.spring || {};
    return {
      padding: Math.max(0, options.padding ?? 100),
      disabled: Boolean(options.disabled ?? false),
      strength: Math.max(0.1, options.magnetStrength ?? 2),
      maxOffset: options.maxOffset ?? null,
      exclusive: options.exclusive ?? true,
      axis: options.axis ?? 'both',
      tilt: options.tilt ?? 0,
      scale: options.scale ?? 1,
      stiffness: Math.max(1, spring.stiffness ?? DEFAULT_SPRING.stiffness),
      damping: Math.max(0, spring.damping ?? DEFAULT_SPRING.damping),
      mass: Math.max(0.01, spring.mass ?? DEFAULT_SPRING.mass),
      onActiveChange: typeof options.onActiveChange === 'function' ? options.onActiveChange : null
    };
  }

  function bindMagnet(wrapper, inner, options = {}) {
    const reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const hoverQuery = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
    if (hoverQuery && !hoverQuery.matches) {
      return { destroy() {}, update() {} };
    }

    const settings = normalizeSettings(options);
    const current = { x: 0, y: 0, tiltX: 0, tiltY: 0, scale: 1 };
    const velocity = { x: 0, y: 0, tiltX: 0, tiltY: 0, scale: 0 };
    let active = false;
    let raf = 0;
    let last = 0;

    const entry = {
      wrapper,
      settings,
      reduce: reduceQuery ? reduceQuery.matches : false,
      wake: null,
      active: false
    };

    const solve = (target, dt) => {
      const s = entry.settings;
      let resting = true;
      Object.keys(current).forEach((key) => {
        const force = s.stiffness * (target[key] - current[key]) - s.damping * velocity[key];
        velocity[key] += (force / s.mass) * dt;
        current[key] += velocity[key] * dt;
        const epsilon = key === 'scale' ? 0.001 : 0.05;
        if (Math.abs(target[key] - current[key]) > epsilon || Math.abs(velocity[key]) > epsilon) {
          resting = false;
        }
      });
      return resting;
    };

    const measure = () => {
      const s = entry.settings;
      const target = { x: 0, y: 0, tiltX: 0, tiltY: 0, scale: 1 };
      if (s.disabled || entry.reduce || !field.pointer) return { target, engaged: false };
      if (s.exclusive && field.owner !== entry) return { target, engaged: false };

      const rect = wrapper.getBoundingClientRect();
      if (!isVisibleRect(rect)) return { target, engaged: false };

      const { dx, dy, outside } = reach(rect, field.pointer);
      if (outside > s.padding) return { target, engaged: false };

      const pull = s.padding > 0 ? 1 - smoothstep(s.padding * 0.5, s.padding, outside) : 1;
      let x = s.axis === 'y' ? 0 : (dx / s.strength) * pull;
      let y = s.axis === 'x' ? 0 : (dy / s.strength) * pull;

      if (s.maxOffset !== undefined && s.maxOffset !== null) {
        const length = Math.hypot(x, y);
        if (length > s.maxOffset) {
          x *= s.maxOffset / length;
          y *= s.maxOffset / length;
        }
      }

      const nx = Math.max(-1, Math.min(1, dx / Math.max(rect.width / 2, 1)));
      const ny = Math.max(-1, Math.min(1, dy / Math.max(rect.height / 2, 1)));

      target.x = x;
      target.y = y;
      target.tiltX = -ny * s.tilt * pull;
      target.tiltY = nx * s.tilt * pull;
      target.scale = 1 + (s.scale - 1) * pull;

      return { target, engaged: true };
    };

    const apply = () => {
      const { x, y, tiltX, tiltY, scale } = current;
      const moved = Math.abs(x) > 0.01 || Math.abs(y) > 0.01;
      const turned = Math.abs(tiltX) > 0.01 || Math.abs(tiltY) > 0.01;
      const scaled = Math.abs(scale - 1) > 0.0005;

      if (!moved && !turned && !scaled) {
        inner.style.transform = '';
        return;
      }

      inner.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)${
        turned ? ` perspective(800px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)` : ''
      }${scaled ? ` scale(${scale.toFixed(4)})` : ''}`;
    };

    const frame = (now) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;
      const { target, engaged } = measure();

      if (engaged !== active) {
        active = engaged;
        entry.active = engaged;
        if (engaged) wrapper.setAttribute('data-magnet-active', '');
        else wrapper.removeAttribute('data-magnet-active');
        if (entry.settings.onActiveChange) entry.settings.onActiveChange(engaged);
      }

      const steps = Math.ceil(dt / (1 / 120));
      let resting = true;
      for (let i = 0; i < steps; i += 1) {
        resting = solve(target, dt / steps);
      }

      if (resting) {
        Object.keys(current).forEach((key) => {
          current[key] = target[key];
          velocity[key] = 0;
        });
      }

      apply();

      if (!resting) {
        raf = window.requestAnimationFrame(frame);
      } else {
        last = 0;
      }
    };

    function wake() {
      if (!raf) raf = window.requestAnimationFrame(frame);
    }

    entry.wake = wake;

    const onReduceChange = (event) => {
      entry.reduce = event.matches;
      arbitrate();
      wake();
    };

    if (reduceQuery && typeof reduceQuery.addEventListener === 'function') {
      reduceQuery.addEventListener('change', onReduceChange);
    }

    registry.add(entry);
    if (!detachGlobal) detachGlobal = attachGlobal();

    return {
      update(nextOptions) {
        entry.settings = normalizeSettings({ ...entry.settings, ...nextOptions });
        arbitrate();
        wake();
      },
      destroy() {
        if (raf) window.cancelAnimationFrame(raf);
        if (reduceQuery && typeof reduceQuery.removeEventListener === 'function') {
          reduceQuery.removeEventListener('change', onReduceChange);
        }
        wrapper.removeAttribute('data-magnet-active');
        inner.style.transform = '';
        registry.delete(entry);
        if (field.owner === entry) field.owner = null;
        if (!registry.size && detachGlobal) {
          detachGlobal();
          detachGlobal = null;
        }
      }
    };
  }

  /**
   * Wraps an existing DOM element in a stationary .magnet-wrapper + moving .magnet-inner
   * while preserving its layout (inline, block, flex-grow, or fixed positioning).
   */
  function enhance(element, options = {}) {
    if (!element || !element.parentNode || element.dataset.magnetBound === 'true') {
      return null;
    }

    const hoverQuery = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
    if (hoverQuery && !hoverQuery.matches) {
      return null;
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'magnet-wrapper';
    if (options.wrapperClassName) {
      wrapper.className += ` ${options.wrapperClassName}`;
    }

    const inner = document.createElement('div');
    inner.className = 'magnet-inner';
    if (options.innerClassName) {
      inner.className += ` ${options.innerClassName}`;
    }

    element.parentNode.insertBefore(wrapper, element);
    inner.appendChild(element);
    wrapper.appendChild(inner);
    element.dataset.magnetBound = 'true';

    return bindMagnet(wrapper, inner, options);
  }

  /**
   * Keeps the target element itself as the stationary wrapper (ideal for <li> items
   * inside <ul>) and moves its contents into an inner <span>, preserving data-i18n attributes.
   */
  function enhanceInner(element, options = {}) {
    if (!element || element.dataset.magnetBound === 'true') {
      return null;
    }

    const hoverQuery = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
    if (hoverQuery && !hoverQuery.matches) {
      return null;
    }

    element.classList.add('magnet-wrapper');
    if (options.wrapperClassName) {
      options.wrapperClassName.split(/\s+/).filter(Boolean).forEach((cls) => element.classList.add(cls));
    }

    const inner = document.createElement('span');
    inner.className = 'magnet-inner';
    if (options.innerClassName) {
      options.innerClassName.split(/\s+/).filter(Boolean).forEach((cls) => inner.classList.add(cls));
    }

    ['data-i18n', 'data-i18n-html'].forEach((attr) => {
      if (element.hasAttribute(attr)) {
        inner.setAttribute(attr, element.getAttribute(attr));
        element.removeAttribute(attr);
      }
    });

    while (element.firstChild) {
      inner.appendChild(element.firstChild);
    }
    element.appendChild(inner);
    element.dataset.magnetBound = 'true';

    return bindMagnet(element, inner, options);
  }

  global.Magnet = {
    bind: bindMagnet,
    enhance,
    enhanceInner
  };
})(window);
