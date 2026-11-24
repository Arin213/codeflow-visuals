import type { CSSProperties } from "react";
import { AbsoluteFill } from "remotion";

/* ==================================================================
 * 📦 PUBLISH KIT ART — rendered by Remotion, zero external cost
 *
 * Six still compositions (each 1 frame long):
 *   ChannelBanner      2560×1440 — YouTube channel art (safe band
 *                      1546×423 centered — all text inside it)
 *   ThumbFunctionExec  1280×720  — Video #1 thumbnail
 *   ThumbEventLoop     1280×720  — Video #2 thumbnail
 *   ThumbAsyncAwait    1280×720  — Video #3 thumbnail
 *   ProfileMark        800×800   — channel profile picture
 *   VideoWatermark     150×150   — transparent video watermark (CF)
 *
 * Style: the same sketchnote language as the videos — milk-tea aged
 * paper, ink borders, wobbly sheets, marker palette.
 * Render with:
 *   npx remotion still src/index.ts ChannelBanner publish/youtube/banner.png --frame=0
 * ================================================================== */

const INK = "#2F2A26";
const BLUE = "#2B6CB0";
const AMBER = "#D97706";
const GREEN = "#2F855A";
const RED = "#B3392B";
const HAND = '"Segoe Print", "Comic Sans MS", cursive';
const MONO = '"Consolas", monospace';

const paperBackground =
    `radial-gradient(rgba(47,42,38,0.06) 1.2px, transparent 1.4px) 0 0 / 26px 26px,` +
    `radial-gradient(620px 420px at 10% 6%, rgba(150,104,56,0.10), transparent 70%),` +
    `radial-gradient(800px 620px at 94% 96%, rgba(150,104,56,0.13), transparent 72%),` +
    `radial-gradient(520px 360px at 88% 10%, rgba(150,104,56,0.07), transparent 70%),` +
    `radial-gradient(700px 500px at 4% 90%, rgba(150,104,56,0.09), transparent 70%),` +
    `linear-gradient(165deg, #F4E7C8 0%, #F1E2BD 45%, #EAD5A6 100%)`;

const sheetBase = (w: number): CSSProperties => ({
    background: "#FFFFFF",
    border: `3px solid ${INK}`,
    borderRadius: "22px 10px 18px 12px / 12px 18px 10px 22px",
    boxShadow: `${w * 0.006}px ${w * 0.008}px 0 rgba(47,42,38,0.14)`,
});

const ChunkyLabel: React.FC<{
    children: string;
    fontSize: number;
    color?: string;
    underline?: boolean;
}> = ({ children, fontSize, color = INK, underline = false }) => (
    <div style={{ position: "relative", display: "inline-block" }}>
        <span
            style={{
                fontFamily: HAND,
                fontWeight: 700,
                fontSize,
                lineHeight: 1.16,
                color,
                letterSpacing: 1,
            }}
        >
            {children}
        </span>
        {underline && (
            <div
                style={{
                    position: "absolute",
                    left: "-2%",
                    bottom: -fontSize * 0.12,
                    width: "104%",
                    height: fontSize * 0.14,
                    borderRadius: fontSize * 0.08,
                    background: "rgba(246,196,84,0.55)",
                    transform: "skewX(-14deg) rotate(-0.6deg)",
                }}
            />
        )}
    </div>
);

/* ---------------- banner doodles (pure SVG ink strokes) ---------------- */

const StackDoodle: React.FC<{
    width: number;
    labels: { text: string; tone?: "blue" | "amber" | "slate" }[];
}> = ({ width, labels }) => {
    const n = labels.length;
    const boxH = width * 0.17;
    return (
        <div
            style={{
                position: "relative",
                width: width,
                height: boxH * n + (boxH * 0.4),
            }}
        >
            {labels.map((row, i) => {
                // first label = top of the stack (most recent frame)
                const top = i * boxH * 1.02;
                const tone = row.tone ?? "slate";
                const palette =
                    tone === "blue"
                        ? { bg: "#E3EFF9", border: BLUE, color: "#1E4E79" }
                        : tone === "amber"
                          ? { bg: "#FDF3D0", border: AMBER, color: "#8C4A03" }
                          : { bg: "#FFFFFF", border: INK, color: "#8A8378" };
                return (
                    <div
                        key={i}
                        style={{
                            ...sheetBase(width),
                            position: "absolute",
                            top,
                            left: 0,
                            width,
                            height: boxH,
                            display: "grid",
                            placeItems: "center",
                            fontFamily: MONO,
                            fontWeight: 700,
                            fontSize: width * 0.075,
                            color: palette.color,
                            background: palette.bg,
                            borderColor: palette.border,
                        }}
                    >
                        {row.text}
                    </div>
                );
            })}
        </div>
    );
};

const SLATE_TEXT = () => "#8A8378";

const HookCardDoodle: React.FC<{ scale: number }> = ({ scale }) => (
    <div style={{ position: "relative", width: 340 * scale, height: 200 * scale }}>
        {/* J-hook + cable */}
        <svg
            viewBox="0 0 200 220"
            style={{
                position: "absolute",
                left: 130 * scale,
                top: -46 * scale,
                width: 90 * scale,
                height: 120 * scale,
                overflow: "visible",
            }}
        >
            <path
                d="M 60 -90 C 58 -40, 62 -10, 60 40"
                stroke={INK}
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
            />
            <path
                d="M 60 40 L 60 78 A 21 21 0 1 1 39 78 L 39 62"
                stroke={INK}
                strokeWidth="13"
                fill="none"
                strokeLinecap="round"
            />
        </svg>
        {/* ring handle */}
        <div
            style={{
                position: "absolute",
                left: 150 * scale,
                top: -12 * scale,
                width: 28 * scale,
                height: 28 * scale,
                borderRadius: "50%",
                border: `4px solid ${INK}`,
                background: "#F4E7C8",
            }}
        />
        {/* card */}
        <div
            style={{
                ...sheetBase(400),
                position: "absolute",
                left: 0,
                top: 16 * scale,
                width: 330 * scale,
                height: 130 * scale,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                transform: "rotate(-1.5deg)",
                transformOrigin: "50% 0%",
            }}
        >
            <div
                style={{
                    fontFamily: MONO,
                    fontWeight: 700,
                    fontSize: 44 * scale,
                    color: INK,
                }}
            >
                showData()
            </div>
            <div
                style={{
                    fontFamily: HAND,
                    fontWeight: 700,
                    fontSize: 22 * scale,
                    color: "#6B6357",
                }}
            >
                <span style={{ color: AMBER }}>await</span> getData()
            </div>
        </div>
    </div>
);

/* ================================================================ */

export const ChannelBanner: React.FC = () => (
    <AbsoluteFill style={{ background: paperBackground }}>
        {/* faint sketches outside the safe band (TV-visible zone only) */}
        <svg viewBox="0 0 2560 1440" style={{ position: "absolute", inset: 0 }}>
            <g opacity="0.14" stroke={INK} fill="none" strokeLinecap="round">
                <text
                    x="220" y="330" fontSize="60" fontFamily={MONO}
                    fontWeight="700" fill={INK} stroke="none"
                >
                    async
                </text>
                <text
                    x="2250" y="340" fontSize="52" fontFamily={MONO}
                    fontWeight="700" fill={INK} stroke="none"
                >
                    {"{ }"}
                </text>
                <text
                    x="300" y="1240" fontSize="52" fontFamily={MONO}
                    fontWeight="700" fill={INK} stroke="none"
                >
                    await
                </text>
                <circle cx="2250" cy="1200" r="46" strokeWidth="5" />
                <path d="M 2250 1154 L 2250 1180" strokeWidth="4" />
                <text
                    x="2110" y="1262" fontSize="30" fontFamily={MONO}
                    fontWeight="700" fill={SLATE_TEXT()} stroke="none"
                >
                    loop
                </text>
            </g>

            {/* dashed red thread connecting the two doodles under the headline */}
            <path
                d="M 660 972 C 950 1030, 1600 1030, 1890 968"
                stroke={RED}
                strokeWidth="6"
                strokeDasharray="20 13"
                fill="none"
                opacity="0.75"
            />
        </svg>

        {/* left doodle: mini call stack */}
        <div style={{ position: "absolute", left: 560, top: 742 }}>
            <StackDoodle
                width={290}
                labels={[
                    { text: "showData()", tone: "blue" },
                    { text: "global" },
                    { text: "global" },
                ]}
            />
        </div>

        {/* right doodle: hook catching the card */}
        <div style={{ position: "absolute", left: 1730, top: 762 }}>
            <HookCardDoodle scale={0.86} />
        </div>

        {/* headline — strictly inside the 1546×423 safe band */}
        <div
            style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 560,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            <ChunkyLabel fontSize={148}>CodeFlow Visuals</ChunkyLabel>
            <div
                style={{
                    marginTop: 34,
                    fontFamily: HAND,
                    fontWeight: 700,
                    fontSize: 56,
                    color: "#5C5347",
                }}
            >
                Complex code. Clear visuals.
            </div>
        </div>
    </AbsoluteFill>
);

/* ---------------- profile picture (800×800) + video watermark (150×150) ---------------- */

/* "CF" monogram: same hand-drawn card language; content is centered so
 * YouTube's circular masks (profile picture, watermark) never clip it. */
const CFMonogram: React.FC<{ size: number }> = ({ size }) => (
    <div
        style={{
            ...sheetBase(size * 0.6),
            width: size * 0.6,
            height: size * 0.6,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `rotate(-2deg)`,
            position: "relative",
        }}
    >
        <span style={{ fontFamily: HAND, fontWeight: 700, fontSize: size * 0.27, color: INK, lineHeight: 1 }}>
            C
        </span>
        <span style={{ fontFamily: HAND, fontWeight: 700, fontSize: size * 0.27, color: BLUE, lineHeight: 1, marginLeft: size * 0.01 }}>
            F
        </span>
        {/* dashed red swash under the letters */}
        <svg
            viewBox="0 0 100 24"
            style={{
                position: "absolute",
                left: size * 0.13,
                bottom: size * 0.075,
                width: size * 0.34,
                height: size * 0.082,
                overflow: "visible",
            }}
        >
            <path
                d="M 3 8 C 22 20, 70 22, 96 7"
                stroke={RED}
                strokeWidth="4"
                strokeDasharray="7 5"
                fill="none"
                strokeLinecap="round"
                opacity="0.85"
            />
        </svg>
    </div>
);

export const ProfileMark: React.FC = () => (
    <AbsoluteFill style={{ background: paperBackground }}>
        {/* faint doodles in the corners (outside the circular mask) */}
        <svg viewBox="0 0 800 800" style={{ position: "absolute", inset: 0 }}>
            <g opacity="0.30" strokeLinecap="round" fill="none">
                <text x="86" y="122" fontSize="54" fontFamily={MONO} fontWeight="700" fill={INK} stroke="none">
                    {"{ }"}
                </text>
                <text x="560" y="742" fontSize="46" fontFamily={MONO} fontWeight="700" fill={INK} stroke="none">
                    await
                </text>
                <circle cx="672" cy="118" r="38" stroke={AMBER} strokeWidth="7" />
                <path d="M 672 80 L 672 96" stroke={AMBER} strokeWidth="5" />
            </g>
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
            <CFMonogram size={800} />
        </div>
    </AbsoluteFill>
);

/* Transparent PNG, ink letters with a white halo — legible on both the
 * milk-tea paper scenes and the dark runtime scenes. */
export const VideoWatermark: React.FC = () => (
    <AbsoluteFill style={{ background: "transparent", display: "grid", placeItems: "center" }}>
        <div
            style={{
                display: "flex",
                alignItems: "baseline",
                transform: "rotate(-4deg)",
                filter: "drop-shadow(0 1px 0 rgba(0,0,0,0.25))",
            }}
        >
            <span
                style={{
                    fontFamily: HAND,
                    fontWeight: 700,
                    fontSize: 74,
                    lineHeight: 1,
                    color: INK,
                    textShadow:
                        "-2px -2px 0 #fff, 2px -2px 0 #fff, -2px 2px 0 #fff, 2px 2px 0 #fff, 0 2px 0 #fff, 0 -2px 0 #fff",
                }}
            >
                C
            </span>
            <span
                style={{
                    fontFamily: HAND,
                    fontWeight: 700,
                    fontSize: 74,
                    lineHeight: 1,
                    color: BLUE,
                    marginLeft: 2,
                    textShadow:
                        "-2px -2px 0 #fff, 2px -2px 0 #fff, -2px 2px 0 #fff, 2px 2px 0 #fff, 0 2px 0 #fff, 0 -2px 0 #fff",
                }}
            >
                F
            </span>
        </div>
        <svg viewBox="0 0 100 20" style={{ position: "absolute", left: 24, bottom: 26, width: 56, height: 12 }}>
            <path
                d="M 4 6 C 22 18, 70 19, 96 5"
                stroke={RED}
                strokeWidth="4"
                strokeDasharray="7 5"
                fill="none"
                strokeLinecap="round"
                opacity="0.85"
            />
        </svg>
    </AbsoluteFill>
);

/* ---------------- thumbnails (1280×720) ---------------- */

const ArrowThread: React.FC<{
    d: string;
    width?: number;
}> = ({ d, width = 6 }) => (
    <path
        d={d}
        stroke={RED}
        strokeWidth={width}
        strokeDasharray="18 12"
        fill="none"
        strokeLinecap="round"
        opacity="0.8"
    />
);

export const ThumbFunctionExec: React.FC = () => (
    <AbsoluteFill style={{ background: paperBackground, padding: 46 }}>
        {/* big three-line headline (78px so line 1 clears the code sheet) */}
        <div style={{ position: "absolute", left: 56, top: 92, display: "flex", flexDirection: "column", gap: 10 }}>
            <ChunkyLabel fontSize={78} underline>
                How JavaScript
            </ChunkyLabel>
            <ChunkyLabel fontSize={78} underline>
                runs your
            </ChunkyLabel>
            <ChunkyLabel fontSize={78} color={BLUE} underline>
                FUNCTION
            </ChunkyLabel>
        </div>

        {/* code sheet */}
        <div
            style={{
                ...sheetBase(400),
                position: "absolute",
                right: 56,
                top: 96,
                width: 430,
                padding: "24px 26px",
                transform: "rotate(1.2deg)",
                fontFamily: MONO,
                fontWeight: 700,
                fontSize: 34,
                color: INK,
            }}
        >
            <div style={{ whiteSpace: "pre" }}>{`calculateTotal(
  100, 3);`}</div>
            <div style={{ marginTop: 12, color: GREEN, fontSize: 32 }}>
                ⇒ returns 300
            </div>
        </div>

        {/* execution thread down to the stack doodle */}
        <svg viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <ArrowThread d="M 950 300 C 900 420, 560 500, 330 556" />
            <path d="M 352 542 L 330 556 L 356 570" fill="none" stroke={RED} strokeWidth="8" strokeLinecap="round" />
        </svg>
        <div style={{ position: "absolute", left: 96, top: 500 }}>
            <StackDoodle
                width={310}
                labels={[
                    { text: "calculateTotal()", tone: "blue" },
                    { text: "global" },
                    { text: "global" },
                ]}
            />
        </div>

        {/* series stamp */}
        <div
            style={{
                position: "absolute",
                right: 52,
                bottom: 44,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 40,
                color: INK,
                transform: "rotate(-1.4deg)",
                background: "rgba(253,243,208,0.92)",
                border: `3px solid ${INK}`,
                borderRadius: "16px 8px 14px 9px / 9px 14px 8px 16px",
                padding: "10px 26px",
            }}
        >
            JavaScript · Visualized
        </div>
    </AbsoluteFill>
);

export const ThumbEventLoop: React.FC = () => (
    <AbsoluteFill style={{ background: paperBackground, padding: 46 }}>
        {/* headline */}
        <div
            style={{
                position: "absolute",
                left: 56,
                top: 66,
                display: "flex",
                flexDirection: "column",
                gap: 14,
            }}
        >
            <div
                style={{
                    ...sheetBase(400),
                    display: "inline-block",
                    padding: "14px 28px",
                    transform: "rotate(-1deg)",
                    fontFamily: MONO,
                    fontWeight: 700,
                    fontSize: 52,
                    color: INK,
                    alignSelf: "flex-start",
                }}
            >
                setTimeout(fn, 0)
            </div>
            <ChunkyLabel fontSize={100} underline>
                will NEVER go
            </ChunkyLabel>
            <ChunkyLabel fontSize={100} color={RED}>
                FIRST!
            </ChunkyLabel>
        </div>

        {/* event loop ring + timer chip + stack */}
        <svg viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {/* loop hub (raised so it clears the stamp) */}
            <circle cx="1010" cy="446" r="112" stroke={INK} strokeWidth="10" fill="#FFFFFF" />
            <path d="M 1010 334 A 112 112 0 0 1 1122 446" fill="none" stroke={AMBER} strokeWidth="12" strokeLinecap="round" />
            <path d="M 1122 446 L 1099 433 M 1122 446 L 1133 467" fill="none" stroke={AMBER} strokeWidth="8" strokeLinecap="round" />
            <text
                x="1010" y="440" textAnchor="middle" fontFamily={HAND}
                fontWeight="700" fontSize="44" fill={INK}
            >
                event
            </text>
            <text
                x="1010" y="490" textAnchor="middle" fontFamily={HAND}
                fontWeight="700" fontSize="44" fill={INK}
            >
                loop
            </text>
            {/* travelling timer chip */}
            <rect
                x="618" y="430" width="150" height="48" rx="12"
                fill="#E3EFF9" stroke={BLUE} strokeWidth="6"
            />
            <text
                x="693" y="464" textAnchor="middle" fontFamily={MONO}
                fontWeight="700" fontSize="30" fill="#1E4E79"
            >
                timer
            </text>
            <ArrowThread d="M 772 454 C 830 410, 870 392, 902 378" width={5} />
        </svg>
        <div style={{ position: "absolute", left: 96, top: 508 }}>
            <StackDoodle
                width={300}
                labels={[
                    { text: "setTimeout", tone: "amber" },
                    { text: 'log("Start")' },
                    { text: 'log("End")' },
                ]}
            />
        </div>

        <div
            style={{
                position: "absolute",
                right: 44,
                bottom: 26,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 36,
                color: INK,
                transform: "rotate(-1.2deg)",
                background: "rgba(253,243,208,0.92)",
                border: `3px solid ${INK}`,
                borderRadius: "16px 8px 14px 9px / 9px 14px 8px 16px",
                padding: "8px 22px",
            }}
        >
            JavaScript · Visualized
        </div>
    </AbsoluteFill>
);

export const ThumbAsyncAwait: React.FC = () => (
    <AbsoluteFill style={{ background: paperBackground, padding: 46 }}>
        {/* headline */}
        <div
            style={{
                position: "absolute",
                left: 60,
                top: 70,
                display: "flex",
                flexDirection: "column",
                gap: 8,
            }}
        >
            <div style={{ position: "relative", alignSelf: "flex-start" }}>
                <ChunkyLabel fontSize={128} color={AMBER}>
                    await
                </ChunkyLabel>
            </div>
            <ChunkyLabel fontSize={84} underline>
                and JavaScript
            </ChunkyLabel>
            <ChunkyLabel fontSize={84} color={RED}>
                hangs it!
            </ChunkyLabel>
        </div>

        {/* hand-drawn amber circle around "await" */}
        <svg
            viewBox="0 0 1280 720"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
            <path
                d="M 54 96 C 90 34, 250 22, 372 40 C 470 54, 448 158, 300 168 C 170 176, 66 172, 58 130"
                fill="none"
                stroke={AMBER}
                strokeWidth="9"
                strokeLinecap="round"
                opacity="0.85"
            />
            {/* dashed thread from call card to hook card */}
            <ArrowThread d="M 700 560 C 640 590, 520 600, 420 592" width={5} />
        </svg>

        {/* hook + hanging card, right side */}
        <div style={{ position: "absolute", left: 858, top: 168 }}>
            <HookCardDoodle scale={1.05} />
        </div>

        {/* console truth sheet bottom-left */}
        <div
            style={{
                ...sheetBase(400),
                position: "absolute",
                left: 74,
                top: 428,
                width: 400,
                padding: "16px 24px",
                transform: "rotate(-1.2deg)",
                fontFamily: MONO,
                fontWeight: 700,
                fontSize: 34,
            }}
        >
            <div style={{ color: BLUE }}>{"console.log(\"A\")"}</div>
            <div style={{ color: BLUE }}>{"console.log(\"C\")"}</div>
            <div style={{ color: GREEN }}>{"console.log(\"B\")"}</div>
            <div
                style={{
                    marginTop: 8,
                    fontFamily: HAND,
                    fontWeight: 700,
                    fontSize: 28,
                    color: "#6B6357",
                }}
            >
                that order — every time!
            </div>
        </div>

        <div
            style={{
                position: "absolute",
                right: 52,
                bottom: 40,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 40,
                color: INK,
                transform: "rotate(-1.3deg)",
                background: "rgba(253,243,208,0.92)",
                border: `3px solid ${INK}`,
                borderRadius: "16px 8px 14px 9px / 9px 14px 8px 16px",
                padding: "10px 26px",
            }}
        >
            JavaScript · Visualized
        </div>
    </AbsoluteFill>
);

/* ==================================================================
 * VIDEO #4 THUMBNAIL — "callback hell → await"
 *
 * Reads at 320px wide: two huge words, two shapes, one arrow. No
 * code, no caption — the pyramid and the staircase carry the story.
 * ================================================================== */

const ThumbPyramid: React.FC<{ x: number; y: number; scale: number }> = ({
    x,
    y,
    scale,
}) => (
    <div
        style={{
            position: "absolute",
            left: x,
            top: y,
            transform: `scale(${scale})`,
            transformOrigin: "0 0",
        }}
    >
        {["getUser", "getPosts", "getComments", "done"].map((label, i) => (
            <div
                key={label}
                style={{
                    marginLeft: i * 26,
                    marginTop: i === 0 ? 0 : 10,
                    width: 340 - i * 26,
                    height: 52,
                    border: `4px solid ${i === 3 ? RED : BLUE}`,
                    background: i === 3 ? "#FBE9E6" : "#FFFFFF",
                    borderRadius: "12px 6px 10px 7px / 7px 10px 6px 12px",
                    boxShadow: "4px 5px 0 rgba(47,42,38,0.12)",
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 16,
                    fontFamily: MONO,
                    fontWeight: 700,
                    fontSize: 26,
                    color: INK,
                }}
            >
                {label}
            </div>
        ))}
    </div>
);

const ThumbStair: React.FC<{ x: number; y: number; scale: number }> = ({
    x,
    y,
    scale,
}) => (
    <div
        style={{
            position: "absolute",
            left: x,
            top: y,
            transform: `scale(${scale})`,
            transformOrigin: "0 0",
        }}
    >
        {["await user", "await posts", "await comments", "return"].map((label, i) => (
            <div
                key={label}
                style={{
                    marginLeft: i * 30,
                    marginTop: i === 0 ? 0 : 9,
                    width: 310 - i * 22,
                    height: 48,
                    border: `4px solid ${AMBER}`,
                    background: "#FFFFFF",
                    borderRadius: "11px 6px 9px 7px / 7px 9px 6px 11px",
                    boxShadow: "4px 5px 0 rgba(47,42,38,0.12)",
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 16,
                    fontFamily: MONO,
                    fontWeight: 700,
                    fontSize: 23,
                    color: INK,
                }}
            >
                {label}
            </div>
        ))}
    </div>
);

export const ThumbEvolution: React.FC = () => (
    <AbsoluteFill style={{ background: paperBackground, overflow: "hidden" }}>
        {/* kicker */}
        <div
            style={{
                position: "absolute",
                left: 58,
                top: 40,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 30,
                letterSpacing: 1,
                color: "#6B6357",
            }}
        >
            async — the evolution
        </div>

        {/* ① callbacks */}
        <div style={{ position: "absolute", left: 58, top: 86 }}>
            <ChunkyLabel fontSize={112} color={RED}>
                callback
            </ChunkyLabel>
        </div>
        <div style={{ position: "absolute", left: 58, top: 214 }}>
            <ChunkyLabel fontSize={112} color={RED} underline>
                hell
            </ChunkyLabel>
        </div>

        <ThumbPyramid x={74} y={392} scale={0.94} />

        {/* "no" badge at the pyramid's shoulder */}
        <div
            style={{
                position: "absolute",
                left: 358,
                top: 372,
                width: 62,
                height: 62,
                borderRadius: "50%",
                background: "#FBE9E6",
                border: `4px solid ${RED}`,
                display: "grid",
                placeItems: "center",
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 40,
                color: RED,
                transform: "rotate(-8deg)",
            }}
        >
            ✗
        </div>

        {/* arrow */}
        <div
            style={{
                position: "absolute",
                left: 462,
                top: 356,
                width: 250,
                height: 96,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
            }}
        >
            <svg viewBox="0 0 250 56" style={{ width: 250, height: 56 }}>
                <path
                    d="M 8 28 L 216 28 M 192 10 L 224 28 L 192 46"
                    fill="none"
                    stroke={INK}
                    strokeWidth={9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <div
                style={{
                    fontFamily: HAND,
                    fontWeight: 700,
                    fontSize: 30,
                    color: "#6B6357",
                    transform: "rotate(-2deg)",
                }}
            >
                then
            </div>
        </div>

        {/* ② async/await */}
        <div style={{ position: "absolute", left: 742, top: 84 }}>
            <ChunkyLabel fontSize={136} color={AMBER}>
                await
            </ChunkyLabel>
        </div>

        {/* hand-drawn amber circle around await */}
        <svg
            viewBox="0 0 1280 720"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
            <path
                d="M 736 96 C 770 40, 990 26, 1122 52 C 1218 70, 1200 186, 1052 200 C 918 212, 760 210, 742 152 C 734 124, 740 110, 748 100"
                fill="none"
                stroke={AMBER}
                strokeWidth={8}
                strokeLinecap="round"
                opacity="0.8"
            />
        </svg>

        <ThumbStair x={790} y={312} scale={1.0} />

        {/* payoff strip */}
        <div
            style={{
                position: "absolute",
                right: 54,
                bottom: 40,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 34,
                color: INK,
                transform: "rotate(-1.2deg)",
                background: "rgba(253,243,208,0.94)",
                border: `3px solid ${INK}`,
                borderRadius: "16px 8px 14px 9px / 9px 14px 8px 16px",
                padding: "8px 24px",
            }}
        >
            same idea, rearranged
        </div>

        {/* framing line */}
        <div
            style={{
                position: "absolute",
                left: 58,
                bottom: 44,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 30,
                color: "#6B6357",
                transform: "rotate(-0.6deg)",
            }}
        >
            three eras. one problem.
        </div>
    </AbsoluteFill>
);

/* ---------------- Video #5 — Scope & Closures thumbnail ---------------- */

export const ThumbScope: React.FC = () => (
    <AbsoluteFill style={{ background: paperBackground, overflow: "hidden" }}>
        {/* kicker */}
        <div
            style={{
                position: "absolute",
                left: 58,
                top: 40,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 30,
                letterSpacing: 1,
                color: "#6B6357",
            }}
        >
            scope &amp; closures
        </div>

        {/* ① scope */}
        <div style={{ position: "absolute", left: 58, top: 96 }}>
            <ChunkyLabel fontSize={118} color={BLUE} underline>
                scope
            </ChunkyLabel>
        </div>
        <div
            style={{
                position: "absolute",
                left: 64,
                top: 236,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 32,
                color: "#6B6357",
                transform: "rotate(-1.5deg)",
            }}
        >
            where variables live
        </div>

        {/* orbit-chain doodle under "scope" */}
        <svg
            viewBox="0 0 420 240"
            style={{ position: "absolute", left: 44, top: 320, width: 420, height: 240 }}
        >
            <ellipse cx={210} cy={200} rx={190} ry={34} fill="none" stroke={INK} strokeWidth="4" opacity={0.75} />
            <ellipse cx={210} cy={150} rx={130} ry={26} fill="none" stroke={INK} strokeWidth="4" strokeDasharray="10 9" opacity={0.65} />
            <ellipse cx={210} cy={110} rx={75} ry={19} fill="none" stroke={INK} strokeWidth="4" opacity={0.8} />
            <path d="M 210 118 L 210 66 M 196 80 L 210 62 L 224 80" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {[
            { t: "country", x: 300, y: 380, c: BLUE },
            { t: "city", x: 210, y: 470, c: GREEN },
            { t: "street", x: 130, y: 545, c: RED },
        ].map((o) => (
            <div
                key={o.t}
                style={{
                    position: "absolute",
                    left: o.x,
                    top: o.y,
                    fontFamily: MONO,
                    fontWeight: 700,
                    fontSize: 25,
                    color: o.c,
                    background: "#FFFFFF",
                    border: `4px solid ${o.c}`,
                    borderRadius: "999px",
                    padding: "4px 18px",
                    boxShadow: "4px 5px 0 rgba(47,42,38,0.14)",
                    transform: "rotate(-3deg)",
                }}
            >
                {o.t}
            </div>
        ))}

        {/* hand-drawn arrow */}
        <div
            style={{
                position: "absolute",
                left: 470,
                top: 300,
                width: 250,
                height: 96,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
            }}
        >
            <svg viewBox="0 0 250 56" style={{ width: 250, height: 56 }}>
                <path
                    d="M 8 28 C 90 18, 160 38, 216 28 M 192 10 L 224 28 L 192 46"
                    fill="none"
                    stroke={INK}
                    strokeWidth={9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <div
                style={{
                    fontFamily: HAND,
                    fontWeight: 700,
                    fontSize: 30,
                    color: "#6B6357",
                    transform: "rotate(-2deg)",
                }}
            >
                but also
            </div>
        </div>

        {/* ② closure */}
        <div style={{ position: "absolute", left: 742, top: 96 }}>
            <ChunkyLabel fontSize={104} color={AMBER} underline>
                closure
            </ChunkyLabel>
        </div>
        <div
            style={{
                position: "absolute",
                left: 748,
                top: 224,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 32,
                color: "#6B6357",
                transform: "rotate(1deg)",
            }}
        >
            it keeps what it found
        </div>

        {/* scrap note: the counter */}
        <div
            style={{
                position: "absolute",
                left: 742,
                top: 300,
                width: 470,
                height: 250,
                ...sheetBase(470),
                padding: "18px 24px",
                transform: "rotate(1.2deg)",
            }}
        >
            <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 27, color: "#6B6357" }}>
                outer is done… but
            </div>
            <div
                style={{
                    fontFamily: MONO,
                    fontWeight: 700,
                    fontSize: 44,
                    color: INK,
                    marginTop: 10,
                }}
            >
                {"{ count }"}
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 40, color: GREEN, marginTop: 12, letterSpacing: 4 }}>
                1 · 2 · 3
            </div>
        </div>

        {/* "still there!" badge on the scrap */}
        <div
            style={{
                position: "absolute",
                left: 1052,
                top: 486,
                padding: "8px 20px",
                background: "#FBE9E6",
                border: `5px solid ${RED}`,
                borderRadius: "18px 8px 14px 9px / 9px 14px 8px 18px",
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 36,
                color: RED,
                transform: "rotate(-7deg)",
                boxShadow: "5px 6px 0 rgba(47,42,38,0.14)",
            }}
        >
            still there!
        </div>

        {/* bottom tagline */}
        <div
            style={{
                position: "absolute",
                left: 58,
                bottom: 26,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 28,
                color: "#6B6357",
            }}
        >
            the idea react is built on.
        </div>
    </AbsoluteFill>
);

export const ThumbUseState: React.FC = () => (
    <AbsoluteFill style={{ background: paperBackground, overflow: "hidden" }}>
        {/* kicker */}
        <div
            style={{
                position: "absolute",
                left: 58,
                top: 40,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 30,
                letterSpacing: 1,
                color: "#6B6357",
            }}
        >
            react hooks
        </div>

        {/* ① the line everyone writes */}
        <div style={{ position: "absolute", left: 58, top: 96 }}>
            <ChunkyLabel fontSize={104} color={BLUE} underline>
                useState
            </ChunkyLabel>
        </div>
        <div
            style={{
                position: "absolute",
                left: 64,
                top: 226,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 32,
                color: "#6B6357",
                transform: "rotate(-1.5deg)",
            }}
        >
            why it remembers
        </div>

        {/* code scrap: the component */}
        <div
            style={{
                position: "absolute",
                left: 58,
                top: 300,
                width: 470,
                height: 250,
                ...sheetBase(470),
                padding: "18px 24px",
                transform: "rotate(-1.2deg)",
            }}
        >
            <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 27, color: "#6B6357" }}>
                Counter.tsx
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 27, color: INK, marginTop: 10 }}>
                const [count, setCount]
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 27, color: BLUE, marginTop: 6 }}>
                = useState(0);
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: "#6B6357", marginTop: 12 }}>
                {"// runs again from the top"}
            </div>
        </div>

        {/* "should be 0!" badge on the scrap */}
        <div
            style={{
                position: "absolute",
                left: 110,
                top: 545,
                padding: "8px 20px",
                background: "#FBE9E6",
                border: `5px solid ${RED}`,
                borderRadius: "18px 8px 14px 9px / 9px 14px 8px 18px",
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 34,
                color: RED,
                transform: "rotate(-6deg)",
                boxShadow: "5px 6px 0 rgba(47,42,38,0.14)",
            }}
        >
            should be 0!
        </div>

        {/* hand-drawn arrow */}
        <div
            style={{
                position: "absolute",
                left: 470,
                top: 300,
                width: 250,
                height: 96,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
            }}
        >
            <svg viewBox="0 0 250 56" style={{ width: 250, height: 56 }}>
                <path
                    d="M 8 28 C 90 18, 160 38, 216 28 M 192 10 L 224 28 L 192 46"
                    fill="none"
                    stroke={INK}
                    strokeWidth={9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <div
                style={{
                    fontFamily: HAND,
                    fontWeight: 700,
                    fontSize: 30,
                    color: "#6B6357",
                    transform: "rotate(-2deg)",
                }}
            >
                but isn&apos;t
            </div>
        </div>

        {/* ② the box outside the function */}
        <div style={{ position: "absolute", left: 742, top: 100 }}>
            <ChunkyLabel fontSize={62} color={GREEN} underline>
                react&apos;s world
            </ChunkyLabel>
        </div>
        <div
            style={{
                position: "absolute",
                left: 748,
                top: 216,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 32,
                color: "#6B6357",
                transform: "rotate(1deg)",
            }}
        >
            the value lives here
        </div>

        {/* scrap note: the state box */}
        <div
            style={{
                position: "absolute",
                left: 742,
                top: 300,
                width: 470,
                height: 250,
                ...sheetBase(470),
                padding: "18px 24px",
                transform: "rotate(1.2deg)",
            }}
        >
            <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 27, color: "#6B6357" }}>
                three renders later:
            </div>
            <div
                style={{
                    fontFamily: MONO,
                    fontWeight: 700,
                    fontSize: 44,
                    color: INK,
                    marginTop: 10,
                }}
            >
                {"{ count: 3 }"}
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 40, color: GREEN, marginTop: 12, letterSpacing: 4 }}>
                1 · 2 · 3
            </div>
        </div>

        {/* "same box!" badge on the scrap */}
        <div
            style={{
                position: "absolute",
                left: 1052,
                top: 486,
                padding: "8px 20px",
                background: "#E7F0E4",
                border: `5px solid ${GREEN}`,
                borderRadius: "18px 8px 14px 9px / 9px 14px 8px 18px",
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 36,
                color: GREEN,
                transform: "rotate(-7deg)",
                boxShadow: "5px 6px 0 rgba(47,42,38,0.14)",
            }}
        >
            same box!
        </div>

        {/* bottom tagline */}
        <div
            style={{
                position: "absolute",
                left: 58,
                bottom: 26,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 28,
                color: "#6B6357",
            }}
        >
            a closure with a memory.
        </div>
    </AbsoluteFill>
);

export const ThumbHttp: React.FC = () => (
    <AbsoluteFill style={{ background: paperBackground, overflow: "hidden" }}>
        {/* kicker */}
        <div
            style={{
                position: "absolute",
                left: 58,
                top: 40,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 30,
                letterSpacing: 1,
                color: "#6B6357",
            }}
        >
            the web, in slow motion
        </div>

        {/* ① the three letters */}
        <div style={{ position: "absolute", left: 58, top: 96 }}>
            <ChunkyLabel fontSize={104} color={BLUE} underline>
                HTTP
            </ChunkyLabel>
        </div>
        <div
            style={{
                position: "absolute",
                left: 64,
                top: 226,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 32,
                color: "#6B6357",
                transform: "rotate(-1.5deg)",
            }}
        >
            what actually happens
        </div>

        {/* code scrap: the URL */}
        <div
            style={{
                position: "absolute",
                left: 58,
                top: 300,
                width: 470,
                height: 250,
                ...sheetBase(470),
                padding: "18px 24px",
                transform: "rotate(-1.2deg)",
            }}
        >
            <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 27, color: "#6B6357" }}>
                your browser only knows
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 38, color: INK, marginTop: 12 }}>
                example.com
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: "#6B6357", marginTop: 12 }}>
                {"// a name, not a place"}
            </div>
        </div>

        {/* "no address!" badge on the scrap */}
        <div
            style={{
                position: "absolute",
                left: 110,
                top: 545,
                padding: "8px 20px",
                background: "#FBE9E6",
                border: `5px solid ${RED}`,
                borderRadius: "18px 8px 14px 9px / 9px 14px 8px 18px",
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 34,
                color: RED,
                transform: "rotate(-6deg)",
                boxShadow: "5px 6px 0 rgba(47,42,38,0.14)",
            }}
        >
            no address!
        </div>

        {/* hand-drawn arrow */}
        <div
            style={{
                position: "absolute",
                left: 545,
                top: 372,
                width: 170,
                height: 80,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
            }}
        >
            <svg viewBox="0 0 170 40" style={{ width: 170, height: 40 }}>
                <path
                    d="M 6 20 C 60 12, 108 28, 148 20 M 128 8 L 156 20 L 128 32"
                    fill="none"
                    stroke={INK}
                    strokeWidth={8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <div
                style={{
                    fontFamily: HAND,
                    fontWeight: 700,
                    fontSize: 25,
                    color: "#6B6357",
                    transform: "rotate(-2deg)",
                    whiteSpace: "nowrap",
                }}
            >
                asks DNS
            </div>
        </div>

        {/* ② the address that comes back */}
        <div style={{ position: "absolute", left: 742, top: 100 }}>
            <ChunkyLabel fontSize={62} color={GREEN} underline>
                DNS
            </ChunkyLabel>
        </div>
        <div
            style={{
                position: "absolute",
                left: 748,
                top: 216,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 32,
                color: "#6B6357",
                transform: "rotate(1deg)",
            }}
        >
            the internet&apos;s phone book
        </div>

        {/* scrap note: the answer */}
        <div
            style={{
                position: "absolute",
                left: 742,
                top: 300,
                width: 470,
                height: 250,
                ...sheetBase(470),
                padding: "18px 24px",
                transform: "rotate(1.2deg)",
            }}
        >
            <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 27, color: "#6B6357" }}>
                it answers with
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 36, color: INK, marginTop: 12 }}>
                93.184.216.34
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 40, color: GREEN, marginTop: 12, letterSpacing: 2 }}>
                ~30 ms
            </div>
        </div>

        {/* "the address!" badge on the scrap */}
        <div
            style={{
                position: "absolute",
                left: 1006,
                top: 512,
                padding: "8px 18px",
                background: "#E7F0E4",
                border: `5px solid ${GREEN}`,
                borderRadius: "18px 8px 14px 9px / 9px 14px 8px 18px",
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 32,
                color: GREEN,
                transform: "rotate(-7deg)",
                boxShadow: "5px 6px 0 rgba(47,42,38,0.14)",
                whiteSpace: "nowrap",
            }}
        >
            the address!
        </div>

        {/* bottom tagline */}
        <div
            style={{
                position: "absolute",
                left: 58,
                bottom: 26,
                fontFamily: HAND,
                fontWeight: 700,
                fontSize: 28,
                color: "#6B6357",
            }}
        >
            nine stages. about 400 milliseconds.
        </div>
    </AbsoluteFill>
);
