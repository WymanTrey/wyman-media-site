"use client"
import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";

interface Props {
    id: string;
    label: string;
    teaser: string;
}

// Keeps a whole niche section on the page (for search engines and anyone who wants it)
// but folded up until someone taps it, so the page stays short.
// Opens on its own when a link points at it or at anything inside it (e.g. /#beauty-spas, /#faq).
const CollapsibleNiche: React.FC<React.PropsWithChildren<Props>> = ({ id, label, teaser, children }) => {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const openForHash = () => {
            const hash = window.location.hash.slice(1);
            if (!hash || !ref.current) return;
            const target = hash === id ? ref.current : ref.current.querySelector(`[id="${CSS.escape(hash)}"]`);
            if (!target) return;
            setOpen(true);
            requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
        };
        // Next.js <Link> changes the hash with pushState (no hashchange event), so also watch link clicks.
        const onClick = (e: MouseEvent) => {
            // The router updates the URL a beat after the click, so check a few times.
            if ((e.target as Element | null)?.closest?.('a[href*="#"]')) [50, 250].forEach((ms) => setTimeout(openForHash, ms));
        };
        openForHash();
        window.addEventListener("hashchange", openForHash);
        window.addEventListener("popstate", openForHash);
        document.addEventListener("click", onClick);
        return () => {
            window.removeEventListener("hashchange", openForHash);
            window.removeEventListener("popstate", openForHash);
            document.removeEventListener("click", onClick);
        };
    }, [id]);

    return (
        <div id={id} ref={ref} className="bg-gray-50 scroll-mt-20">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                className="w-full max-w-7xl mx-auto px-5 py-8 flex flex-col items-center gap-2 text-center"
            >
                <span className="inline-block bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full">
                    {label}
                </span>
                <span className="text-foreground-accent">{teaser}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-primary">
                    {open ? "Hide" : "See your plan"}
                    <FiChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} />
                </span>
            </button>
            <div hidden={!open}>{children}</div>
        </div>
    );
};

export default CollapsibleNiche;
