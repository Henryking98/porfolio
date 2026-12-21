import { About } from '@/components/sections/About';
import { Hero } from '@/components/sections/Hero';
import { ProfileCard } from '@/components/organisms/ProfileCard';
import { ProjectSidebar } from '@/components/organisms/ProjectSidebar';
import { SideRail } from '@/components/organisms/SideRail';
import { WorkHighLights } from '@/components/sections/WorkHighLights';
import { TechStack } from '@/components/sections/TechStack';
import { Contact } from '@/components/sections/Contact';
import { Testimonials } from '@/components/sections/Testimonial';
import { HomeBackground } from '@/components/home/HomeBackground';
import { HomeClock } from '@/components/home/HomeClock';
import { getHomePageContent } from '@/sanity/lib/content';
import './homepage.css';
import { Footer } from '@/components/sections/Footer';

export default async function Home() {
	const content = await getHomePageContent();

	return (
		<main className="relative min-h-screen w-full overflow-x-clip pb-18">
			<HomeBackground />
			<div className="fixed left-0 top-0 z-40 h-svh w-[min(40vw,520px)] p-5 py-7.5 max-[1200px]:w-[42vw] max-[760px]:static max-[760px]:h-150 max-[760px]:w-full max-[760px]:p-0 max-[760px]:mb-6">
				<ProfileCard availabilityText={content?.hero.availabilityText} />
			</div>

			<ProjectSidebar />

			<HomeClock />

			<SideRail />

			<div className="ml-[min(40vw,520px)] px-10 pr-24 max-[1200px]:ml-[42vw] max-[760px]:ml-0 max-[760px]:px-4 max-[760px]:pr-4">
				<div className="mx-auto w-full max-w-177">
					<Hero content={content?.hero} />
					<About content={content?.about} />
					<WorkHighLights content={content?.workHighlights} />
					<TechStack
						content={content?.techStack}
						featuredProjects={content?.workHighlights.featuredProjects}
					/>
					<Testimonials content={content?.testimonials} />
					<Contact content={content?.contact} />
					<Footer />
				</div>
			</div>
		</main>
	);
}
