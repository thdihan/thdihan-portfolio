import Image from "next/image";
import healthConnect from "@/assets/projects/health-connect.webp";
import insightForm from "@/assets/projects/insight-form.webp";
import kothaBritto from "@/assets/projects/kotha-britto.webp";
import ButtonLink from "@/components/ButtonLink";
import Navbar from "@/components/Navbar";
import { links } from "@/lib/links";

const Hero = () => (
    <div id="top" className="hero-sky">
        <Navbar />
        <section className="gutter relative pt-[clamp(56px,7vw,104px)]">
            <div className="mx-auto max-w-[1120px] text-center">
                <h1 className="font-display text-[clamp(38px,6vw,76px)] font-semibold leading-[1.06] tracking-[-0.035em]">
                    <span className="word">
                        <span>Tanvir</span>
                    </span>{" "}
                    <span className="word">
                        <span>Hossain</span>
                    </span>{" "}
                    <span className="word">
                        <span>Dihan</span>
                    </span>
                </h1>
                <p className="intro mx-auto mt-6 max-w-[42ch] text-balance text-[clamp(19px,1.7vw,23px)] leading-normal text-[#CFDAF0] [--delay:.4s]">
                    Software engineer building full&#8209;stack web and mobile
                    products, with a growing focus on security.
                </p>
                <div className="intro mt-8 flex flex-wrap justify-center gap-3 [--delay:.5s]">
                    <ButtonLink href="#work" primary>
                        View work
                    </ButtonLink>
                    <ButtonLink href={links.cv}>Download CV</ButtonLink>
                    <ButtonLink href={links.github}>GitHub</ButtonLink>
                </div>

                <div className="relative mt-[clamp(44px,5.5vw,76px)]">
                    <Image
                        src={kothaBritto}
                        alt=""
                        loading="eager"
                        sizes="560px"
                        className="screen screen-left absolute bottom-0 left-0 w-[48%] max-md:hidden"
                    />
                    <Image
                        src={healthConnect}
                        alt=""
                        loading="eager"
                        sizes="560px"
                        className="screen screen-right absolute bottom-0 right-0 w-[48%] max-md:hidden"
                    />
                    <Image
                        src={insightForm}
                        alt="Insight Form, a form builder I built, with an event registration form being edited"
                        priority
                        sizes="(max-width: 768px) 100vw, 760px"
                        className="screen screen-main relative mx-auto w-full md:w-[68%]"
                    />
                </div>
            </div>
        </section>
    </div>
);

export default Hero;
