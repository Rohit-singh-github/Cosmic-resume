import { useState, useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import LandingPage from "./LandingPage";
import App from "./App";

/**
 * Root — decides whether the visitor sees the landing page or the
 * constellation résumé.
 *
 * The choice is reflected in the URL (`/#sky`) so the sky can be linked to
 * directly and the browser's back button behaves the way people expect,
 * rather than dumping them out of the site entirely.
 */
export default function Root() {
    const [inSky, setInSky] = useState(
        () => typeof window !== "undefined" && window.location.hash.startsWith("#sky")
    );

    /* keep state and URL in step, both ways */
    useEffect(() => {
        const sync = () => setInSky(window.location.hash.startsWith("#sky"));
        window.addEventListener("popstate", sync);
        window.addEventListener("hashchange", sync);
        return () => {
            window.removeEventListener("popstate", sync);
            window.removeEventListener("hashchange", sync);
        };
    }, []);

    const enterSky = () => {
        window.history.pushState(null, "", "#sky");
        setInSky(true);
        window.scrollTo(0, 0);
    };

    if (inSky) return (
        <>
            <App />
            <Analytics />
        </>
    );
    return (
        <>
            <LandingPage onEnter={enterSky} />
            <Analytics />
        </>
    );
}