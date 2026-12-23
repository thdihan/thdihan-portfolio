import type { ReactNode } from "react";

const Card = ({
    name,
    color,
    children,
}: {
    name: string;
    color: string;
    children: ReactNode;
}) => (
    <>
        <rect
            x={-75}
            y={-107}
            width={150}
            height={214}
            rx={14}
            fill={color}
            stroke="#ffffff"
            strokeWidth={3}
        />
        <rect
            x={-63}
            y={-95}
            width={126}
            height={190}
            rx={8}
            fill="none"
            stroke="#fff"
            strokeWidth={1.5}
        />
        {children}
        <text
            x={0}
            y={74}
            fontSize={17}
            fontWeight={700}
            fill="#fff"
            textAnchor="middle"
            className="font-display"
        >
            {name}
        </text>
    </>
);

/** The three Polashi character cards, fanned out around (0, 0). */
const PlayingCards = ({ scale = 1 }: { scale?: number }) => (
    <>
        <g transform={`translate(-92 16) rotate(-15) scale(${scale})`}>
            <g className="card-left">
                <Card name="Mir Jafar" color="#A62F4E">
                    <path
                        d="M-30 -36L30 28M30 -36L-30 28"
                        fill="none"
                        stroke="#fff"
                        strokeWidth={8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M-40 14L-18 36M40 14L18 36"
                        fill="none"
                        stroke="#FFD36E"
                        strokeWidth={7}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </Card>
            </g>
        </g>
        <g transform={`translate(92 16) rotate(15) scale(${scale})`}>
            <g className="card-right">
                <Card name="Clive" color="#2453B8">
                    <path d="M-42 10H42L28 32H-28Z" fill="#fff" />
                    <path d="M-4 4V-42L-34 0ZM4 4V-34L30 0Z" fill="#CFE0FF" />
                </Card>
            </g>
        </g>
        <g transform={`translate(0 -6) scale(${scale})`}>
            <Card name="Siraj" color="#0E7A5F">
                <path
                    d="M-34 18L-42 -26L-18 -6L0 -38L18 -6L42 -26L34 18Z"
                    fill="#FFD36E"
                />
                <rect
                    x={-34}
                    y={24}
                    width={68}
                    height={9}
                    rx={3}
                    fill="#FFD36E"
                />
            </Card>
        </g>
    </>
);

export default PlayingCards;
