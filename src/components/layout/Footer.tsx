import { Heart, Instagram, Facebook, Plus } from 'lucide-react';
import Container from './Container';

const Footer = () => {
  return (
    <footer className="bg-brand-cream pt-32 pb-12 border-t border-brand-beige">
      <Container>
        <div className="grid md:grid-cols-4 gap-12 pb-24">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-sage rounded-lg flex items-center justify-center text-white">
                <Heart size={16} fill="currentColor" />
              </div>
              <span className="font-display font-semibold text-xl tracking-tight">Maaz Pets</span>
            </div>
            <p className="text-brand-muted text-sm leading-relaxed mb-6">
              The premier veterinary choice for pet owners in Islamabad. Excellence in care since 2012.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-brand-beige flex items-center justify-center text-brand-muted hover:bg-brand-sage hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-beige flex items-center justify-center text-brand-muted hover:bg-brand-sage hover:text-white transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 md:col-span-2">
            <div>
              <h5 className="font-display font-bold text-sm uppercase tracking-widest mb-8">Navigation</h5>
              <ul className="space-y-4">
                {['Home', 'Services', 'About Us', 'Contact'].map(link => (
                  <li key={link}><a href="#" className="text-brand-muted hover:text-brand-sage transition-colors text-sm">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-display font-bold text-sm uppercase tracking-widest mb-8">Categories</h5>
              <ul className="space-y-4">
                {['Dog Care', 'Cat Treatment', 'Emergency', 'Lab & X-Ray'].map(link => (
                  <li key={link}><a href="#" className="text-brand-muted hover:text-brand-sage transition-colors text-sm">{link}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-1">
            <h5 className="font-display font-bold text-sm uppercase tracking-widest mb-8">Newsletter</h5>
            <p className="text-brand-muted text-sm mb-6">Get pet health tips delivered weekly.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white border border-brand-beige rounded-full px-4 py-2 w-full text-sm outline-none focus:border-brand-sage" />
              <button className="bg-brand-sage text-white p-2 rounded-full"><Plus size={20} /></button>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-beige pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-medium text-brand-muted">
          <p>© 2026 Maaz Pets Hospital. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-charcoal">Privacy Policy</a>
            <a href="#" className="hover:text-brand-charcoal">Terms of Service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
