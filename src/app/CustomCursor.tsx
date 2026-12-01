"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const pointRef = useRef<HTMLSpanElement>(null);
  const haloRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const point = pointRef.current;
    const halo = haloRef.current;
    if (!point || !halo) return;

    document.documentElement.classList.add("has-custom-cursor");

    let x = 0;
    let y = 0;
    let haloX = 0;
    let haloY = 0;
    let frame = 0;
    let visible = false;

    const render = () => {
      point.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      haloX += (x - haloX) * 0.18;
      haloY += (y - haloY) * 0.18;
      halo.style.transform = `translate3d(${haloX}px, ${haloY}px, 0) translate(-50%, -50%)`;
      if (Math.abs(x - haloX) + Math.abs(y - haloY) > 0.35) {
        frame = window.requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        haloX = x;
        haloY = y;
        visible = true;
        point.dataset.visible = "true";
        halo.dataset.visible = "true";
      }
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const interactiveAt = (target: EventTarget | null) =>
      target instanceof Element
        ? target.closest("a, button, [role='button'], input, textarea, select, summary")
        : null;

    const onPointerOver = (event: PointerEvent) => {
      if (interactiveAt(event.target)) halo.dataset.hover = "true";
    };
    const onPointerOut = (event: PointerEvent) => {
      if (interactiveAt(event.target) && !interactiveAt(event.relatedTarget)) {
        delete halo.dataset.hover;
      }
    };
    const onPointerDown = () => { point.dataset.pressed = "true"; };
    const onPointerUp = () => { delete point.dataset.pressed; };
    const onPointerLeave = () => {
      visible = false;
      delete point.dataset.visible;
      delete halo.dataset.visible;
      delete halo.dataset.hover;
      delete point.dataset.pressed;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor__halo" ref={haloRef} />
      <span className="custom-cursor__point" ref={pointRef} />
    </div>
  );
}
