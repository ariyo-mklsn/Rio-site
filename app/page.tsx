import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HomeCTA from "@/components/HomeCTA";
import HomeFeatures from "@/components/HomeFeatures";
import HomeHow from "@/components/HomeHow";
import HomeValues from "@/components/HomeValues";
import HomeWho from "@/components/HomeWho";
import HomeWhy from "@/components/HomeWhy";
import LandingHero from "@/components/LandingHero";
import Image from "next/image";

export default function Home() {
  return (
    <div className="page-root relative overflow-x-hidden bg-cyan-50">
      <Header />
      <LandingHero />
      <HomeWhy />
      <HomeValues />
      <HomeHow />
      <HomeFeatures />
      <HomeWho />
      <HomeCTA />
      <Footer />
    </div>
  );
}
