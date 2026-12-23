"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

const vertexShader = `
void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

/* One full-screen quad: the dots and the wave are worked out per pixel. */
const fragmentShader = `
precision highp float;
uniform vec2 uSize;
uniform vec2 uPointer;
uniform float uTime;
uniform float uFade;

const float GAP = 32.0;

void main() {
    vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
    vec2 centre = (floor(px / GAP) + 0.5) * GAP;

    /* A band of light sweeps across the grid, and its dots grow. */
    float along = (centre.x + centre.y * 0.6) / 1100.0 - uTime * 0.16;
    float wave = pow(0.5 + 0.5 * cos(along * 6.2832), 4.0);
    float near = 1.0 - smoothstep(0.0, 220.0, distance(centre, uPointer));
    float lift = clamp(wave + near, 0.0, 1.0);

    float radius = mix(1.1, 2.6, lift);
    float dot = 1.0 - smoothstep(radius - 0.5, radius + 0.5, distance(px, centre));
    float light = mix(0.2, 0.95, lift);
    vec3 color = mix(vec3(0.45, 0.50, 0.58), vec3(0.176, 0.710, 0.541), lift);

    /* Calm behind the text, and soft at the bottom edge. */
    float quiet = mix(0.35, 1.0, smoothstep(0.5, 1.2, length((px / uSize - 0.5) / vec2(0.42, 0.34))));
    float edge = 1.0 - smoothstep(0.75, 1.0, px.y / uSize.y);
    gl_FragColor = vec4(color, dot * light * quiet * edge * uFade);
}`;

/** A quiet dot grid behind the hero, drawn with three.js. Purely decorative. */
const DotGrid = () => {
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

                const uniforms = {
                    uSize: { value: new THREE.Vector2() },
                    uPointer: { value: new THREE.Vector2(-999, -999) },
                    uTime: { value: 0 },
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
                            uniforms.uFade.value = 1;
                            draw();
                            return;
                        }
                        gsap.to(uniforms.uFade, { value: 1, duration: 1.2 });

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

export default DotGrid;
