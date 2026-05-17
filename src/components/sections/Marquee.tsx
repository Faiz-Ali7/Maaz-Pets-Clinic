import { Heart } from 'lucide-react';
import { motion } from 'motion/react';
import Container from '../layout/Container';

const Marquee = () => {
  const marqueeImages = [
    "/src/assets/images/dog_running_park_1779017858478.png",
    "/src/assets/images/cat_relaxing_home_1779017882747.png",
    "/src/assets/images/hero_vet_pet_1779017816926.png",
    "/src/assets/images/vet_team_interaction_1779017908736.png",
    "/src/assets/images/puppy_recovery_1779017933108.png",
  ];

  return (
    <section className="py-24 overflow-hidden bg-brand-charcoal text-white">
      <div className="mb-12">
        <Container className="flex items-center justify-between">
          <span className="font-display text-4xl font-light italic">"Life with Happy Pets"</span>
          <div className="flex items-center gap-2 text-brand-sage">
            <Heart fill="currentColor" size={20} />
            <Heart fill="currentColor" size={20} />
            <Heart fill="currentColor" size={20} />
          </div>
        </Container>
      </div>

      <div className="flex gap-6 overflow-hidden">
        <motion.div 
          animate={{ x: [0, -100 * marqueeImages.length] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 flex-nowrap"
        >
          {[...marqueeImages, ...marqueeImages].map((src, i) => (
            <div key={i} className="flex-shrink-0 w-[450px] h-[300px] rounded-3xl overflow-hidden relative group">
              <img 
                src={src} 
                alt="Happy pet in a cinematic lifestyle moment at Maaz Pets Hospital" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale-[0.2] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-medium text-lg">Pure Joy & Recovery</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Marquee;
