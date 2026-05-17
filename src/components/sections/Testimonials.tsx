import { Star } from 'lucide-react';
import Container from '../layout/Container';
import SectionHeading from '../ui/SectionHeading';

const Testimonials = () => {
  const reviews = [
    { name: "Ahmed Khan", role: "Dog Parent", text: "Maaz Pets saved my Simba's life after a major accident. The 24/7 care was incredible." },
    { name: "Sonia Malik", role: "Cat Parent", text: "Cleanest clinic I've ever visited in Islamabad. The staff genuinely loves animals." },
    { name: "Dr. Hassan", role: "Pet Owner", text: "Professionalism at its peak. The digital X-ray facilities are top-notch." }
  ];

  return (
    <section className="py-32 bg-brand-cream relative">
      <Container>
        <SectionHeading 
          subtitle="Kind Words"
          title="Loved by Islamabad's Pets"
          centered
        />

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <div key={i} className="p-8 rounded-[40px] bg-white border border-brand-beige shadow-sm relative">
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}
              </div>
              <p className="text-brand-charcoal text-lg font-light leading-relaxed mb-8 italic">"{rev.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-beige flex items-center justify-center font-display font-bold text-brand-sage">
                  {rev.name[0]}
                </div>
                <div>
                  <h4 className="font-semibold">{rev.name}</h4>
                  <p className="text-sm text-brand-muted">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
