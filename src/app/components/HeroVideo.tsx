import { useEffect, useRef, useState } from "react";
import heroAv1 from "../../imports/video/hero-sky.av1.mp4";
import heroAv1720 from "../../imports/video/hero-sky-720.av1.mp4";
import heroH264 from "../../imports/video/hero-sky.mp4";
import heroPoster from "../../imports/video/hero-poster.webp";

/**
 * HeroVideo — aurora footage as a landing-page backdrop.
 *
 * LOOP: the source clip's last frame does not match its first, so looping it
 * raw cuts hard every four seconds. It is encoded as a ping-pong (forward,
 * then reversed), which makes the seam mathematically invisible. Aurora has no
 * inherent direction, so the reversal reads as continuous movement.
 *
 * SHARPNESS: a first pass at 468 KB kept only 53% of the source's structural
 * detail and the curtains went soft. These encodes pre-sharpen before
 * compression and use AV1 film-grain synthesis — the grain is described to the
 * decoder and re-created on playback instead of being spent as bitrate, which
 * is what makes the footage read as crisp rather than smoothed.
 *
 * CONTRAST: a flat dim over the whole frame costs the aurora ~45% of both
 * brightness and saturation, which is most of why it looked washed out. Text
 * legibility is bought instead with a directional scrim that is dense only
 * where the copy sits, leaving the rest of the sky at full strength.
 */
export interface HeroVideoProps {
    /**
     * Strength of the scrim behind the text, 0–1. This is a gradient anchored to
     * the side the copy sits on, not a flat wash over the aurora.
     */
    scrim?: number;
    /** Which side the overlaid copy occupies. */
    copySide?: "left" | "right" | "bottom";
    /** A small overall dim, if the footage still overpowers the type. 0–1. */
    dim?: number;
    /** Skip video on small screens and show the poster instead. */
    posterOnMobile?: boolean;
    className?: string;
}

export function HeroVideo({
    scrim = 0.8,
    copySide = "left",
    dim = 0,
    posterOnMobile = false,
    className = "",
}: HeroVideoProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [ready, setReady] = useState(false);
    const [useVideo, setUseVideo] = useState(false);

    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const conn = (navigator as unknown as {
            connection?: { saveData?: boolean; effectiveType?: string };
        }).connection;
        const thrifty =
            conn?.saveData === true ||
            (conn?.effectiveType ? /2g/.test(conn.effectiveType) : false);
        const small = window.matchMedia("(max-width: 767px)").matches;
        setUseVideo(!reduced && !thrifty && !(posterOnMobile && small));
    }, [posterOnMobile]);

    useEffect(() => {
        const v = videoRef.current;
        if (!v || !useVideo) return;
        const attempt = v.play();
        if (attempt && typeof attempt.catch === "function") attempt.catch(() => { });
    }, [useVideo]);

    /* Dense behind the copy, clear over the aurora. */
    const scrimCss =
        copySide === "left"
            ? `linear-gradient(100deg, rgba(6,7,11,${scrim}) 0%, rgba(6,7,11,${scrim * 0.72}) 32%, rgba(6,7,11,${scrim * 0.22}) 58%, rgba(6,7,11,0) 78%)`
            : copySide === "right"
                ? `linear-gradient(260deg, rgba(6,7,11,${scrim}) 0%, rgba(6,7,11,${scrim * 0.72}) 32%, rgba(6,7,11,${scrim * 0.22}) 58%, rgba(6,7,11,0) 78%)`
                : `linear-gradient(to top, rgba(6,7,11,${scrim}) 0%, rgba(6,7,11,${scrim * 0.6}) 30%, rgba(6,7,11,0) 68%)`;

    return (
        <div className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden>
            <img
                src={heroPoster}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
            />

            {useVideo && (
                <video
                    ref={videoRef}
                    poster={heroPoster}
                    muted
                    loop
                    playsInline
                    autoPlay
                    preload="metadata"
                    onCanPlay={() => setReady(true)}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"
                        }`}
                >
                    {/* narrow screens take the lighter cut; AV1 before H.264 everywhere */}
                    <source
                        src={heroAv1720}
                        type='video/mp4; codecs="av01.0.05M.08"'
                        media="(max-width: 1024px)"
                    />
                    <source src={heroAv1} type='video/mp4; codecs="av01.0.05M.08"' />
                    <source src={heroH264} type="video/mp4" />
                </video>
            )}

            {/* directional scrim — legibility without flattening the whole sky */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: scrimCss }}
            />

            {dim > 0 && (
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: `rgba(4,5,8,${dim})` }}
                />
            )}
        </div>
    );
}

export default HeroVideo;