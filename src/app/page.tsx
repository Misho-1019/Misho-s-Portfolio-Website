import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { EMAIL, GITHUB_URL, UPWORK_URL, projects, testimonials } from "@/data/content";
import { SITE_URL } from "@/lib/site";

const siteUrl = SITE_URL;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Misho Todorov",
  jobTitle: "Full-Stack Web Developer",
  description:
    "Full-stack web developer and AI automation specialist based in Sofia, Bulgaria.",
  url: siteUrl,
  email: EMAIL,
  sameAs: [GITHUB_URL, UPWORK_URL],
};

export default function Home() {
  return (
    <div className="noise-bg flex min-h-screen flex-col bg-bg text-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Projects projects={projects} />
        <Services />
        <Testimonials testimonials={testimonials} />
        <Contact email={EMAIL} upworkUrl={UPWORK_URL} />
      </main>
      <Footer githubUrl={GITHUB_URL} email={EMAIL} upworkUrl={UPWORK_URL} />
    </div>
  );
}
