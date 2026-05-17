import { Stethoscope, ShieldCheck, Heart, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import Container from '../layout/Container';
import SectionHeading from '../ui/SectionHeading';

const About = () => {
  const features = [
    { icon: Stethoscope, title: "Modern Diagnostics", desc: "Digital X-Ray & Lab" },
    { icon: ShieldCheck, title: "Trusted Experts", desc: "Certified Veterinary Team" },
    { icon: Heart, title: "Gentle Care", desc: "Stress-free Environment" },
    { icon: Clock, title: "24/7 Availability", desc: "Emergency Response" }
  ];

  return (
    <section id="about" className="py-32 bg-brand-beige/30">
      <Container>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="/src/assets/images/clinic_interior_1779017839810.png" 
              alt="Modern and clean interior of Maaz Pets Hospital in I-8 Markaz Islamabad" 
              referrerPolicy="no-referrer"
              className="rounded-[40px] shadow-lg w-full aspect-[4/5] object-cover"
            />
            <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 -z-10 bg-brand-sage/10 rounded-[40px] rotate-6" />
          </motion.div>

          <div>
            <SectionHeading 
              subtitle="Our Philosophy"
              title="Where Every Life Matters"
            />
            <p className="text-lg text-brand-muted mb-8 leading-relaxed font-light">
              At Maaz Pets Hospital, we believe that veterinary care should be as much about empathy as it is about medical expertise. Our clinic in I-8 Markaz has been designed to provide a calming sanctuary for both pets and their humans.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8 mb-10">
              {features.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white flex-shrink-0 flex items-center justify-center text-brand-sage">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-brand-charcoal">{item.title}</h4>
                    <p className="text-sm text-brand-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-brand-sage text-white px-8 py-4 rounded-full font-medium hover:bg-brand-teal transition-all">
              Learn More About Us
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;
