const bubbles = [
    { x: 0, y: 0, width: 212, lines: [160, 118], own: false },
    { x: 108, y: 82, width: 252, lines: [204, 176], own: true },
    { x: 0, y: 164, width: 176, lines: [128, 84], own: false },
    { x: 132, y: 246, width: 228, lines: [176, 142], own: true },
    { x: 0, y: 328, width: 236, lines: [186, 130], own: false },
];

/** A long conversation: the subject of the research. */
const FocusPicture = () => (
    <svg viewBox="0 0 360 410" aria-hidden="true" className="w-full">
        {bubbles.map((bubble, index) => (
            <g
                key={bubble.y}
                className="rise"
                style={{ animationDelay: `${index * 0.14}s` }}
            >
                <rect
                    x={bubble.x}
                    y={bubble.y}
                    width={bubble.width}
                    height="64"
                    rx="8"
                    fill={bubble.own ? "#0F6B50" : "#D5E8DF"}
                />
                <path
                    d={
                        bubble.own
                            ? `M${bubble.x + bubble.width - 44} ${bubble.y + 62}h24v15Z`
                            : `M${bubble.x + 20} ${bubble.y + 62}h24l-24 15Z`
                    }
                    fill={bubble.own ? "#0F6B50" : "#D5E8DF"}
                />
                {bubble.lines.map((width, line) => (
                    <rect
                        key={line}
                        x={bubble.x + 22}
                        y={bubble.y + 20 + line * 18}
                        width={width}
                        height="6"
                        rx="3"
                        fill={bubble.own ? "#F2C14E" : "#0F6B50"}
                    />
                ))}
            </g>
        ))}
    </svg>
);

export default FocusPicture;
