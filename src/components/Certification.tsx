import { useEffect } from 'react';
import { motion } from 'framer-motion';
import AOS from 'aos';
import { Award, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Certification = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const certifications = [
    {
      title: 'Java Programming Masterclass',
      issuer: 'Coursera',
      icon: '☕',
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'REST API Design & Development',
      issuer: 'Coursera',
      icon: '🌐',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Software Architecture Foundations',
      issuer: 'LinkedIn Learning',
      icon: '🏗️',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      title: 'Backend Development with Spring Boot',
      issuer: 'Coursera',
      icon: '🍃',
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'API Development and Microservices',
      issuer: 'Coursera',
      icon: '🧩',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      title: 'Git Essential Training',
      issuer: 'LinkedIn Learning',
      icon: '🔧',
      color: 'from-gray-500 to-slate-500',
    },
  ];

  return (
    <section id="certifications" className="py-10 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Validated expertise in Java programming, API design, software architecture, and backend engineering
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              data-aos="flip-left"
              data-aos-delay={index * 100}
              className="glass-card rounded-lg overflow-hidden hover:glow-effect transition-all group"
            >
              <div className={`h-2 bg-gradient-to-r ${cert.color}`}></div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl mb-3">{cert.icon}</div>
                  <Award className="h-6 w-6 text-accent group-hover:rotate-12 transition-transform" />
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-gradient transition-all">
                  {cert.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4">
                  Issued by {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          data-aos="fade-up"
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Continuously pursuing new certifications and staying updated with the latest industry standards 
            and best practices in software development and backend architecture.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Certification;

