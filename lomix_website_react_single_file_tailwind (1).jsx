import React from "react";
import { motion } from "framer-motion";

// Single-file React component for Lomix (TailwindCSS required in host project)
// Replace placeholder images and links with real assets.

export default function LomixSite() {
  return (
    <div className="min-h-screen text-gray-800 bg-white font-sans">
      {/* NAV */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-slate-900 to-blue-700 flex items-center justify-center text-white font-bold">L</div>
            <div>
              <div className="font-semibold">Lomix</div>
              <div className="text-xs text-gray-500">Packaging • QR Menus • Websites</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:text-blue-700">Services</a>
            <a href="#portfolio" className="hover:text-blue-700">Portfolio</a>
            <a href="#about" className="hover:text-blue-700">About</a>
            <a href="#contact" className="hover:text-blue-700">Contact</a>
            <a href="#" className="px-4 py-2 bg-blue-700 text-white rounded-md">Request Sample Kit</a>
          </nav>
          <div className="md:hidden">
            <button aria-label="menu" className="p-2">☰</button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <main>
        <section className="relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl md:text-4xl font-bold leading-tight"
              >
                Helping Restaurants Look Premium — From Packaging to QR Menus.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="mt-4 text-gray-600"
              >
                We’re Lomix. We help restaurants build identity through packaging, QR menus, and digital presence. Whether you’re a café, cloud kitchen, or dine-in restaurant, we offer a complete solution to elevate your brand.
              </motion.p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#contact" className="inline-flex items-center gap-2 px-5 py-3 bg-blue-700 text-white rounded-md shadow">Request Sample Kit</a>
                <a href="#services" className="inline-flex items-center gap-2 px-5 py-3 border border-gray-200 rounded-md">See Services</a>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {/* Three small feature badges */}
                <div className="p-3 border rounded text-center">
                  <div className="text-sm font-semibold">Custom Packaging</div>
                  <div className="text-xs text-gray-500">Bags, boxes & bottles</div>
                </div>
                <div className="p-3 border rounded text-center">
                  <div className="text-sm font-semibold">QR Menus</div>
                  <div className="text-xs text-gray-500">Contactless & trackable</div>
                </div>
                <div className="p-3 border rounded text-center">
                  <div className="text-sm font-semibold">Websites</div>
                  <div className="text-xs text-gray-500">Mobile-first & SEO-friendly</div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 flex items-center justify-center">
              {/* Hero image + QR overlay - replace src with your branded photo */}
              <div className="relative w-full max-w-md">
                <img src="/assets/hero-packaging.jpg" alt="Branded packaging with QR" className="rounded-lg shadow-lg object-cover w-full h-72 md:h-96" />
                <div className="absolute bottom-6 right-6 bg-white p-2 rounded-lg border shadow-sm">
                  <img src="/assets/qr-sample.png" alt="QR code sample" className="w-20 h-20" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK INTRO + SERVICES HIGHLIGHT */}
        <section id="services" className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard
              title="Branded Packaging"
              icon="📦"
              desc="Custom bags, containers and bottles printed with your logo and design."
            />
            <ServiceCard
              title="QR Menu Integration"
              icon="🔗"
              desc="QR codes printed on packaging that link customers directly to your digital menu. Track clicks and update menus instantly."
            />
            <ServiceCard
              title="Website Creation"
              icon="🌐"
              desc="Mobile-friendly websites tailored for restaurants: menu pages, galleries, contact forms and SEO-ready structure."
            />
          </div>

          {/* Testimonials / Client Logos */}
          <div className="mt-12 bg-gray-50 p-6 rounded-lg">
            <h3 className="font-semibold text-lg">What early clients say</h3>
            <div className="mt-4 grid md:grid-cols-3 gap-6 items-center">
              <div className="col-span-2">
                <blockquote className="italic text-gray-700">“Lomix helped us turn our packaging into a marketing tool. Customers love the QR menu!”</blockquote>
                <div className="mt-3 text-sm text-gray-500">— Ria, Owner @ The Corner Café</div>
              </div>
              <div className="flex gap-3 items-center justify-end">
                {/* Mock logos */}
                <div className="w-20 h-8 bg-gray-200 rounded flex items-center justify-center text-xs">Logo A</div>
                <div className="w-20 h-8 bg-gray-200 rounded flex items-center justify-center text-xs">Logo B</div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES DETAIL */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold">Services in detail</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-8">
            <ServiceDetail
              title="Branded Packaging"
              bullets={["Boosts brand recall","Enhances customer experience","Eco-friendly options"]}
              imgSrc="/assets/packaging-samples.jpg"
            />
            <ServiceDetail
              title="QR Menu Integration"
              bullets={["Contactless ordering","Easy menu updates","Trackable analytics (clicks, visits)"]}
              imgSrc="/assets/qr-demo.jpg"
            />
            <ServiceDetail
              title="Website Creation"
              bullets={["Builds trust & professionalism","Improves SEO","Enables direct customer engagement"]}
              imgSrc="/assets/site-mockup.jpg"
            />
          </div>

          {/* Pricing Tiers */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold">Pricing tiers</h3>
            <div className="mt-6 grid md:grid-cols-3 gap-6">
              <PricingCard name="Basic" price="Contact" items={["Packaging only"]} note="Ideal for small cafés, takeout joints" />
              <PricingCard name="Branded" price="Contact" items={["Packaging + logo/design"]} note="Ideal for mid-sized restaurants" emphasized />
              <PricingCard name="Premium" price="Contact" items={["Packaging + QR + website"]} note="Cloud kitchens, upscale restaurants" />
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="max-w-6xl mx-auto px-6 py-16 bg-white">
          <h2 className="text-2xl font-bold">Portfolio</h2>
          <p className="mt-2 text-gray-600">Sample packaging kits, QR menu demos and website previews.</p>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <PortfolioItem title="Eco Kit" imgSrc="/assets/kit-eco.jpg" />
            <PortfolioItem title="Glossy Set" imgSrc="/assets/kit-gloss.jpg" />
            <PortfolioItem title="Minimal Box" imgSrc="/assets/kit-min.jpg" />
          </div>

          <div className="mt-10">
            <h3 className="font-semibold">Before & After</h3>
            <div className="mt-4 grid md:grid-cols-2 gap-6">
              <BeforeAfter beforeSrc="/assets/before.jpg" afterSrc="/assets/after.jpg" />
              <BeforeAfter beforeSrc="/assets/before2.jpg" afterSrc="/assets/after2.jpg" />
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold">About Lomix</h2>
              <p className="mt-4">Hello ji, main hoon Dhruv, aur yeh hai ek real journey—jahan har kadam per seekh hai.</p>
              <p className="mt-3 text-gray-600">To help food businesses grow through smart design and digital tools. We believe every restaurant deserves to look premium—online and offline.</p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <ValueCard title="Trust" desc="We deliver what we promise" />
                <ValueCard title="Creativity" desc="Every brand deserves a unique identity" />
                <ValueCard title="Simplicity" desc="Easy solutions, big impact" />
                <ValueCard title="Growth" desc="We grow with our clients" />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <img src="/assets/founder.jpg" alt="Founder Dhruv" className="rounded-lg shadow-md object-cover h-64 w-full" />
              <img src="/assets/behind-1.jpg" alt="Behind the scenes" className="rounded-lg shadow-md object-cover h-40 w-full" />
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="max-w-6xl mx-auto px-6 py-16 bg-gray-50 rounded-lg mx-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold">Get in touch</h2>
              <p className="mt-2 text-gray-600">Want a free sample kit? Let’s talk.</p>

              {/* WhatsApp floating link & contact details */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white">W</div>
                  <div>
                    <div className="text-sm font-semibold">WhatsApp</div>
                    <div className="text-xs text-gray-500">+91 98765 43210</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white">E</div>
                  <div>
                    <div className="text-sm font-semibold">Email</div>
                    <div className="text-xs text-gray-500">hello@lomix.example</div>
                  </div>
                </div>
              </div>

              {/* Optional: small embedded map placeholder */}
              <div className="mt-6">
                <div className="w-full h-40 bg-gray-200 rounded flex items-center justify-center text-sm text-gray-500">Google Map placeholder</div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Thanks! We\'ll reach out soon.'); }}>
                <div>
                  <label className="text-sm">Name</label>
                  <input required className="mt-1 block w-full rounded-md border px-3 py-2" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-sm">Business Name</label>
                  <input required className="mt-1 block w-full rounded-md border px-3 py-2" placeholder="Restaurant or brand name" />
                </div>
                <div>
                  <label className="text-sm">Phone Number</label>
                  <input required className="mt-1 block w-full rounded-md border px-3 py-2" placeholder="Phone number" />
                </div>
                <div>
                  <label className="text-sm">Message / Service Interest</label>
                  <textarea required className="mt-1 block w-full rounded-md border px-3 py-2" rows={4} placeholder="Tell us about your needs" />
                </div>
                <div>
                  <button type="submit" className="px-5 py-3 bg-blue-700 text-white rounded-md">Request Now</button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-12 border-t">
          <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
            <div>© {new Date().getFullYear()} Lomix — All rights reserved.</div>
            <div className="mt-3 md:mt-0">Designed with ♥ for restaurants</div>
          </div>
        </footer>
      </main>

      {/* Floating WhatsApp button */}
      <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="fixed right-6 bottom-6 bg-green-600 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.01A9 9 0 1 1 12 3a9 9 0 0 1 9 9.01z" />
        </svg>
      </a>
    </div>
  );
}


/* ------------------ Helper subcomponents ------------------ */

function ServiceCard({ title, icon, desc }) {
  return (
    <motion.div whileHover={{ y: -6 }} className="p-6 border rounded-lg">
      <div className="text-2xl">{icon}</div>
      <div className="mt-4 font-semibold">{title}</div>
      <div className="mt-2 text-sm text-gray-600">{desc}</div>
    </motion.div>
  );
}

function ServiceDetail({ title, bullets, imgSrc }) {
  return (
    <div className="p-4 border rounded-lg">
      <img src={imgSrc} alt={title} className="rounded-md object-cover w-full h-36" />
      <h4 className="mt-3 font-semibold">{title}</h4>
      <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function PricingCard({ name, price, items, note, emphasized }) {
  return (
    <div className={`p-6 rounded-lg border ${emphasized ? 'border-blue-700 shadow-lg' : ''}`}>
      <div className="flex items-center justify-between">
        <div className="font-semibold">{name}</div>
        <div className="text-sm text-gray-500">{price}</div>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-gray-700">
        {items.map((it, i) => <li key={i}>• {it}</li>)}
      </ul>
      <div className="mt-4 text-xs text-gray-500">{note}</div>
      <div className="mt-6">
        <button className={`w-full px-4 py-2 rounded ${emphasized ? 'bg-blue-700 text-white' : 'border'}`}>Request Quote</button>
      </div>
    </div>
  );
}

function PortfolioItem({ title, imgSrc }) {
  return (
    <div className="border rounded overflow-hidden">
      <img src={imgSrc} alt={title} className="object-cover w-full h-48" />
      <div className="p-3">
        <div className="font-semibold">{title}</div>
      </div>
    </div>
  );
}

function BeforeAfter({ beforeSrc, afterSrc }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="text-center border rounded overflow-hidden">
        <img src={beforeSrc} alt="before" className="w-full h-48 object-cover" />
        <div className="p-2 text-xs text-gray-500">Before</div>
      </div>
      <div className="text-center border rounded overflow-hidden">
        <img src={afterSrc} alt="after" className="w-full h-48 object-cover" />
        <div className="p-2 text-xs text-gray-500">After</div>
      </div>
    </div>
  );
}

function ValueCard({ title, desc }) {
  return (
    <div className="p-3 border rounded">
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-gray-600">{desc}</div>
    </div>
  );
}
