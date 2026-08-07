import HeroSection from "@/sections/hero/hero";
import {SiteHeader} from "@/sections/header/header";
import {AboutSection} from "@/sections/about/about";
import {ProjectsSection} from "@/sections/projects/projects";
import {ModdingSection} from "@/sections/projects/modding";
import {PartnershipSection} from "@/sections/partnership/partnership";
import {ContactSection} from "@/sections/contact/contact";
import {SiteFooter} from "@/sections/footer/footer";

export default function Home() {
	return (
		<main>
			<SiteHeader />
			<HeroSection/>
			<AboutSection />
			<ProjectsSection />
			<ModdingSection />
			<PartnershipSection />
			<ContactSection />
			<SiteFooter />
		</main>
	);
}
