import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { EMAIL, GITHUB_URL, projects, testimonials } from "@/data/content";

export default function Home() {
  return (
    <div className="noise-bg flex min-h-screen flex-col bg-bg text-cream">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Projects projects={projects} />
        <Services />
        <Testimonials testimonials={testimonials} />
        <Contact email={EMAIL} />
      </main>
      <Footer githubUrl={GITHUB_URL} email={EMAIL} />
    </div>
  );
}
