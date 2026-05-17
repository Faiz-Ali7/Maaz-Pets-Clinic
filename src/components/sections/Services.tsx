import { Stethoscope, Scissors, Scan, Bug, Activity, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import Container from '../layout/Container';
import SectionHeading from '../ui/SectionHeading';

const Services = () => {
  const services = [
    { icon: Stethoscope, title: "General Checkups", desc: "Routine health examinations and preventative care." },
    { icon: Scissors, title: "Surgery & Neutering", desc: "Specialized soft tissue surgery and neutering services." },
    { icon: Scan, title: "Digital X-Ray", desc: "High-precision diagnostic imaging for accurate diagnosis." },
    { icon: Bug, title: "Infection Control", desc: "Treatment for viral and bacterial pet infections." },
    { icon: Activity, title: "ICU & Recovery", desc: "Dedicated spaces for post-surgery and critical care." },
    { icon: MessageCircle, title: "Pet Vaccination", desc: "Complete immunization schedules for all pets." }
  ];

  return (
    <section id="services" className="py-32">
      <Container>
        <SectionHeading 
          subtitle="Specialized Care"
          title="Holistic Services for Every Pet Need"
          centered
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-[32px] bg-white border border-brand-beige hover:border-brand-sage/30 hover:shadow-xl hover:shadow-brand-sage/5 transition-all group"
            >
              <div className="w-14 h-14 bg-brand-beige rounded-2xl flex items-center justify-center text-brand-sage mb-6 group-hover:bg-brand-sage group-hover:text-white transition-colors">
                <service.icon size={28} />
              </div>
              <h3 className="text-2xl font-display font-medium mb-4">{service.title}</h3>
              <p className="text-brand-muted leading-relaxed font-light">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;
