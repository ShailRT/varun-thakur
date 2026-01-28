"use client";

export default function Contact() {
  return (
    <footer
      id="contact"
      className="py-24 bg-charcoal-900 border-t border-white/5"
    >
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-8">
          Let's Create Together
        </h2>
        <p className="text-gray-400 mb-12 max-w-2xl mx-auto font-light">
          Open for collaborations and new architectural challenges. Reach out to
          discuss your next visionary project.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 mb-16">
          <div className="text-center">
            <span className="block text-xs uppercase tracking-widest text-gold-500 mb-2">
              Email
            </span>
            <a
              href="mailto:varun.thakur1602@gmail.com"
              className="text-xl text-white hover:text-gold-500 transition-colors"
            >
              varun.thakur1602@gmail.com
            </a>
          </div>
          <div className="text-center">
            <span className="block text-xs uppercase tracking-widest text-gold-500 mb-2">
              Phone
            </span>
            <a
              href="tel:8587991990"
              className="text-xl text-white hover:text-gold-500 transition-colors"
            >
              +91 85879 91990
            </a>
          </div>
        </div>

        <div className="text-xs text-gray-600 uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Varun Thakur. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
