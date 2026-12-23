"use client";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import Section, { SectionTitle } from "./Section";

const accounts = ["ana", "ben", "admin"];
const attack = "' OR 1=1 --";

/** Matches the classic always-true injection, such as `' OR 1=1 --`. */
const alwaysTrue = /'\s*or\s+(\S+)\s*=\s*\1\s*(--|#)/i;

/** Works out what the pretend login would do. Nothing is sent anywhere. */
const runLogin = (input: string, unsafe: boolean) => {
    const name = input.trim();

    if (!name)
        return {
            color: "bg-[#C6D2E8]",
            title: "Waiting for a name",
            text: "Type something, or pick one of the two buttons.",
        };
    if (unsafe && alwaysTrue.test(name))
        return {
            color: "bg-blush",
            title: "You’re in. As everyone.",
            text: "The quote ended the text early, so 1=1 ran as code. All 3 accounts came back, admin included.",
        };
    if (unsafe && name.includes("'"))
        return {
            color: "bg-blush",
            title: "The database threw an error",
            text: "A stray quote broke the query. To an attacker, that is a sign the door is open.",
        };
    if (accounts.includes(name.toLowerCase()))
        return {
            color: "bg-azure",
            title: "One account found",
            text: `The query matched ${name}, and nobody else.`,
        };
    if (name.includes("'"))
        return {
            color: "bg-azure",
            title: "Attack stopped",
            text: "The database looked for someone with that exact name. There isn’t one.",
        };
    return {
        color: "bg-[#C6D2E8]",
        title: "No account found",
        text: `Nobody is called ${name}. Try ana, ben or admin.`,
    };
};

const Input = ({
    unsafe,
    children,
}: {
    unsafe: boolean;
    children: ReactNode;
}) => (
    <span
        className={cn(
            "rounded px-1 py-0.5",
            unsafe ? "bg-blush text-[#2B0719]" : "bg-azure text-[#071022]"
        )}
    >
        {children}
    </span>
);

const Security = () => {
    const [name, setName] = useState(attack);
    const [unsafe, setUnsafe] = useState(true);
    const result = runLogin(name, unsafe);
    const shown = name || "\u00a0";

    const examples = [
        { label: "Normal name", value: "ana" },
        { label: "SQL injection", value: attack },
    ];
    const modes = [
        { label: "Unsafe", value: true, active: "bg-blush" },
        { label: "Fixed", value: false, active: "bg-azure" },
    ];

    return (
        <Section id="security">
            <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-5">
                <div className="max-w-[760px] flex-[1_1_320px]">
                    <SectionTitle>
                        Now learning how software gets broken
                    </SectionTitle>
                </div>
                <p className="flex-[0_1_420px] text-[19px] leading-[1.55] text-soft">
                    I’m studying cyber security to write safer code. Try an
                    attack yourself, then switch on the fix.
                </p>
            </div>

            <div className="panel reveal flex flex-wrap overflow-hidden bg-[#101A35] shadow-[0_40px_80px_-32px_rgba(3,6,18,.9)]">
                <div className="flex min-w-0 flex-[5_1_300px] flex-col justify-center gap-6 p-[clamp(22px,3vw,44px)]">
                    <div className="flex flex-col gap-2.5">
                        <label
                            htmlFor="username"
                            className="text-[17px] font-semibold leading-[normal]"
                        >
                            Username
                        </label>
                        <input
                            id="username"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            autoComplete="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            className="h-[58px] w-full rounded-[13px] border border-[#6279B4] bg-ground px-[18px] font-mono text-lg"
                        />
                        <div className="flex flex-wrap gap-2">
                            {examples.map((example) => (
                                <button
                                    key={example.label}
                                    type="button"
                                    onClick={() => setName(example.value)}
                                    className="min-h-11 rounded-[11px] border border-edge/30 px-4 font-medium leading-none"
                                >
                                    {example.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col items-start gap-2.5">
                        <span className="text-[17px] font-semibold leading-[normal]">
                            Code behind this login
                        </span>
                        <div
                            role="group"
                            aria-label="Code behind this login"
                            className="inline-flex gap-1 rounded-[14px] border border-edge/20 bg-ground p-1"
                        >
                            {modes.map((mode) => (
                                <button
                                    key={mode.label}
                                    type="button"
                                    onClick={() => setUnsafe(mode.value)}
                                    aria-pressed={unsafe === mode.value}
                                    className={cn(
                                        "min-h-11 rounded-[10px] px-5 font-semibold leading-none transition-colors duration-300",
                                        unsafe === mode.value &&
                                            `${mode.active} text-[#0D1220]`
                                    )}
                                >
                                    {mode.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex min-w-0 flex-[7_1_320px] flex-col gap-7 bg-[#080D1B] p-[clamp(22px,3vw,44px)]">
                    <div
                        key={unsafe ? "unsafe" : "fixed"}
                        className="code-lines min-h-[10.8em] font-mono text-[clamp(15px,1.3vw,18px)] leading-[1.8] text-[#D2DCF0] [overflow-wrap:anywhere]"
                    >
                        <div className="text-dim">
                            {unsafe
                                ? "// input is glued into the query"
                                : "// input is sent separately, as text"}
                        </div>
                        <div>db.query(</div>
                        <div className="pl-[2ch]">
                            &quot;SELECT * FROM users
                        </div>
                        {unsafe ? (
                            <div className="pl-[3ch]">
                                WHERE name = &apos;
                                <Input unsafe>{shown}</Input>&apos;&quot;
                            </div>
                        ) : (
                            <>
                                <div className="pl-[3ch]">
                                    WHERE name = $1&quot;,
                                </div>
                                <div className="pl-[2ch]">
                                    [&quot;
                                    <Input unsafe={false}>{shown}</Input>
                                    &quot;]
                                </div>
                            </>
                        )}
                        <div>)</div>
                    </div>
                    <div role="status">
                        <div
                            key={result.title}
                            className={cn(
                                "result flex min-h-[7.2em] flex-col gap-1.5 rounded-2xl px-6 py-[22px] text-ground",
                                result.color
                            )}
                        >
                            <strong className="font-display text-[clamp(21px,1.9vw,26px)] font-bold leading-[1.2] tracking-[-0.025em]">
                                {result.title}
                            </strong>
                            <span className="text-[17px] leading-normal">
                                {result.text}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Security;
