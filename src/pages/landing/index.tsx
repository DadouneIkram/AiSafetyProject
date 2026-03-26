import { Link } from "react-router";
import WhyCard from "../../components/landing/whyCard";
import FeatureCard from "../../components/landing/featureCard";
import { useState } from "react";

const links = [
  { id: "#Why", text: "Why ?" },
  { id: "#Features", text: "Features" },
  { id: "#How", text: "How It Works" },
  { id: "#Contact", text: "Contact" },
];

const whyCardsData = [
  {
    icon: "src/assets/images/landing/lock.svg",
    alt: "lock",
    title: "Prevent Unauthorized Access",
    description:
      "Keep sensitive zones secure by instantly identifying unfamiliar faces.",
  },
  {
    icon: "src/assets/images/landing/persons.svg",
    alt: "persons",
    title: "Centralize Security Monitoring",
    description:
      "Manage all safety data and alerts from one powerful dashboard",
  },
  {
    icon: "src/assets/images/landing/dashboard.svg",
    alt: "dashboard",
    title: "Ensure Safety Compliance",
    description:
      "Detect missing work wear in real time to reduce workplace accidents.",
  },
  {
    icon: "src/assets/images/landing/round-arrow.svg",
    alt: "round.svg",
    title: "Automate Risk Management",
    description:
      "Let AI continuously scan for violations so your team can focus on work.",
  },
];

const featureCardsData = [
  {
    title: "Dashboard surveillance camera",
    description:
      "Ensure worker safety with real-time detection of helmets, vests, gloves, and more. Our AI-powered system monitors PPE compliance  to prevent risks.",
    icon: "src/assets/images/landing/laptop1.png",
  },
  {
    title: "Person Zone Accessibility Detection",
    description:
      "Our AI system detects unauthorized entries in real-time, sending immediate notifications to enforce safety protocols.",
    icon: "src/assets/images/landing/laptop2.png",
  },
];

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <main className="w-full min-h-svh">
      <section
        className="w-full flex flex-col items-center justify-center px-16 pb-24 pt-6 bg-linear-to-b from-[#B5D1FF] to-white"
        id="/">
        <nav className="w-full max-w-[1312px] bg-white flex items-center justify-between px-10 py-3 rounded-3xl sticky top-2">
          <a href="#/">
            <img src="src/assets/images/logo.svg" alt="AiSafety" />
          </a>

          <button
            className="hamburger md:hidden flex items-center justify-center p-2"
            onClick={toggleMenu}
            aria-label="Toggle menu">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={
                  isMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>

          <div
            className={`menu-items md:flex md:items-center md:gap-x-10 ${
              isMenuOpen ? "flex" : "hidden"
            } flex-col md:flex-row absolute md:static top-16 left-0 w-full md:w-auto bg-white md:bg-transparent p-4 md:p-0 z-10`}>
            <div className="nav-links flex justify-center flex-grow">
              <ul className="flex flex-col md:flex-row items-center justify-center gap-y-4 md:gap-y-0 md:gap-x-10">
                {links.map((link) => (
                  <li key={link.id}>
                    <a href={link.id} onClick={() => setIsMenuOpen(false)}>
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-y-4 md:gap-y-0 md:gap-x-2 mt-4 md:mt-0">
              <Link
                className="border-2 border-primary bg-primary rounded-lg px-10 py-2 text-white"
                to="/auth/sign-in"
                onClick={() => setIsMenuOpen(false)}>
                Sign in
              </Link>
              <Link
                className="border-2 border-primary rounded-lg px-10 py-2 text-primary"
                to="/auth/sign-in"
                state={{ mode: "signup" }}
                onClick={() => setIsMenuOpen(false)}>
                Sign up
              </Link>
            </div>
          </div>
        </nav>
        <div className="max-w-[1312px]">
          <div className="w-full flex flex-col items-center justify-center gap-y-10 py-12">
            <div className="max-w-3xl flex flex-col items-center justify-center gap-y-4">
              <h2 className="text-[34px] text-center font-medium">
                AI-Powered Workplace Monitoring for Maximum Safety
              </h2>
              <p className="text-center px-8">
                Connect your cameras and let our AI detect, analyze, and secure
                every corner of your workplace in real-time.
              </p>
            </div>
            <button className="bg-primary text-white py-3 px-34 rounded-lg">
              Get started
            </button>
          </div>
          <div className="grid grid-rows-1 grid-cols-3 gap-x-14.5 px-24.5">
            <img
              className="w-full h-full object-cover"
              src="src/assets/images/landing/safety-gears.png"
              alt="safety-gears"
            />
            <img
              className="w-full h-full object-cover"
              src="src/assets/images/landing/detection1.png"
              alt="detection1"
            />
            <img
              className="w-full h-full object-cover"
              src="src/assets/images/landing/detection2.png"
              alt="detection2"
            />
          </div>
        </div>
      </section>
      <section
        id="Why"
        className="w-full flex flex-col items-center justify-center px-16 py-18.5">
        <div className="w-full max-w-[1312px] flex flex-col items-center gap-y-12">
          <div className="max-w-4xl flex flex-col items-center justify-center gap-y-4">
            <h2 className="text-[34px] text-center font-medium">
              Why Your Enterprise Needs AI-Powered Safety Detection
            </h2>
            <p className="w-2/3 text-center">
              Stay ahead of risks, protect your team, and secure your workplace
              with intelligent automation.
            </p>
          </div>
          <div className="grid grid-rows-1 grid-cols-4 gap-x-4">
            {whyCardsData.map((card) => (
              <WhyCard
                key={card.title}
                icon={card.icon}
                alt={card.alt}
                title={card.title}
                description={card.description}
              />
            ))}
          </div>
        </div>
      </section>
      <section
        id="Features"
        className="w-full bg-lightBlue flex items-center justify-center px-16 py-16.5">
        <div className="w-full max-w-[1312px] flex flex-col gap-y-12 items-center justify-center">
          <h2 className="text-[34px] font-medium text-center">Our features</h2>
          <div className="w-10/11 flex items-center justify-center gap-x-6 py-6.5 px-18 rounded-4xl bg-linear-to-r from-primary to-[#476EED]">
            <div className="flex flex-col gap-x-3 ">
              <h3 className="teext text-[28px] font-medium ">
                AI-Driven Safety & Efficiency
              </h3>
              <p className="teext text-[18px] ">
                Our AI-powered system safeguards workers in construction,
                manufacturing, and logistics. It ensures PPE compliance and
                secure zone access with 24/7 real-time monitoring and instant
                notifications.
              </p>
            </div>
            <img
              className="hidden lg:block"
              src="src/assets/images/landing/cctv.png"
              alt="cctv"
            />
          </div>
          <div className="grid grid-cols-2 grid-rows-1 gap-x-4">
            {featureCardsData.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
              />
            ))}
          </div>
        </div>
      </section>
      <section
        id="How"
        className="w-full flex flex-col items-center justify-center px-16"></section>
      <section
        id="Contact"
        className="w-full flex flex-col gap-y-13.5 px-16 pt-28.5 pb-7">
        <div className="flex items-center justify-between">
          <div className="w-3/4 flex flex-col gap-y-8">
            <p className="text-2xl">Get Started</p>
            <h3 className="text-[34px] font-medium leading-normal">
              Together, we can build a safer workplace for all.
            </h3>
          </div>
          <div className="flex flex-col items-center justify-center gap-y-6">
            <a href="">
              <img
                src="src/assets/images/landing/Facebook-dark.svg"
                alt="Facebook"
              />
            </a>
            <a href="">
              <img
                src="src/assets/images/landing/Instagram-dark.svg"
                alt="Instagram"
              />
            </a>
            <a href="">
              <img
                src="src/assets/images/landing/Twitter-dark.svg"
                alt="Twitter"
              />
            </a>
          </div>
        </div>
        <form className="w-full flex flex-col gap-y-12">
          <div className="flex items-center justify-center gap-x-8">
            <div className="w-full flex flex-col">
              <label htmlFor="name" className="text-xl">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                className="outline-none border-b border-b-[#CACACA]"
              />
            </div>
            <div className="w-full flex flex-col">
              <label htmlFor="email" className="text-xl">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                className="outline-none border-b border-b-[#CACACA]"
              />
            </div>
            <div className="w-full flex flex-col">
              <label htmlFor="phone" className="text-xl">
                Phone Number (optional)
              </label>
              <input
                type="tel"
                name="phone"
                id="phone"
                className="outline-none border-b border-b-[#CACACA]"
              />
            </div>
          </div>
          <div className="w-full flex flex-col">
            <label htmlFor="message" className="text-xl">
              Message
            </label>
            <textarea
              name="message"
              id="message"
              className="outline-none border-b border-b-[#CACACA]"
            />
          </div>
          <button
            type="button"
            className="w-fit text-white text-[16px] font-semibold py-4 px-5.5  bg-primary rounded-4xl">
            Leave us a Message 🡢
          </button>
        </form>
      </section>
      <section className="text-[16px] w-full flex items-center justify-center gap-x-24 px-14.5 py-21 bg-lightBlue">
        <div>
          <p>© 2025. All rights reserved.</p>
        </div>
        <div className="flex flex-col gap-y-2">
          <a href="#/">Home</a>
          <a href="#How">How It Works</a>
          <a href="#Features">Features</a>
        </div>
        <div className="flex flex-col gap-y-2">
          <a href="">Request a Demo</a>
          <a href="">Why ?</a>
          <a href="">Contact us</a>
        </div>
        <div className="flex flex-col gap-y-6">
          <div className="flex flex-col gap-y-2">
            <a href="mailto:support@yourcompany.com" target="_blank">
              aisafety@esi-sba.dz
            </a>

            <a href="tel:support@yourcompany.com" target="_blank">
              +213 0456-7890
            </a>

            <a href="" target="_blank">
              Sidi bel abbes, Algeria
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LandingPage;
