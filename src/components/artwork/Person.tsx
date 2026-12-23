type PersonProps = {
    x: number;
    y: number;
    scale: number;
    skin: string;
    coat: string;
    hair: string;
};

const Person = ({ x, y, scale, skin, coat, hair }: PersonProps) => (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <path
            d="M-110 190C-108 90 -60 62 0 62C60 62 108 90 110 190Z"
            fill={coat}
        />
        <rect x={-20} y={30} width={40} height={48} rx={14} fill={skin} />
        <path
            d="M-46 -20C-46 -68 46 -68 46 -20C46 26 24 50 0 50C-24 50 -46 26 -46 -20Z"
            fill={skin}
        />
        <path
            d="M-52 -14C-60 -88 60 -90 52 -14C42 -34 24 -44 -8 -40C-30 -38 -44 -30 -52 -14Z"
            fill={hair}
        />
    </g>
);

export default Person;
