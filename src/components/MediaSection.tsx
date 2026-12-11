import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type ReactNode,
} from "react";

import {
    MapPin,
    CircleAlert,
} from "lucide-react";

import {
    wedding,
    type Section,
} from "../config";

/* =====================================
   TYPES
===================================== */

type MediaSectionProps = {
    section: Section;
    enabled: boolean;
    countdown?: ReactNode;
};

/* =====================================
   MEDIA SECTION COMPONENT
===================================== */

export default function MediaSection({
    section,
    enabled,
    countdown,
}: MediaSectionProps) {
    const sectionRef =
        useRef<HTMLElement>(null);

    const videoRef =
        useRef<HTMLVideoElement>(null);

    const [shouldLoad, setShouldLoad] =
        useState(false);

    const [loaded, setLoaded] =
        useState(false);

    const [failed, setFailed] =
        useState(false);

    /* =====================================
       LAZY LOAD VIDEO
    ===================================== */

    useEffect(() => {
        const element =
            sectionRef.current;

        if (!element || !enabled) return;

        if (!("IntersectionObserver" in window)) {
            setShouldLoad(true);

            return;
        }

        const observer =
            new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setShouldLoad(true);

                        observer.disconnect();
                    }
                },
                {
                    rootMargin: "600px 0px",
                }
            );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [enabled]);

    /* =====================================
       VIDEO PLAYBACK & VISIBILITY
    ===================================== */

    useEffect(() => {
        const element =
            sectionRef.current;

        const video =
            videoRef.current;

        if (!element || !enabled) return;

        let visible = false;

        function updatePlayback() {
            if (!video || failed) return;

            if (visible && !document.hidden) {
                void video.play().catch(() => {
                    // Autoplay dapat dibatasi browser.
                });
            } else {
                video.pause();
            }
        }

        if (!("IntersectionObserver" in window)) {
            visible = true;

            element.classList.add("entered");

            updatePlayback();

            return () => {
                video?.pause();
            };
        }

        const observer =
            new IntersectionObserver(
                ([entry]) => {
                    visible =
                        entry.isIntersecting &&
                        entry.intersectionRatio >= 0.2;

                    if (visible) {
                        element.classList.add("entered");
                    }

                    updatePlayback();
                },
                {
                    threshold: [0, 0.2, 0.6],
                }
            );

        observer.observe(element);

        document.addEventListener(
            "visibilitychange",
            updatePlayback
        );

        return () => {
            observer.disconnect();

            video?.pause();

            document.removeEventListener(
                "visibilitychange",
                updatePlayback
            );
        };
    }, [enabled, shouldLoad, failed]);

    /* =====================================
       OVERLAY CONFIGURATION
    ===================================== */

    const position =
        section.overlayPosition;

    const overlayStyle: CSSProperties = {
        left: `${position?.x ?? 50}%`,

        top: `${position?.y ?? 75}%`,

        width: `${position?.width ?? 70}%`,
    };

    const mapsUrl =
        section.mapsUrl ||
        wedding.event.reception.mapsUrl ||
        wedding.event.akad.mapsUrl;

    /* =====================================
       RENDER
    ===================================== */

    return (
        <section
            ref={sectionRef}
            id={section.id}
            className="media-section"
            aria-label={section.label}
            style={{
                backgroundImage:
                    section.background
                        ? `url("${section.background}")`
                        : undefined,
            }}
        >
            <div className="media-wrapper">

                {/* VIDEO LOADING */}

                {!loaded && !failed && (
                    <div className="video-loading">
                        <div className="loading-spinner" />
                    </div>
                )}

                {/* VIDEO ASSET */}

                {shouldLoad && !failed && (
                    <video
                        ref={videoRef}
                        src={section.video}
                        className={
                            `media-video ${loaded
                                ? "video-ready"
                                : ""
                            }`
                        }
                        muted
                        loop
                        playsInline
                        preload="auto"
                        disablePictureInPicture
                        disableRemotePlayback
                        aria-hidden="true"
                        onLoadedData={() => {
                            setLoaded(true);
                        }}
                        onError={() => {
                            setFailed(true);
                        }}
                    />
                )}

                {/* =====================================
                    VIDEO FALLBACK
                ===================================== */}

                {failed && (
                    <div className="video-error">
                        <CircleAlert size={26} />

                        <h2>{section.label}</h2>

                        {section.id === "home" && (
                            <>
                                <p>QS. Ar-Rum: 21</p>

                                <p>
                                    Dan di antara tanda-tanda
                                    kekuasaan-Nya ialah Dia
                                    menciptakan untukmu pasangan
                                    hidup agar kamu merasa tenteram
                                    kepadanya.
                                </p>

                                <h2>{wedding.couple}</h2>
                            </>
                        )}

                        {section.id === "couple" && (
                            <>
                                <h2>
                                    {wedding.bride.name}
                                </h2>

                                <p>
                                    {wedding.bride.description}
                                </p>

                                <p>
                                    {wedding.bride.parents}
                                </p>

                                <h2>&amp;</h2>

                                <h2>
                                    {wedding.groom.name}
                                </h2>

                                <p>
                                    {wedding.groom.description}
                                </p>

                                <p>
                                    {wedding.groom.parents}
                                </p>
                            </>
                        )}

                        {section.id === "event" && (
                            <>
                                {wedding.event.akad.enabled && (
                                    <>
                                        <h2>Akad Nikah</h2>

                                        <p>
                                            {wedding.event.akad.date}
                                        </p>

                                        <p>
                                            {wedding.event.akad.time}
                                        </p>
                                    </>
                                )}

                                {wedding.event.reception.enabled && (
                                    <>
                                        <h2>
                                            Resepsi Pernikahan
                                        </h2>

                                        <p>
                                            {wedding.event.reception.date}
                                        </p>

                                        <p>
                                            {wedding.event.reception.time}
                                        </p>
                                    </>
                                )}
                            </>
                        )}

                        {section.id === "location" && (
                            <>
                                <h2>
                                    {wedding.event.reception.venue}
                                </h2>

                                <p>
                                    {wedding.event.reception.address}
                                </p>
                            </>
                        )}

                        {section.id === "closing" && (
                            <>
                                <p>
                                    Merupakan suatu kehormatan
                                    dan kebahagiaan bagi kami
                                    apabila Anda berkenan hadir
                                    dan memberikan doa restu.
                                </p>

                                <h2>{wedding.couple}</h2>
                            </>
                        )}
                    </div>
                )}

                {/* =====================================
                    COUNTDOWN OVERLAY
                ===================================== */}

                {section.overlay === "countdown" && (
                    <div
                        className={
                            `media-overlay ${failed
                                ? "overlay-fallback"
                                : ""
                            }`
                        }
                        style={overlayStyle}
                    >
                        {countdown}
                    </div>
                )}

                {/* =====================================
                    GOOGLE MAPS OVERLAY
                ===================================== */}

                {section.overlay === "maps" && mapsUrl && (
                    <div
                        className={
                            `media-overlay ${failed
                                ? "overlay-fallback"
                                : ""
                            }`
                        }
                        style={overlayStyle}
                    >
                        <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="maps-button"
                        >
                            <MapPin size={17} />

                            {section.mapsButtonText ||
                                "Lihat Lokasi"}
                        </a>
                    </div>
                )}

            </div>
        </section>
    );
}