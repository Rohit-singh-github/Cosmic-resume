import { useId, useEffect, useRef, useState } from "react";
import skyPlate from "../../imports/Playground/sky-plate.webp";
import skyTrees from "../../imports/Playground/sky-trees.webp";

/**
 * DriftingSky — a still photograph that behaves like a tripod timelapse.
 *
 * The photo is split into two layers: the star field, which turns about the
 * celestial pole exactly as the real sky does over a fixed camera, and the
 * tree line, which never moves. The silhouettes were matted out of the sky
 * layer, so no seam or bald patch can drift out from behind the branches.
 *
 * SHARPNESS NOTE — why this sweeps rather than spinning a full circle:
 * a complete 360° turn about a pole near the frame edge needs a layer sized to
 * the diameter of that swing, which is 2–3x the viewport. Filling it means
 * upscaling the plate by the same factor, and the sky goes soft. Sweeping a
 * few degrees instead needs a layer only ~30% larger than the viewport, so the
 * plate renders at or below native resolution and stays crisp. The visible
 * motion is identical — real stars move 15°/hour, so nobody watching a landing
 * page ever sees more than a few degrees anyway.
 *
 * Cost: two WebP layers, ~630 KB total, and no video decode.
 */
export interface DriftingSkyProps {
    /** Total degrees of sky travel, centred on rest. 4–10 reads well. */
    sweepDegrees?: number;
    /** Seconds for one pass across the sweep. Larger = slower. */
    driftSeconds?: number;
    /** Seconds for one in-and-out of the gentle scale breath. */
    breathSeconds?: number;
    /** Celestial pole, as fractions of the viewport [x, y]. */
    pole?: [number, number];
    /** Dim the sky so overlaid text stays readable. 0–1. */
    dim?: number;
    /** Hide the foreground tree line and show sky only. */
    showTrees?: boolean;
    /** Spin a true, endless 360°. Sharpness drops — see the note above. */
    fullRotation?: boolean;
    /**
     * Depth on scroll. The sky is effectively at infinity and the trees are a
     * few metres away, so as the page moves the trees should travel much
     * further than the stars — that difference is what reads as distance.
     * 0 disables. 1 is the tuned default.
     */
    parallax?: number;
    className?: string;
}

export function DriftingSky({
    sweepDegrees = 6,
    driftSeconds = 200,
    breathSeconds = 90,
    pole = [0.5, 0.06],
    dim = 0,
    showTrees = true,
    fullRotation = false,
    parallax = 0,
    className = "",
}: DriftingSkyProps) {
    /* Scroll offset, sampled on a rAF so we never lay out on the scroll thread */
    const hostRef = useRef<HTMLDivElement>(null);
    const [scrolled, setScrolled] = useState(0);
    useEffect(() => {
        if (!parallax) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let raf = 0;
        const read = () => {
            raf = 0;
            const el = hostRef.current;
            if (!el) return;
            /* how far this section has scrolled past the top of the window */
            const top = el.getBoundingClientRect().top;
            setScrolled(-top);
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
        read();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, [parallax]);

    /* Stars barely shift; the near foreground travels several times further. */
    const skyShift = scrolled * 0.06 * parallax;
    const treeShift = scrolled * 0.28 * parallax;
    const rawId = useId();
    const id = `sky-${rawId.replace(/:/g, "")}`;
    const [px, py] = pole;
    const half = sweepDegrees / 2;

    /* Full-rotation layer must be a square whose side spans the whole swing:
       2R, where R is the pole-to-farthest-corner distance. Bounding both
       viewport axes by vmax keeps this correct at any aspect ratio. */
    const dx = Math.max(Math.abs(px), Math.abs(1 - px));
    const dy = Math.max(Math.abs(py), Math.abs(1 - py));
    const spinSide = Math.ceil(2 * Math.hypot(dx, dy) * 100);

    const css = fullRotation
        ? `
      #${id} .sky-rotor {
        position:absolute; width:${spinSide}vmax; height:${spinSide}vmax;
        left:calc(${px * 100}% - ${spinSide / 2}vmax);
        top:calc(${py * 100}% - ${spinSide / 2}vmax);
        transform-origin:50% 50%;
        animation:${id}-spin ${driftSeconds * 12}s linear infinite;
        will-change:transform;
      }
      @keyframes ${id}-spin { to { transform: rotate(360deg); } }
    `
        : `
      /* rotate about the pole; the inner layer is oversized about its own
         centre so the sweep can never expose an edge */
      #${id} .sky-rotor {
        position:absolute; inset:0;
        transform-origin:${px * 100}% ${py * 100}%;
        animation:${id}-sweep ${driftSeconds}s ease-in-out infinite alternate;
        will-change:transform;
      }
      @keyframes ${id}-sweep {
        from { transform: rotate(${-half}deg); }
        to   { transform: rotate(${half}deg); }
      }
    `;

    const shared = `
    #${id} .sky-breath {
      width:100%; height:100%;
      background-image:url(${skyPlate});
      background-size:cover; background-position:center;
      transform-origin:50% 50%;
      animation:${id}-breathe ${breathSeconds}s ease-in-out infinite;
      will-change:transform;
    }
    ${fullRotation ? "" : `#${id} .sky-breath { transform: scale(1.3); }`}
    @keyframes ${id}-breathe {
      0%,100% { transform: scale(${fullRotation ? 1 : 1.3}); }
      50%     { transform: scale(${fullRotation ? 1.045 : 1.36}); }
    }
    @media (prefers-reduced-motion: reduce) {
      #${id} .sky-rotor, #${id} .sky-breath { animation:none; }
    }
  `;

    return (
        <div ref={hostRef} id={id}
            className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden>
            <style>{css + shared}</style>

            <div className="sky-rotor" style={parallax ? { translate: `0 ${skyShift}px` } : undefined}>
                <div className="sky-breath" />
            </div>

            {showTrees && (
                <img
                    src={skyTrees}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none"
                    style={parallax ? { translate: `0 ${treeShift}px`, scale: "1.08" } : undefined}
                />
            )}

            {dim > 0 && (
                <div className="absolute inset-0 pointer-events-none"
                    style={{ background: `rgba(4,5,8,${dim})` }} />
            )}
        </div>
    );
}

export default DriftingSky;