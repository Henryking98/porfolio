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
import { MobileNav } from '@/components/home/MobileNav';
import { getHomePageContent } from '@/sanity/lib/content';
import './homepage.css';
import { Footer } from '@/components/sections/Footer';

export default async function Home() {
	const content = await getHomePageContent();

	return (
		<main className="relative min-h-screen w-full overflow-x-clip pb-18">
			<MobileNav />

			{/* Home-page-only fluid root */}
			<style>{`
				@media (min-width: 1280px) {
					html { font-size: clamp(16px, 1.041667vw, 64px); }
				}
			`}</style>

			<HomeBackground />
			<div className="fixed left-0 top-0 z-40 h-svh w-[min(40vw,32.5rem)] p-5 py-7.5 max-lg:static max-lg:mx-auto max-lg:mt-6 max-lg:mb-8 max-lg:h-auto max-lg:w-102.5 max-lg:max-w-[calc(100%-2rem)] max-lg:aspect-2/3 max-lg:p-0">
				<ProfileCard availabilityText={content?.hero.availabilityText} />
			</div>

			<ProjectSidebar />

			<div className="max-lg:hidden">
				<HomeClock />
			</div>

			<SideRail />

			<div className="ml-[min(40vw,32.5rem)] px-10 pr-24 max-lg:ml-0 max-lg:px-4 max-lg:pr-4">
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
