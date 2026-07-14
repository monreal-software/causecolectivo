import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import ManifestoPreview from "@/components/home/Manifesto";
import AboutPreview from "@/components/home/AboutPreview";
import WorkLines from "@/components/home/WorkLines";
import Activities from "@/components/home/Activities";
import News from "@/components/home/News";
import ImpactStats from "@/components/home/ImpactStats";
import CallToAction from "@/components/home/CallToAction";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <ManifestoPreview />
        <AboutPreview />
        <WorkLines />
        <Activities />
        <News />
        {/* <ImpactStats /> */}
        <CallToAction />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
