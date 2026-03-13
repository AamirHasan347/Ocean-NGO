"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Search,
  Waves,
  Droplets,
  Fish,
  Anchor,
  ArrowRight,
  Shield,
  Recycle,
  Twitter,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 relative">
      {/* ========================================
        FLOATING "DYNAMIC ISLAND" NAVBAR
        ========================================
      */}
      <motion.nav
        initial={{ y: -100, opacity: 0, x: "-50%" }}
        animate={{ y: 0, opacity: 1, x: "-50%" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-6 left-1/2 z-50 flex items-center justify-between w-[90%] max-w-5xl px-3 py-2 bg-ocean-dark/85 backdrop-blur-xl rounded-full shadow-2xl border border-white/10"
      >
        <div className="flex items-center gap-2 pl-3">
          <div className="bg-ocean-primary/20 p-2 rounded-full">
            <Waves className="text-ocean-primary h-5 w-5" />
          </div>
          <span className="text-xl font-black text-white tracking-tight hidden sm:block">
            Ocean<span className="text-ocean-primary">Save</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-300">
          <a href="#" className="hover:text-white transition-colors">
            Discover
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Initiatives
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Resources
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Community
          </a>
        </div>

        <div className="flex items-center gap-2 pr-1">
          <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 transition cursor-pointer mr-2">
            <Search className="h-4 w-4 text-slate-300" />
          </div>
          <Button className="bg-ocean-primary hover:bg-cyan-400 text-ocean-dark font-bold rounded-full px-6 py-5 h-auto transition-transform hover:scale-105 shadow-lg shadow-cyan-500/20">
            Donate Now
          </Button>
        </div>
      </motion.nav>

      {/* ========================================
        HERO SECTION 
        ========================================
      */}
      <section className="relative bg-ocean-dark text-white pt-32 md:pt-40 z-20 flex flex-col">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="container mx-auto px-6 text-center relative z-40 max-w-4xl"
        >
          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight"
          >
            The Intuitive <br /> Ocean Framework
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            OceanSave is an open-source global initiative dedicated to cleaning
            our waters, protecting marine life, and building a sustainable
            future with a great volunteer experience in mind.
          </motion.p>
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button className="bg-ocean-primary hover:bg-cyan-400 text-ocean-dark font-bold px-8 py-6 text-lg rounded-sm shadow-lg shadow-cyan-500/40 transition-all">
              Get Started
            </Button>
            <Button
              variant="outline"
              className="bg-white text-ocean-dark hover:bg-slate-100 border-none px-8 py-6 text-lg rounded-sm transition-all duration-300 shadow-xl"
            >
              Discover More
            </Button>
          </motion.div>
        </motion.div>

        <div className="h-[200px] md:h-[350px] w-full relative z-10"></div>

        <div className="absolute bottom-0 left-0 w-full leading-none z-0">
          <div
            className="absolute bottom-[40%] right-[10%] w-64 h-64 opacity-40 z-0"
            style={{
              backgroundImage: "radial-gradient(#00B4D8 3px, transparent 3px)",
              backgroundSize: "24px 24px",
            }}
          ></div>
          <svg
            viewBox="0 0 1440 250"
            preserveAspectRatio="none"
            className="relative block w-full h-[150px] md:h-[280px] z-10"
          >
            <path
              fill="#F8FAFC"
              d="M0,250 L1440,250 L1440,0 C1250,0 1200,180 900,180 L200,180 L120,250 Z"
            />
          </svg>
        </div>

        {/* Working YouTube Video Player */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.3,
            type: "spring",
            stiffness: 50,
          }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[45%] w-full max-w-[1000px] px-6 z-30"
        >
          <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border-4 md:border-8 border-white/10 aspect-video w-full bg-slate-900 group">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/LXb3EKWsInQ?autoplay=0&controls=1"
              title="Ocean Conservation Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>
      </section>

      {/* ========================================
        TRUST LOGOS 
        ========================================
      */}
      <section className="bg-slate-50 pt-40 md:pt-72 pb-20 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            className="text-center"
          >
            <p className="text-sm font-bold text-ocean-dark tracking-widest uppercase mb-10">
              Organizations Trusting in Us
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 text-slate-800">
              <div className="flex items-center gap-2 font-black text-2xl hover:text-ocean-primary transition cursor-pointer">
                <Droplets className="h-8 w-8 text-ocean-primary" /> AquaLife
              </div>
              <div className="flex items-center gap-2 font-black text-2xl hover:text-ocean-primary transition cursor-pointer">
                <Fish className="h-8 w-8 text-ocean-primary" /> MarineBio
              </div>
              <div className="flex items-center gap-2 font-black text-2xl hover:text-ocean-primary transition cursor-pointer">
                <Waves className="h-8 w-8 text-ocean-primary" /> CoastGuard
              </div>
              <div className="flex items-center gap-2 font-black text-2xl hover:text-ocean-primary transition cursor-pointer">
                <Anchor className="h-8 w-8 text-ocean-primary" /> SeaSafe
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================
        IMPACT STATS 
        ========================================
      */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200"
          >
            <motion.div variants={fadeInUp} className="p-4">
              <h3 className="text-5xl font-extrabold text-ocean-dark mb-2">
                2.5M+
              </h3>
              <p className="text-slate-500 font-medium uppercase tracking-wider text-sm">
                Pounds of Trash Removed
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="p-4">
              <h3 className="text-5xl font-extrabold text-ocean-primary mb-2">
                15,000
              </h3>
              <p className="text-slate-500 font-medium uppercase tracking-wider text-sm">
                Active Global Volunteers
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="p-4">
              <h3 className="text-5xl font-extrabold text-ocean-accent mb-2">
                120
              </h3>
              <p className="text-slate-500 font-medium uppercase tracking-wider text-sm">
                Marine Habitats Restored
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ========================================
        ABOUT SECTION 
        ========================================
      */}
      <section className="relative py-32 bg-ocean-light z-10 overflow-hidden">
        <div
          className="absolute inset-0 bg-ocean-dark"
          style={{ clipPath: "polygon(0 6%, 100% 0%, 100% 94%, 0% 100%)" }}
        ></div>
        <div className="container mx-auto px-6 relative z-20">
          <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="lg:w-1/2 text-white"
            >
              <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                About
              </h2>
              <p className="text-xl text-slate-300 mb-12 leading-relaxed max-w-lg">
                The journey of how the OceanSave initiative was built starting
                with small coastal cleanups to creating a magical global network
                that the whole world can discover.
              </p>

              <div className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase">
                <span className="text-white hover:text-ocean-primary cursor-pointer transition">
                  Discover
                </span>
                <span className="text-slate-500">{">"}</span>
                <span className="text-ocean-primary">About</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-[12px] border-white/5 backdrop-blur-sm">
                <Image
                  src="https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=1000&auto=format&fit=crop"
                  alt="Team volunteering"
                  width={600}
                  height={500}
                  className="w-full object-cover h-[350px] md:h-[450px]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================
        STORY SECTION 
        ========================================
      */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-ocean-dark mb-10 leading-tight"
          >
            Three years ago, marine biologists and local communities were open
            sourcing their data to build conservation applications.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center gap-4"
          >
            <Button
              variant="outline"
              className="border-ocean-dark text-ocean-dark rounded-full px-8 hover:bg-ocean-dark hover:text-white transition"
            >
              Our Story
            </Button>
            <Button
              variant="outline"
              className="border-slate-300 text-slate-500 rounded-full px-8 hover:bg-ocean-primary hover:text-ocean-dark hover:border-ocean-primary transition"
            >
              Team
            </Button>
            <Button
              variant="outline"
              className="border-slate-300 text-slate-500 rounded-full px-8 hover:bg-ocean-primary hover:text-ocean-dark hover:border-ocean-primary transition"
            >
              Office
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ========================================
        INITIATIVES CARDS 
        ========================================
      */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-ocean-dark mb-4">
              Our Core Initiatives
            </h2>
            <p className="text-slate-600">
              We focus our resources on areas that create the highest impact for
              marine ecosystems globally.
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: "Plastic Recovery",
                icon: Recycle,
                desc: "Deploying advanced filtration systems in major river mouths to catch plastic before it reaches the sea.",
              },
              {
                title: "Coral Restoration",
                icon: Fish,
                desc: "Partnering with marine biologists to plant climate-resilient coral fragments in dying reef zones.",
              },
              {
                title: "Policy Advocacy",
                icon: Shield,
                desc: "Working alongside global governments to establish protected marine sanctuaries and limit industrial fishing.",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-slate-50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-slate-100 group cursor-pointer hover:-translate-y-2"
              >
                <div className="bg-ocean-light w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:bg-ocean-primary transition-colors">
                  <item.icon className="text-ocean-dark group-hover:text-white h-7 w-7 transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-ocean-dark mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {item.desc}
                </p>
                <div className="flex items-center text-ocean-primary font-bold group-hover:translate-x-2 transition-transform">
                  Learn more <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ========================================
        FOOTER CALL TO ACTION 
        ========================================
      */}
      <section className="py-32 bg-ocean-dark text-center text-white relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h3 className="text-4xl md:text-6xl font-extrabold mb-6">
            Ready to make a splash?
          </h3>
          <p className="text-slate-300 mb-10 max-w-2xl mx-auto text-xl">
            Every drop counts. Join thousands of volunteers worldwide and start
            making a tangible difference today.
          </p>
          <Button className="bg-ocean-accent hover:bg-orange-500 text-white font-bold px-12 py-8 text-xl rounded-full shadow-[0_0_30px_rgba(255,159,28,0.4)] transition-transform hover:-translate-y-1">
            Join the Movement Today
          </Button>
        </motion.div>
      </section>

      {/* ========================================
        MINIMAL FOOTER
        ========================================
      */}
      <footer className="bg-[#012A5E] text-slate-300 py-12 border-t border-white/10 relative z-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-xl font-bold text-white tracking-tighter">
            <Waves className="text-ocean-primary h-6 w-6" />
            <span>
              Ocean<span className="text-ocean-primary">Save</span>
            </span>
          </div>

          <div className="flex gap-8 text-sm font-medium">
            <a href="#" className="hover:text-ocean-primary transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-ocean-primary transition">
              Terms of Service
            </a>
            <a href="#" className="hover:text-ocean-primary transition">
              Contact Us
            </a>
          </div>

          <div className="flex gap-4">
            <a
              href="#"
              className="p-2 bg-white/5 rounded-full hover:bg-ocean-primary hover:text-ocean-dark transition"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-white/5 rounded-full hover:bg-ocean-primary hover:text-ocean-dark transition"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-white/5 rounded-full hover:bg-ocean-primary hover:text-ocean-dark transition"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-white/5 rounded-full hover:bg-ocean-primary hover:text-ocean-dark transition"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div className="text-center text-xs text-slate-500 mt-8">
          © {new Date().getFullYear()} OceanSave Initiative. All rights
          reserved.
        </div>
      </footer>
    </main>
  );
}
