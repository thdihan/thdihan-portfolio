"use client";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import Section from "./Section";

const accounts = ["ana", "ben", "admin"];
const attack = "' OR 1=1 --";

/** Matches the classic always-true injection, such as `' OR 1=1 --`. */
const alwaysTrue = /'\s*or\s+(\S+)\s*=\s*\1\s*(--|#)/i;

/** Works out what the pretend login would do. Nothing is sent anywhere. */
const runLogin = (input: string, unsafe: boolean) => {
    const name = input.trim();

    if (!name)
        return {
            color: "border-line bg-panel",
            title: "Enter a username",
            text: "Type a name, or use one of the examples.",
        };
    if (unsafe && alwaysTrue.test(name))
        return {
            color: "border-alert/40 bg-alert/10 [&_strong]:text-alert",
            title: "All 3 accounts returned",
            text: "The quote closed the string early, so 1=1 ran as part of the query. The admin account is exposed.",
        };
    if (unsafe && name.includes("'"))
        return {
            color: "border-alert/40 bg-alert/10 [&_strong]:text-alert",
            title: "The database threw an error",
            text: "An unescaped quote broke the query, which tells an attacker the input is not protected.",
        };
    if (accounts.includes(name.toLowerCase()))
        return {
            color: "border-signal/40 bg-signal/10 [&_strong]:text-signal",
            title: "One account found",
            text: `The query matched ${name}, and no one else.`,
        };
    if (name.includes("'"))
        return {
            color: "border-signal/40 bg-signal/10 [&_strong]:text-signal",
            title: "Injection blocked",
            text: "The input was treated as plain text. No account has that name.",
        };
    return {
        color: "border-line bg-panel",
        title: "No account found",
        text: `There is no account named ${name}. Try ana, ben or admin.`,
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
            unsafe ? "bg-alert text-[#2B0719]" : "bg-signal text-[#071022]"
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
        { label: "Valid name", value: "ana" },
        { label: "SQL injection", value: attack },
    ];
    const modes = [
        { label: "Vulnerable", value: true, active: "bg-alert" },
        { label: "Parameterized", value: false, active: "bg-signal" },
    ];

    return (
        <Section
            id="security"
            title="Security in practice"
            intro="I’m studying application security to write safer code. This is SQL injection, a common way logins are broken, next to the one-line fix."
        >
            <div
                data-reveal
                className="flex flex-wrap overflow-hidden rounded-sm border border-line bg-panel"
            >
                <div className="flex min-w-0 flex-[5_1_300px] flex-col justify-center gap-6 p-[clamp(22px,3vw,44px)]">
                    <div className="flex flex-col gap-2.5">
                        <label
                            htmlFor="username"
                            className="text-base font-semibold leading-normal"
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
                            className="h-[52px] w-full rounded-sm border border-[#6B7285] bg-ground px-[18px] font-mono text-lg"
                        />
                        <div className="flex flex-wrap gap-2">
                            {examples.map((example) => (
                                <button
                                    key={example.label}
                                    type="button"
                                    onClick={() => setName(example.value)}
                                    className="min-h-11 rounded-sm border border-line px-4 font-medium leading-none"
                                >
                                    {example.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col items-start gap-2.5">
                        <span className="text-base font-semibold leading-normal">
                            Query type
                        </span>
                        <div
                            role="group"
                            aria-label="Query type"
                            className="inline-flex gap-1 rounded-sm border border-line bg-ground p-1"
                        >
                            {modes.map((mode) => (
                                <button
                                    key={mode.label}
                                    type="button"
                                    onClick={() => setUnsafe(mode.value)}
                                    aria-pressed={unsafe === mode.value}
                                    className={cn(
                                        "min-h-11 rounded-sm px-5 font-semibold leading-none transition-colors duration-300",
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

                <div className="flex min-w-0 flex-[7_1_320px] flex-col gap-7 bg-ground p-[clamp(22px,3vw,44px)]">
                    <div
                        key={unsafe ? "unsafe" : "fixed"}
                        className="code-lines min-h-[10.8em] font-mono text-[clamp(15px,1.3vw,18px)] leading-[1.8] text-ink [overflow-wrap:anywhere]"
                    >
                        <div className="text-soft">
                            {unsafe
                                ? "// input is joined into the query"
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
                                "result flex min-h-[7.2em] flex-col gap-1.5 rounded-sm border px-6 py-5 text-ink",
                                result.color
                            )}
                        >
                            <strong className="text-xl font-semibold leading-[1.2] tracking-[-0.025em]">
                                {result.title}
                            </strong>
                            <span className="text-base leading-normal">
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
