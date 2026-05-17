/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Marquee from './components/sections/Marquee';
import Gallery from './components/sections/Gallery';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <main className="selection:bg-brand-sage selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Marquee />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}

