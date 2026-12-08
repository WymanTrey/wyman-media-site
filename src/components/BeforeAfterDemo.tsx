"use client";

import { useEffect, useRef, useState } from "react";

// DEMO ONLY (branch demo/before-after-video). The video is an AI-made
// illustration, not a real client's site. Keep the "Example concept" label.
const VIDEO_SRC = "/demo/before-after.mp4";

const BeforeAfterDemo: React.FC = () => {
    const [missing, setMissing] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    // The 404 can happen before React hydrates, so check once on mount too.
    useEffect(() => {
        if (videoRef.current?.error) setMissing(true);
    }, []);

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-[300px] aspect-[9/16] rounded-3xl bg-[#0a1422] shadow-2xl overflow-hidden">
                {missing ? (
                    <div className="flex h-full items-center justify-center p-6 text-center text-sm text-gray-300">
                        Before → after video goes here (example concept)
                    </div>
                ) : (
                    <video
                        ref={videoRef}
                        src={VIDEO_SRC}
                        className="h-full w-full object-cover"
                        autoPlay
                        muted
                        loop
                        playsInline
                        onError={() => setMissing(true)}
                    />
                )}
            </div>

            <a
                href="/contact"
                className="mt-8 inline-block rounded-full bg-primary px-8 py-3 font-semibold text-white hover:bg-primary-accent"
            >
                Get my free website preview
            </a>
        </div>
    );
};

export default BeforeAfterDemo;
