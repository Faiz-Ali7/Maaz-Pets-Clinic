import { Star, ChevronRight, Activity, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import Container from '../layout/Container';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[95vh] flex items-center pt-20 overflow-hidden">
      <Container className="grid lg:grid-cols-2 gap-12 lg:gap-32 items-center relative z-10 py-12 md:py-20 lg:py-0">
        <div className="w-full lg:max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-brand-cream bg-brand-beige" />
              ))}
            </div>
            <div className="flex items-center gap-1 text-brand-charcoal font-medium text-sm">
              <Star size={14} fill="#FACC15" color="#FACC15" />
              <span>4.9 Rating (278 Reviews)</span>
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-medium leading-[1.1] lg:leading-[1] tracking-tight mb-8"
          >
            Maaz Pets Hospital: Compassionate Care.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-base md:text-lg text-brand-muted mb-10 leading-relaxed font-light"
          >
            Trusted 24/7 veterinary excellence in I-8 Markaz, Islamabad. Where every pet is treated with the warmth and care they deserve.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row flex-wrap gap-4"
          >
            <button className="bg-brand-charcoal text-white px-8 py-4 rounded-full font-medium hover:bg-brand-teal transition-all flex items-center justify-center gap-2 group">
              Book Appointment
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white border border-brand-beige px-8 py-4 rounded-full font-medium hover:bg-brand-beige transition-all flex items-center justify-center gap-2 text-brand-teal">
              <Activity size={18} />
              Emergency Care
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-12 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 text-sm font-medium text-brand-muted"
          >
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-brand-sage" />
              <span>Open 24 Hours</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-brand-sage" />
              <span>I-8 Markaz, Islamabad</span>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative h-[400px] sm:h-[500px] lg:h-[750px] mt-12 lg:mt-0"
        >
          <div className="absolute inset-0 bg-brand-sage/10 rounded-[60px] transform rotate-3 scale-105" />
          <img 
            src="/src/assets/images/hero_vet_pet_1779017816926.png" 
            alt="Expert veterinarian holding a puppy at Maaz Pets Hospital Islamabad" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-[50px] relative z-10 shadow-2xl"
          />
          
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-12 z-20 glass p-6 rounded-3xl shadow-xl max-w-[200px]"
          >
            <div className="bg-brand-sage w-10 h-10 rounded-full flex items-center justify-center text-white mb-3">
              <ShieldCheck size={20} />
            </div>
            <p className="text-sm font-medium leading-tight text-brand-charcoal">Advanced Surgical Care & Diagnostics</p>
          </motion.div>
        </motion.div>
      </Container>

      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-brand-sage/5 blur-[150px] -z-10 rounded-full" />
    </section>
  );
};

export default Hero;
