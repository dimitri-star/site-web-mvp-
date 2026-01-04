import { Star, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

interface Testimonial {
  name: string;
  content: string;
  rating: number;
  date: string;
  verified?: boolean;
}

interface TestimonialSectionProps {
  overallRating: string;
  totalReviews: number;
  testimonials: Testimonial[];
  googleLogo?: boolean;
}

export function TestimonialSection({
  overallRating,
  totalReviews,
  testimonials,
  googleLogo = true,
}: TestimonialSectionProps) {
  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
            Ils nous ont fait confiance
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
            Nos clients sont satisfaits
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Google Reviews Summary */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-xl p-8 shadow-card border border-border/50 text-center lg:text-left"
          >
            <p className="font-display text-4xl font-bold text-foreground mb-3">
              {overallRating}
            </p>
            <div className="flex gap-1 justify-center lg:justify-start mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-muted-foreground text-sm mb-6">
              Basé sur {totalReviews} avis
            </p>
            {googleLogo && (
              <div className="flex justify-center lg:justify-start">
                <img
                  src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png"
                  alt="Google"
                  className="h-6 w-auto"
                />
              </div>
            )}
          </motion.div>

          {/* Testimonials */}
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-card border border-border/50"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-semibold">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.date}
                      </p>
                    </div>
                  </div>
                  {googleLogo && (
                    <img
                      src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png"
                      alt="Google"
                      className="h-4 w-auto opacity-60"
                    />
                  )}
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < testimonial.rating
                            ? "fill-primary text-primary"
                            : "fill-muted text-muted"
                        }`}
                      />
                    ))}
                  </div>
                  {testimonial.verified && (
                    <CheckCircle className="w-4 h-4 text-primary" />
                  )}
                </div>

                <p className="text-foreground/80 text-sm leading-relaxed">
                  {testimonial.content}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

