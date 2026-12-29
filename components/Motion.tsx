"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Fade-up on scroll, tilt on hover and gentle photo parallax.
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => { if (el.getBoundingClientRect().top > innerHeight * 0.9) { el.classList.add("wait"); io.observe(el); } });
    const tilt = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const c = (e.target as HTMLElement).closest<HTMLElement>(".tilt");
      document.querySelectorAll<HTMLElement>(".tilt").forEach((x) => { if (x !== c) x.style.transform = ""; });
      if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateY(-4px)`;
    };
    let raf = 0;
    const scroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
      const r = el.getBoundingClientRect(); el.style.setProperty("--shift", `${Math.max(-16, Math.min(16, (r.top + r.height / 2 - innerHeight / 2) * -0.04))}px`);
    })); };
    addEventListener("pointermove", tilt); addEventListener("scroll", scroll, { passive: true }); scroll();
    return () => { io.disconnect(); removeEventListener("pointermove", tilt); removeEventListener("scroll", scroll); };
  }, [path]);
  return null;
}
