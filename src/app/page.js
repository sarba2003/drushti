import Hero from "@/components/home/Hero";
import PopularCategories from "@/components/home/PopularCategories";
import FeaturedCards from "@/components/home/FeaturedCards";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import TemplateInspiration from "@/components/home/TemplateInspiration";
import FAQ from "@/components/home/FAQ";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <PopularCategories />
      <FeaturedCards />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
      {/* <TemplateInspiration /> */}
      <FAQ />
      <Newsletter />
    </div>
  );
}
