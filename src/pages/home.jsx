import React from "react";
import { Link } from "lucide-react";
// import { Mail, ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Navbar */}
      <header className="w-full flex justify-between items-center py-6 px-10 bg-white shadow-sm">
        <h1 className="text-xl font-semibold">CONVERGE NG</h1>
        <nav className="hidden md:flex gap-8 text-gray-700">
          <Link to="#about" className="hover:text-black">
            About
          </Link>
          <a href="#services" className="hover:text-black">
            Services
          </a>
          <a href="#faq" className="hover:text-black">
            FAQ
          </a>
          <a href="#career" className="hover:text-black">
            Career
          </a>
          <a href="#contact" className="hover:text-black">
            Contact
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className=" flex text-center py-16 bg-gray-50">
        <div className="">
          <h1></h1>
          <p></p>
          <div className="flex">
            <Button />
            <Button />
          </div>
        </div>
        <div className="">
          <img src="{image}" alt="" />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white text-center"></section>

      {/* About Section */}
      <section className="py-20 bg-gray-50 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">
            Plan. Fund. Enjoy. The Future of Social Hangouts
          </h2>
          <p className="text-gray-600 mb-8">
            Whether it’s a birthday celebration, reunion, or hangout, Converge
            NG simplifies planning, funding, and coordination — all from your
            phone.
          </p>
          <img
            src="https://images.unsplash.com/photo-1512427691650-1b0010c69b95?auto=format&fit=crop&w=800&q=60"
            alt="Social event"
            className="rounded-2xl mx-auto shadow-lg"
          />
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-gray-700 italic mb-6">
            “Converge NG completely changed how my friends and I plan hangouts.
            The simplicity means we focus less on details and more on fun.”
          </p>
          <h4 className="font-semibold">— Aisha D., Lagos</h4>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 text-center">
        <h2 className="text-2xl font-semibold mb-6">Get In Touch</h2>
        <form className="max-w-md mx-auto flex flex-col gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none"
          />
          <Button>
            <Mail className="w-4 h-4 mr-2" /> Subscribe
          </Button>
        </form>
      </section>

      {/* Download Section */}
      <section className="py-10 text-center bg-white">
        <h3 className="text-xl font-semibold mb-4">
          Download the mobile app for free
        </h3>
        <div className="flex justify-center gap-4">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="Google Play"
            className="h-12"
          />
          <img
            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
            alt="App Store"
            className="h-12"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
