import Head from "next/head";
import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/HomeComponents/Hero/Hero";
import FeaturesSection from "@/components/HomeComponents/FeaturesSection/FeaturesSection";
import WhyChooseUs from "@/components/AboutComponents/WhyChooseUs/WhyChooseUs";
import HowItWorks from "@/components/AboutComponents/HowItWorks/HowItWorks";
import RechargeBalance from "@/components/RechargeComponents/RechargeBalance/RechargeBalance";
import HelpSection from "@/components/ContactComponents/HelpSection/HelpSection";
import ContactForm from "@/components/ContactComponents/ContactForm/ContactForm";
import MsgContact from "@/components/HomeComponents/MsgContact";

export default function Home() {
  return (
    <>
      <div className="bg-white text-black ">
        <div id="home">
          <Hero />
          <FeaturesSection />
        </div>
        <div id="about" className="pt-10 sm:p-16 md:p-24">
          <WhyChooseUs />
          <HowItWorks />
        </div>
        <div id="recharge" className="pt-10 sm:p-16 md:p-24">
          <RechargeBalance />
        </div>
        <div id="contact" className="pt-10 sm:p-16 md:p-24">
          <HelpSection />
          <ContactForm />
          <MsgContact />
        </div>
      </div>
    </>
  );
}
