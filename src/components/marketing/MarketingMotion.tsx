"use client";

import { useEffect } from "react";

function setupEcosystem(box: HTMLElement, motion: MediaQueryList, signal: AbortSignal) {
  const tabs = Array.from(box.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(box.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  const scenes = Array.from(box.querySelectorAll<HTMLElement>(".scene"));
  let selected = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
  let inView = false;

  function select(index: number) {
    selected = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, position) => {
      const active = position === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      tab.closest(".ecosys__item")?.classList.toggle("on", active);
    });
    const panelId = tabs[selected].getAttribute("aria-controls");
    panels.forEach((panel) => {
      const active = panel.id === panelId;
      panel.inert = !active;
      panel.setAttribute("aria-hidden", String(!active));
    });
    const key = tabs[selected].closest<HTMLElement>(".ecosys__item")?.dataset.k;
    scenes.forEach((scene) => {
      const active = scene.dataset.k === key;
      scene.classList.toggle("on", active);
      scene.setAttribute("aria-hidden", String(!active));
    });
  }

  function updatePlayback() {
    const keyboardFocus = box.querySelector('[role="tab"]:focus-visible');
    box.classList.toggle("is-running", inView && !document.hidden && !motion.matches && !keyboardFocus);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(index), { signal });
    tab.addEventListener("keydown", (event) => {
      const direction = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (event.key === "Home") select(0);
      else if (event.key === "End") select(tabs.length - 1);
      else if (direction) select(selected + direction);
      else return;

      event.preventDefault();
      tabs[selected].focus();
    }, { signal });

    tab.closest(".ecosys__item")?.querySelector(".ecosys__timer")
      ?.addEventListener("animationend", () => {
        if (index === selected) select(selected + 1);
      }, { signal });
  });

  box.addEventListener("focusin", updatePlayback, { signal });
  box.addEventListener("focusout", () => queueMicrotask(updatePlayback), { signal });
  document.addEventListener("visibilitychange", updatePlayback, { signal });
  motion.addEventListener("change", updatePlayback, { signal });

  return (visible: boolean) => {
    inView = visible;
    updatePlayback();
  };
}

export function MarketingMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const { signal } = events;
    const observers: (ResizeObserver | IntersectionObserver)[] = [];
    const timers: number[] = [];
    let frame = 0;
    let revealFrame = 0;

    const phones = document.querySelectorAll<HTMLElement>(".ph");
    const scalePhone = (phone: HTMLElement) => {
      phone.style.setProperty("--s", (phone.clientWidth / 406).toFixed(4));
    };
    if (phones.length && "ResizeObserver" in window) {
      const phoneSize = new ResizeObserver((entries) => {
        entries.forEach(({ target }) => scalePhone(target as HTMLElement));
      });
      phones.forEach((phone) => {
        scalePhone(phone);
        phoneSize.observe(phone);
      });
      observers.push(phoneSize);
    }

    const ecosystem = document.querySelector<HTMLElement>(".ecosys");
    const playEcosystem = ecosystem ? setupEcosystem(ecosystem, reduced, signal) : undefined;
    if ("IntersectionObserver" in window) {
      const pending = new Set(document.querySelectorAll("[data-reveal], [data-fan]"));
      const reveal = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
          if (isIntersecting || boundingClientRect.top < 0) show(target);
        });
      }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
      function show(target: Element) {
        target.classList.add("in");
        reveal.unobserve(target);
        pending.delete(target);
      }
      pending.forEach((target) => reveal.observe(target));

      // Jump links can skip a reveal target without intersecting it.
      const revealPassedContent = () => {
        if (revealFrame || !pending.size) return;
        revealFrame = requestAnimationFrame(() => {
          revealFrame = 0;
          const revealLine = window.innerHeight * 0.88;
          const passed = [...pending].filter((target) => target.getBoundingClientRect().top < revealLine);
          passed.forEach(show);
        });
      };
      window.addEventListener("scroll", revealPassedContent, { passive: true, signal });

      const live = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => target.classList.toggle("is-on", isIntersecting));
      }, { threshold: 0.25 });
      document.querySelectorAll(".ph--live, [data-live]").forEach((target) => live.observe(target));

      const loops = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => target.classList.toggle("is-playing", isIntersecting));
      });
      document.querySelectorAll(".marquee, .hero, .phero, .art").forEach((target) => loops.observe(target));
      observers.push(reveal, live, loops);
      root.classList.add("motion-ready");

      const ecosystemList = ecosystem?.querySelector(".ecosys__list");
      if (ecosystemList && playEcosystem) {
        let visibility: IntersectionObserver | undefined;
        const observeCenterBand = () => {
          visibility?.disconnect();
          // Use viewport-height pixels so the band stays centered on wide screens.
          const inset = window.innerHeight * 0.3;
          visibility = new IntersectionObserver(([entry]) => playEcosystem(entry.isIntersecting), {
            rootMargin: `-${inset}px 0px -${inset}px 0px`,
          });
          visibility.observe(ecosystemList);
        };
        observeCenterBand();
        window.addEventListener("resize", observeCenterBand, { signal });
        signal.addEventListener("abort", () => visibility?.disconnect(), { once: true });
      }
    }

    document.querySelectorAll<HTMLElement>("[data-regs]").forEach((panel) => {
      const rows = Array.from(panel.querySelectorAll(".fig"));
      let selected = rows.findIndex((row) => row.classList.contains("on"));
      if (!rows.length) return;

      function highlight(index: number) {
        rows[selected]?.classList.remove("on");
        rows[index].classList.add("on");
        selected = index;
      }

      rows.forEach((row, index) => {
        row.addEventListener("pointerenter", () => {
          if (!reduced.matches) highlight(index);
        }, { signal });
      });
      timers.push(window.setInterval(() => {
        if (!reduced.matches && !document.hidden && !panel.matches(":hover")) {
          highlight((selected + 1) % rows.length);
        }
      }, 2600));
    });

    const footer = document.querySelector<HTMLElement>("[data-foot]");
    const landscape = footer?.querySelector<HTMLElement>(".foot__land");
    if (footer && landscape) {
      const updateFooter = () => {
        frame = 0;
        if (reduced.matches) return;
        const { top, height } = footer.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (window.innerHeight - top) / Math.min(height, window.innerHeight)));
        landscape.style.setProperty("--p", (1 - (1 - progress) ** 3).toFixed(3));
      };
      const scheduleUpdate = () => {
        if (!frame) frame = requestAnimationFrame(updateFooter);
      };
      window.addEventListener("scroll", scheduleUpdate, { passive: true, signal });
      window.addEventListener("resize", scheduleUpdate, { signal });
      reduced.addEventListener("change", scheduleUpdate, { signal });
      updateFooter();
    }

    return () => {
      events.abort();
      observers.forEach((observer) => observer.disconnect());
      timers.forEach((timer) => window.clearInterval(timer));
      cancelAnimationFrame(frame);
      cancelAnimationFrame(revealFrame);
      root.classList.remove("motion-ready");
    };
  }, []);

  return null;
}
