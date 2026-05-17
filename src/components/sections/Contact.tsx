import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';
import Container from '../layout/Container';
import SectionHeading from '../ui/SectionHeading';

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-brand-beige">
      <Container>
        <div className="bg-white rounded-[40px] md:rounded-[60px] p-6 sm:p-12 lg:p-20 shadow-xl grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <SectionHeading 
              subtitle="Get In Touch"
              title="We're Here 24/7 When You Need Us"
            />
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-16 h-16 rounded-3xl bg-brand-cream border border-brand-beige flex items-center justify-center text-brand-sage flex-shrink-0">
                  <MapPin size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-display font-medium mb-2">Location</h4>
                  <p className="text-brand-muted leading-relaxed">
                    Shop #11 Basement, Zaki Centre,<br />I-8 Markaz, Islamabad
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-16 h-16 rounded-3xl bg-brand-cream border border-brand-beige flex items-center justify-center text-brand-sage flex-shrink-0">
                  <Phone size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-display font-medium mb-2">Emergency Hub</h4>
                  <p className="text-brand-muted leading-relaxed font-semibold text-2xl">+92 333 7441564</p>
                </div>
              </div>

              <div className="pt-8 flex gap-4">
                <button className="bg-[#25D366] text-white px-8 py-4 rounded-full font-medium flex items-center gap-3 hover:shadow-lg transition-all">
                  <MessageCircle size={20} />
                  WhatsApp Now
                </button>
                <button className="bg-brand-charcoal text-white px-8 py-4 rounded-full font-medium hover:bg-brand-teal transition-all">
                  Get Directions
                </button>
              </div>
            </div>
          </div>

          <div className="h-full min-h-[400px] bg-brand-beige rounded-[40px] overflow-hidden relative">
            <div className="absolute inset-0 bg-brand-beige flex flex-col items-center justify-center p-12 text-center">
              <MapPin size={48} className="text-brand-sage mb-6 animate-bounce" />
              <h4 className="text-2xl font-display font-medium mb-2">Visit Our Center</h4>
              <p className="text-brand-muted max-w-xs">Zaki Centre, I-8 Markaz, Islamabad. Easy access with underground parking.</p>
              <div className="mt-8 p-4 bg-white border border-brand-beige rounded-2xl w-full text-left">
                <div className="flex items-center gap-2 mb-2">
                  <Clock size={16} className="text-brand-sage" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted">Surgery Hours</span>
                </div>
                <p className="text-sm font-medium">Available 24/7 for Emergencies</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
