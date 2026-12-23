import type { ReactNode } from "react";
import PlayingCards from "./PlayingCards";

const Cover = ({ label, children }: { label: string; children: ReactNode }) => (
    <div className="cover overflow-clip">
        <svg
            viewBox="0 0 720 320"
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label={label}
            className="h-[clamp(208px,21vw,300px)] w-full font-sans"
        >
            {children}
        </svg>
    </div>
);

export const HealthConnectCover = () => (
    <Cover label="A booking screen with Sunday 10:30 selected">
        <rect x={0} y={0} width={720} height={320} fill="#2759C4" />
        <circle cx={110} cy={60} r={150} fill="#3168DD" />
        <circle cx={640} cy={300} r={170} fill="#3168DD" />
        <rect x={190} y={34} width={340} height={330} rx={22} fill="#F4F7FF" />
        <text
            x={216}
            y={78}
            fontSize={22}
            fontWeight={700}
            fill="#0B1224"
            className="font-display"
        >
            Book a doctor
        </text>
        {["9:30", "10:00", "10:30", "11:00", "11:30", "12:00"].map(
            (time, i) => {
                const x = 216 + (i % 3) * 98;
                const y = 100 + Math.floor(i / 3) * 58;
                return (
                    <g key={time}>
                        <rect
                            x={x}
                            y={y}
                            width={90}
                            height={46}
                            rx={10}
                            fill={time === "10:30" ? "#3B82F6" : "#DCE7FF"}
                        />
                        <text
                            x={x + 45}
                            y={y + 30}
                            fontSize={17}
                            fontWeight={600}
                            fill="#0B1224"
                            textAnchor="middle"
                        >
                            {time}
                        </text>
                    </g>
                );
            }
        )}
        <rect x={216} y={226} width={288} height={54} rx={12} fill="#0B1224" />
        <text
            x={360}
            y={260}
            fontSize={18}
            fontWeight={600}
            fill="#fff"
            textAnchor="middle"
        >
            Confirm Sunday 10:30
        </text>
    </Cover>
);

export const KothaBrittoCover = () => (
    <Cover label="A Banglish sentence turning into Bangla script">
        <rect x={0} y={0} width={720} height={320} fill="#A62F4E" />
        <circle cx={600} cy={40} r={170} fill="#BC3D5E" />
        <circle cx={90} cy={310} r={150} fill="#8E2440" />
        <text
            x={360}
            y={92}
            fontSize={25}
            fontWeight={500}
            fill="#FFE1E7"
            textAnchor="middle"
            className="font-mono"
        >
            ami banglay kotha boli
        </text>
        <path
            d="M360 118V160M344 146L360 162L376 146"
            fill="none"
            stroke="#FFC2CD"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <text
            x={360}
            y={232}
            fontSize={48}
            fontWeight={700}
            fill="#fff"
            textAnchor="middle"
            className="font-bangla"
        >
            আমি বাংলায় কথা বলি
        </text>
    </Cover>
);

export const PolashiCover = () => (
    <Cover label="Three character cards: Mir Jafar, Siraj and Clive">
        <rect x={0} y={0} width={720} height={320} fill="#0F3F38" />
        {Array.from({ length: 10 }, (_, i) => 80 + i * 90).map((x) => (
            <path
                key={x}
                d={`M${x} 0L${x - 120} 320`}
                stroke="#155047"
                strokeWidth={22}
            />
        ))}
        <g transform="translate(360 168)">
            <PlayingCards scale={1.12} />
        </g>
    </Cover>
);

export const InsightFormCover = () => (
    <Cover label="A phone number field being dragged into a form">
        <rect x={0} y={0} width={720} height={320} fill="#0F6E74" />
        <circle cx={80} cy={40} r={160} fill="#138087" />
        <rect x={180} y={36} width={360} height={320} rx={20} fill="#F2FFFD" />
        <text
            x={208}
            y={82}
            fontSize={22}
            fontWeight={700}
            fill="#06282B"
            className="font-display"
        >
            Event sign-up
        </text>
        <text x={208} y={118} fontSize={16} fontWeight={500} fill="#24575B">
            Full name
        </text>
        <rect
            x={208}
            y={128}
            width={304}
            height={42}
            rx={9}
            fill="#fff"
            stroke="#8DBDC0"
            strokeWidth={1.5}
        />
        <rect x={170} y={192} width={366} height={62} rx={12} fill="#FFD36E" />
        <text x={206} y={230} fontSize={18} fontWeight={700} fill="#2B2000">
            Phone number
        </text>
        {[214, 223, 232].map((y) => (
            <g key={y} fill="#2B2000">
                <circle cx={186} cy={y} r={2.6} />
                <circle cx={194} cy={y} r={2.6} />
            </g>
        ))}
        <path
            d="M500 224L512 264L522 246L542 243Z"
            fill="#06282B"
            stroke="#fff"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <text x={208} y={288} fontSize={16} fontWeight={500} fill="#24575B">
            Email
        </text>
        <rect
            x={208}
            y={298}
            width={304}
            height={60}
            rx={9}
            fill="#fff"
            stroke="#8DBDC0"
            strokeWidth={1.5}
        />
    </Cover>
);

export const PortfolioBuilderCover = () => (
    <Cover label="A page block being dragged into place">
        <rect x={0} y={0} width={720} height={320} fill="#23356B" />
        <pattern
            id="builder-dots"
            x={0}
            y={0}
            width={40}
            height={40}
            patternUnits="userSpaceOnUse"
        >
            <circle cx={20} cy={20} r={2} fill="#4A62A8" />
        </pattern>
        <rect width={720} height={320} fill="url(#builder-dots)" />
        <rect x={180} y={44} width={360} height={310} rx={16} fill="#F1F5FF" />
        <rect x={204} y={68} width={312} height={84} rx={10} fill="#8AB8FF" />
        <text
            x={224}
            y={120}
            fontSize={28}
            fontWeight={700}
            fill="#0B1224"
            className="font-display"
        >
            Hello.
        </text>
        <rect x={204} y={166} width={148} height={150} rx={10} fill="#D5DDF2" />
        <g transform="translate(446 238) rotate(6)">
            <g className="dragged-block">
                <rect
                    x={-82}
                    y={-66}
                    width={164}
                    height={132}
                    rx={10}
                    fill="#F48AC0"
                    stroke="#0B1224"
                    strokeWidth={3}
                />
                <rect
                    x={-60}
                    y={-40}
                    width={84}
                    height={14}
                    rx={5}
                    fill="#0B1224"
                />
                <rect
                    x={-60}
                    y={-14}
                    width={116}
                    height={9}
                    rx={4}
                    fill="#7A2C56"
                />
                <rect
                    x={-60}
                    y={4}
                    width={96}
                    height={9}
                    rx={4}
                    fill="#7A2C56"
                />
            </g>
        </g>
        <path
            d="M512 288L526 332L537 313L558 308Z"
            fill="#0B1224"
            stroke="#fff"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Cover>
);

export const FitnessShopCover = () => (
    <Cover label="A dumbbell with an add to cart button">
        <rect x={0} y={0} width={720} height={320} fill="#D9622B" />
        <circle cx={360} cy={170} r={140} fill="#F07F3F" />
        <g transform="translate(360 170) rotate(-18)">
            <g className="dumbbell">
                <rect
                    x={-120}
                    y={-10}
                    width={240}
                    height={20}
                    rx={6}
                    fill="#2A1208"
                />
                <rect
                    x={-150}
                    y={-62}
                    width={34}
                    height={124}
                    rx={10}
                    fill="#2A1208"
                />
                <rect
                    x={-184}
                    y={-46}
                    width={28}
                    height={92}
                    rx={9}
                    fill="#2A1208"
                />
                <rect
                    x={116}
                    y={-62}
                    width={34}
                    height={124}
                    rx={10}
                    fill="#2A1208"
                />
                <rect
                    x={156}
                    y={-46}
                    width={28}
                    height={92}
                    rx={9}
                    fill="#2A1208"
                />
            </g>
        </g>
        <rect x={446} y={226} width={140} height={52} rx={12} fill="#2A1208" />
        <text
            x={516}
            y={259}
            fontSize={18}
            fontWeight={700}
            fill="#FFE3D2"
            textAnchor="middle"
        >
            Add to cart
        </text>
    </Cover>
);
