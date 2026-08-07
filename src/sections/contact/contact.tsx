import Card from "@/components/card";
import {TbArrowUpRight, TbBrandGithub, TbMessageCircle} from "react-icons/tb";
import Button from "@/components/button";
import {personal} from "@/data/portfolio";

export function ContactSection() {
	return (
		<section id="contact" className="mx-auto max-w-6xl px-4 py-28">
			<Card
				className="w-full bg-gradient-to-br from-blue-500/25 to-transparent p-8 text-center sm:p-14"><TbMessageCircle
				className="mx-auto mb-5 text-4xl text-blue-200"/><p className="eyebrow">Have an idea?</p><h2
				className="section-title mx-auto max-w-2xl">Let&apos;s make something worth opening a new tab for.</h2>
				<p className="mx-auto mt-5 max-w-lg text-white/60">Whether it&apos;s a web app, a game system, or a
					Minecraft project, I&apos;d love to hear what you&apos;re working on.</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3"><Button color="primary"
				                                                                  href={personal.links.github}><TbBrandGithub/> GitHub</Button><Button
					href={`mailto:hello@oliverfroberg.dev`}>Send an email <TbArrowUpRight/></Button></div>
			</Card>
		</section>
	);
}