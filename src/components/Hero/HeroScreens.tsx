import Person from "@/components/artwork/Person";
import PlayingCards from "@/components/artwork/PlayingCards";

const VideoCall = () => (
    <>
        <rect x={300} y={88} width={470} height={372} rx={16} fill="#2C5BB8" />
        <path
            d="M300 330C420 270 520 300 770 220V444a16 16 0 0 1 -16 16H316a16 16 0 0 1 -16 -16Z"
            fill="#244C9E"
        />
        <Person
            x={520}
            y={262}
            scale={1.04}
            skin="#C98F67"
            coat="#F1F5FF"
            hair="#1B1626"
        />
        <path
            d="M478 330C478 384 510 396 520 396C530 396 562 384 562 330"
            fill="none"
            stroke="#3B5C9E"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <circle cx={520} cy={402} r={11} fill="#8AB8FF" />
        <rect x={622} y={336} width={132} height={108} rx={12} fill="#1E6F78" />
        <g transform="translate(688 381)">
            <Person
                x={0}
                y={0}
                scale={0.33}
                skin="#B57A54"
                coat="#FFB45C"
                hair="#2A1A1A"
            />
        </g>
        <rect
            x={622}
            y={336}
            width={132}
            height={108}
            rx={12}
            fill="none"
            stroke="#fff"
            strokeWidth={2.5}
        />
        <text x={316} y={440} fontSize={17} fontWeight={600} fill="#fff">
            Doctor
        </text>
    </>
);

const CallControls = () => (
    <>
        <circle cx={470} cy={506} r={24} fill="#22335F" />
        <rect x={463} y={493} width={14} height={20} rx={7} fill="#F1F5FF" />
        <path
            d="M457 508C457 522 483 522 483 508"
            fill="none"
            stroke="#F1F5FF"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <circle cx={536} cy={506} r={24} fill="#22335F" />
        <rect x={522} y={496} width={20} height={20} rx={4} fill="#F1F5FF" />
        <path d="M544 503L553 498V514L544 509Z" fill="#F1F5FF" />
        <circle cx={602} cy={506} r={24} fill="#FF6B81" />
        <path
            d="M588 510C594 500 610 500 616 510"
            fill="none"
            stroke="#2B0710"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </>
);

const ChatScreen = () => (
    <g className="screen-left">
        <g transform="translate(186 318) rotate(-5)">
            <rect
                x={-165}
                y={-190}
                width={330}
                height={380}
                rx={22}
                fill="#131C36"
                stroke="#4A64A6"
                strokeWidth={1.5}
            />
            <text
                x={-138}
                y={-146}
                fontSize={20}
                fontWeight={700}
                fill="#F1F5FF"
                className="font-display"
            >
                Kotha-Britto
            </text>
            <g className="bubble bubble-1">
                <rect
                    x={-118}
                    y={-112}
                    width={198}
                    height={50}
                    rx={16}
                    fill="#FF9DB0"
                />
                <text
                    x={-101}
                    y={-80}
                    fontSize={17}
                    fontWeight={600}
                    fill="#2B0B14"
                >
                    ajke mon bhalo nai
                </text>
            </g>
            <g className="bubble bubble-2">
                <rect
                    x={-138}
                    y={-44}
                    width={216}
                    height={58}
                    rx={16}
                    fill="#2A3860"
                />
                <text
                    x={-120}
                    y={-8}
                    fontSize={19}
                    fontWeight={500}
                    fill="#F1F5FF"
                    className="font-bangla"
                >
                    কী হয়েছে? বলুন, শুনছি।
                </text>
            </g>
            <g className="bubble bubble-3">
                <rect
                    x={-82}
                    y={32}
                    width={162}
                    height={50}
                    rx={16}
                    fill="#FF9DB0"
                />
                <text
                    x={-65}
                    y={64}
                    fontSize={17}
                    fontWeight={600}
                    fill="#2B0B14"
                >
                    porikkha kharap
                </text>
            </g>
            <g className="bubble bubble-4">
                <rect
                    x={-138}
                    y={100}
                    width={96}
                    height={42}
                    rx={16}
                    fill="#2A3860"
                />
                <circle cx={-112} cy={121} r={5} fill="#F1F5FF" />
                <circle cx={-92} cy={121} r={5} fill="#F1F5FF" />
                <circle cx={-72} cy={121} r={5} fill="#F1F5FF" />
            </g>
        </g>
    </g>
);

const GameScreen = () => (
    <g className="screen-right">
        <g transform="translate(1164 310) rotate(6)">
            <rect
                x={-118}
                y={-228}
                width={236}
                height={456}
                rx={34}
                fill="#0A0F1F"
                stroke="#46578A"
                strokeWidth={3}
            />
            <rect
                x={-106}
                y={-216}
                width={212}
                height={432}
                rx={24}
                fill="#12352F"
            />
            <text
                x={0}
                y={-172}
                fontSize={22}
                fontWeight={700}
                fill="#F1F5FF"
                textAnchor="middle"
                className="font-display"
            >
                Polashi
            </text>
            <g transform="translate(0 -46) scale(0.52)">
                <PlayingCards />
            </g>
            <rect
                x={-84}
                y={72}
                width={168}
                height={46}
                rx={12}
                fill="#FFD36E"
            />
            <text
                x={0}
                y={101}
                fontSize={17}
                fontWeight={700}
                fill="#1B1500"
                textAnchor="middle"
            >
                Play a card
            </text>
            <text
                x={0}
                y={156}
                fontSize={16}
                fontWeight={500}
                fill="#BFE6DA"
                textAnchor="middle"
            >
                3 players connected
            </text>
        </g>
    </g>
);

const Prescription = () => (
    <>
        <text x={796} y={116} fontSize={18} fontWeight={700} fill="#F1F5FF">
            E-prescription
        </text>
        <rect x={796} y={134} width={214} height={66} rx={12} fill="#1B2A50" />
        <text x={812} y={162} fontSize={17} fontWeight={600} fill="#F1F5FF">
            Paracetamol 500 mg
        </text>
        <text x={812} y={185} fontSize={15} fontWeight={500} fill="#AAB7D1">
            After meals, 3 days
        </text>
        <rect x={796} y={212} width={214} height={66} rx={12} fill="#1B2A50" />
        <text x={812} y={240} fontSize={17} fontWeight={600} fill="#F1F5FF">
            Rest and fluids
        </text>
        <text x={812} y={263} fontSize={15} fontWeight={500} fill="#AAB7D1">
            Until Thursday
        </text>
        <text x={796} y={322} fontSize={18} fontWeight={700} fill="#F1F5FF">
            Next visit
        </text>
        <text x={796} y={350} fontSize={16} fontWeight={500} fill="#AAB7D1">
            Sunday, 10:30
        </text>
        <rect x={796} y={400} width={214} height={56} rx={12} fill="#3B82F6" />
        <text
            x={903}
            y={434}
            fontSize={17}
            fontWeight={700}
            fill="#0B1224"
            textAnchor="middle"
        >
            Send to patient
        </text>
    </>
);

/** Three project screens on wide viewports, Health Connect alone on phones. */
const HeroScreens = () => (
    <>
        <svg
            viewBox="276 20 518 530"
            role="img"
            aria-label="A Health Connect video consultation between a doctor and a patient"
            className="screen-small w-full font-sans min-[701px]:hidden"
        >
            <rect
                x={278}
                y={22}
                width={514}
                height={526}
                rx={24}
                fill="#101B36"
                stroke="#4A64A6"
                strokeWidth={2}
            />
            <text
                x={306}
                y={64}
                fontSize={22}
                fontWeight={700}
                fill="#F1F5FF"
                className="font-display"
            >
                Health Connect
            </text>
            <circle cx={618} cy={58} r={6} fill="#4ADE9B" />
            <text
                x={768}
                y={65}
                fontSize={18}
                fontWeight={500}
                fill="#AAB7D1"
                textAnchor="end"
            >
                In consultation
            </text>
            <VideoCall />
            <CallControls />
        </svg>
        <svg
            viewBox="0 0 1312 580"
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label="Three of my projects on screen: a Health Connect video consultation, a Kotha-Britto chat in Banglish, and the Polashi card game"
            className="screens hidden h-[clamp(280px,40.3vw,580px)] w-full font-sans min-[701px]:block"
        >
            <ChatScreen />
            <GameScreen />
            <g className="screen-main">
                <rect
                    x={276}
                    y={20}
                    width={760}
                    height={530}
                    rx={24}
                    fill="#101B36"
                    stroke="#4A64A6"
                    strokeWidth={2}
                />
                <text
                    x={306}
                    y={64}
                    fontSize={20}
                    fontWeight={700}
                    fill="#F1F5FF"
                    className="font-display"
                >
                    Health Connect
                </text>
                <circle cx={880} cy={58} r={6} fill="#4ADE9B" />
                <text
                    x={1006}
                    y={64}
                    fontSize={16}
                    fontWeight={500}
                    fill="#AAB7D1"
                    textAnchor="end"
                >
                    In consultation
                </text>
                <VideoCall />
                <Prescription />
                <CallControls />
            </g>
        </svg>
    </>
);

export default HeroScreens;
