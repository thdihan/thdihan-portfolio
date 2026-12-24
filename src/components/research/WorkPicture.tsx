import type { ReactNode } from "react";
import type { Work } from "@/lib/content";

const lines = (x: number, y: number, widths: number[], fill: string) =>
    widths.map((width, index) => (
        <rect
            key={index}
            x={x}
            y={y + index * 14}
            width={width}
            height={5}
            rx={2.5}
            fill={fill}
        />
    ));

/* One drawing for each kind of work, on its own colour. */
const pictures: Record<
    Work["picture"],
    { ground: string; drawing: ReactNode }
> = {
    dialogue: {
        ground: "#0F6B50",
        drawing: (
            <>
                <path
                    d="M44 30h150a8 8 0 0 1 8 8v44a8 8 0 0 1-8 8H66L48 106V90h-4a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8Z"
                    fill="#F4FAF7"
                />
                {lines(54, 46, [122, 96, 64], "#0F6B50")}
                <path
                    d="M214 72h142a8 8 0 0 1 8 8v44a8 8 0 0 1-8 8h-4v16l-18-16H214a8 8 0 0 1-8-8V80a8 8 0 0 1 8-8Z"
                    fill="#F2C14E"
                />
                {lines(224, 88, [118, 124, 72], "#0A3F30")}
            </>
        ),
    },
    letters: {
        ground: "#8C3B2A",
        drawing: (
            <g fontWeight={700} textAnchor="middle">
                <rect x="60" y="38" width="104" height="104" fill="#FBEFE9" />
                <text x="112" y="113" fontSize="68" fill="#8C3B2A">
                    ko
                </text>
                <path
                    d="M182 90h36m-13-13 13 13-13 13"
                    fill="none"
                    stroke="#FBEFE9"
                    strokeWidth="5"
                />
                <rect x="236" y="38" width="104" height="104" fill="#F2B69F" />
                {/* The Bangla letter ka, drawn so that it needs no font. */}
                <g
                    fill="none"
                    stroke="#4A1A10"
                    strokeWidth="9"
                    strokeLinejoin="round"
                >
                    <path d="M252 62h72" />
                    <path d="M292 62v62L260 97l32-20" />
                    <path d="M292 80c22-6 32 14 18 30" />
                </g>
            </g>
        ),
    },
    lock: {
        ground: "#23407A",
        drawing: (
            <>
                <path
                    d="M168 86V62a32 32 0 0 1 64 0v24"
                    fill="none"
                    stroke="#DCE6F8"
                    strokeWidth="12"
                />
                <rect
                    x="146"
                    y="82"
                    width="108"
                    height="72"
                    rx="6"
                    fill="#F4F7FD"
                />
                <circle cx="200" cy="112" r="10" fill="#23407A" />
                <path d="M195 114h10l4 24h-18Z" fill="#23407A" />
                <g stroke="#7F9BD1" strokeWidth="4" fill="none">
                    <path d="M0 60h70l22 22h42M0 120h100l16 14h18" />
                    <path d="M400 60h-70l-22 22h-42M400 120H300l-16 14h-18" />
                </g>
            </>
        ),
    },
    page: {
        ground: "#5B4B8A",
        drawing: (
            <>
                <path
                    d="M170 30h140v170H170Z"
                    fill="#B9ADDC"
                    transform="rotate(6 246 103)"
                />
                <path d="M130 30h108l32 32v118H130Z" fill="#F8F6FD" />
                <path d="M238 30v32h32Z" fill="#B9ADDC" />
                <rect x="150" y="52" width="66" height="8" fill="#5B4B8A" />
                {lines(150, 78, [100, 92, 100, 78, 96, 100, 60], "#A99CCF")}
            </>
        ),
    },
};

type WorkPictureProps = { name: Work["picture"]; className?: string };

const WorkPicture = ({ name, className }: WorkPictureProps) => (
    <svg
        viewBox="0 0 400 180"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        className={className}
        style={{ background: pictures[name].ground }}
    >
        {pictures[name].drawing}
    </svg>
);

export default WorkPicture;
