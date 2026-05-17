import { motion } from 'motion/react';
import Container from '../layout/Container';
import SectionHeading from '../ui/SectionHeading';

const Gallery = () => {
  const galleryImages = [
    { src: "/src/assets/images/vet_team_interaction_1779017908736.png", alt: "Veterinary team interacting with a pet at Maaz Pets Hospital" },
    { src: "/src/assets/images/puppy_recovery_1779017933108.png", alt: "Puppy recovering in a clean medical environment" },
    { src: "/src/assets/images/clinic_interior_1779017839810.png", alt: "Modern diagnostic equipment and clinic interior" },
    { src: "/src/assets/images/hero_vet_pet_1779017816926.png", alt: "Professional veterinarian providing compassionate care" },
  ];

  return (
    <section id="hospital" className="py-32 section-gallery">
      <Container>
        <SectionHeading 
          subtitle="The Hospital"
          title="Modern Care Equipment"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((img, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.02 }}
              className={`rounded-[32px] overflow-hidden ${i % 2 === 0 ? 'md:row-span-2 aspect-[3/4]' : 'aspect-square'}`}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Gallery;
