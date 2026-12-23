"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

const GLYPHS =
    "01<>{}[]()/;=+*#$%&@!?:_-^~|কখগঘচছজঝটঠডঢতথদধনপফবভমযরলশষসহ০১২৩৪৫৬৭৮৯";
const ATLAS = 8;

const vertexShader = `
void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

/* One full-screen quad: every falling column is worked out per pixel. */
const fragmentShader = `
precision highp float;
uniform sampler2D uGlyphs;
uniform vec2 uSize;
uniform vec2 uPointer;
uniform vec2 uCell;
uniform float uTime;
uniform float uFade;

float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

void main() {
    vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
    vec2 cell = floor(px / uCell);
    vec2 inside = fract(px / uCell);
    float rows = uSize.y / uCell.y;

    float seed = hash(vec2(cell.x, 7.0));
    float span = rows * 1.7;
    float head = fract(uTime * mix(3.0, 8.0, seed) / span + hash(vec2(cell.x, 3.0))) * span;
    float behind = head - cell.y;
    float trail = behind > 0.0 ? exp(-behind / mix(3.0, 9.0, hash(vec2(cell.x, 11.0)))) : 0.0;
    float tip = step(0.0, behind) * step(behind, 1.0);

    float near = 1.0 - smoothstep(0.0, 190.0, distance(px, uPointer));
    float index = floor(hash(cell + floor(uTime * mix(0.4, 2.2, hash(cell)))) * ${ATLAS * ATLAS}.0);
    vec2 tile = vec2(mod(index, ${ATLAS}.0), floor(index / ${ATLAS}.0));
    vec2 uv = (tile + inside) / ${ATLAS}.0;
    float glyph = texture2D(uGlyphs, vec2(uv.x, 1.0 - uv.y)).r;

    /* Keep the middle calm, so the name stays easy to read. */
    vec2 centre = (px / uSize - vec2(0.5, 0.5)) / vec2(0.46, 0.42);
    float quiet = mix(0.16, 1.0, smoothstep(0.45, 1.25, length(centre)));
    float floorFade = 1.0 - smoothstep(0.72, 1.0, px.y / uSize.y);

    float light = trail * 0.68 * quiet + tip * 0.3 * quiet + near * near * 0.42;
    vec3 color = mix(vec3(0.176, 0.710, 0.541), vec3(0.78, 1.0, 0.92), tip * 0.7);
    gl_FragColor = vec4(color, glyph * light * floorFade * uFade);
}`;

const drawGlyphs = () => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size * ATLAS;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    ctx.font = `700 ${size * 0.62}px "Space Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const glyphs = Array.from(GLYPHS);
    for (let i = 0; i < ATLAS * ATLAS; i++)
        ctx.fillText(
            glyphs[i % glyphs.length],
            ((i % ATLAS) + 0.5) * size,
            (Math.floor(i / ATLAS) + 0.54) * size
        );
    return canvas;
};

/** Falling code behind the hero, drawn with three.js. Purely decorative. */
const CodeRain = () => {
    const holder = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = holder.current;
        if (!element) return;
        let stopped = false;
        let cleanUp = () => {};

        /* Loaded on demand, so the text never waits for the 3D library. */
        import("three")
            .then((THREE) => {
                if (stopped) return;
                const renderer = new THREE.WebGLRenderer({
                    alpha: true,
                    antialias: false,
                    powerPreference: "low-power",
                });
                renderer.setPixelRatio(1);
                element.appendChild(renderer.domElement);

                /* Mipmaps would blend neighbouring glyphs at the cell edges. */
                const glyphs = new THREE.CanvasTexture(drawGlyphs());
                glyphs.generateMipmaps = false;
                glyphs.minFilter = THREE.LinearFilter;

                const uniforms = {
                    uGlyphs: { value: glyphs },
                    uSize: { value: new THREE.Vector2() },
                    uPointer: { value: new THREE.Vector2(-999, -999) },
                    uCell: { value: new THREE.Vector2(18, 24) },
                    uTime: { value: 40 },
                    uFade: { value: 0 },
                };
                const material = new THREE.ShaderMaterial({
                    uniforms,
                    vertexShader,
                    fragmentShader,
                    transparent: true,
                    depthTest: false,
                });
                const geometry = new THREE.PlaneGeometry(2, 2);
                const scene = new THREE.Scene();
                const camera = new THREE.Camera();
                const mesh = new THREE.Mesh(geometry, material);
                mesh.frustumCulled = false;
                scene.add(mesh);
                const draw = () => renderer.render(scene, camera);

                const resize = () => {
                    const { clientWidth, clientHeight } = element;
                    renderer.setSize(clientWidth, clientHeight);
                    uniforms.uSize.value.set(clientWidth, clientHeight);
                    draw();
                };
                const sizes = new ResizeObserver(resize);
                sizes.observe(element);

                const media = gsap.matchMedia();
                media.add(
                    {
                        moving: MOTION_OK,
                        still: "(prefers-reduced-motion: reduce)",
                    },
                    (context) => {
                        if (context.conditions?.still) {
                            uniforms.uFade.value = 0.7;
                            draw();
                            return;
                        }
                        gsap.to(uniforms.uFade, { value: 1, duration: 1.8 });

                        let visible = true;
                        let waited = 0;
                        /* About 30 frames a second is plenty for this. */
                        const tick = (_time: number, delta: number) => {
                            waited += delta;
                            if (!visible || waited < 32) return;
                            uniforms.uTime.value +=
                                Math.min(waited, 100) / 1000;
                            waited = 0;
                            draw();
                        };
                        gsap.ticker.add(tick);

                        const watcher = new IntersectionObserver(
                            ([entry]) => (visible = entry.isIntersecting)
                        );
                        watcher.observe(element);

                        const pointer = uniforms.uPointer.value;
                        const toX = gsap.quickTo(pointer, "x", {
                            duration: 0.5,
                        });
                        const toY = gsap.quickTo(pointer, "y", {
                            duration: 0.5,
                        });
                        const move = (event: PointerEvent) => {
                            if (event.pointerType === "touch") return;
                            const box = element.getBoundingClientRect();
                            const x = event.clientX - box.left;
                            const y = event.clientY - box.top;
                            if (pointer.x < -900) pointer.set(x, y);
                            toX(x);
                            toY(y);
                        };
                        window.addEventListener("pointermove", move);

                        return () => {
                            gsap.ticker.remove(tick);
                            watcher.disconnect();
                            window.removeEventListener("pointermove", move);
                        };
                    }
                );

                cleanUp = () => {
                    media.revert();
                    sizes.disconnect();
                    glyphs.dispose();
                    geometry.dispose();
                    material.dispose();
                    renderer.dispose();
                    renderer.domElement.remove();
                };
            })
            /* Without WebGL the hero is simply plain. */
            .catch(() => {});

        return () => {
            stopped = true;
            cleanUp();
        };
    }, []);

    return (
        <div
            ref={holder}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
        />
    );
};

export default CodeRain;
