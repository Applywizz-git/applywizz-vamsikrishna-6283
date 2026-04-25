import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Mail, Phone, MapPin, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CountUp from 'react-countup';

const Hero = () => {
  const stats = [
    { value: 3, label: 'Years Experience', suffix: '+' },
    { value: 40, label: 'Reduction in Release Time', suffix: '%' },
    { value: 30, label: 'Downtime Reduced', suffix: '%' },
    { value: 75, label: 'Critical Incidents Reduced', suffix: '%' },
  ];

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-accent font-mono mb-4"
            >
              Hello, I'm
            </motion.p>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Vamsi Krishna Gali
            </h1>

            <div className="text-2xl md:text-3xl text-muted-foreground mb-6 h-12">
              <TypeAnimation
                sequence={[
                  'Software Developer',
                  2000,
                  'Backend Engineer',
                  2000,
                  'API Specialist',
                  2000,
                  'Java Expert',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-gradient"
              />
            </div>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              Software Developer with 3+ years of experience in backend development and application development, 
              building scalable systems and web applications using Java, Apex (Java-based), and REST APIs.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <Button asChild className="group">
                <a href="/VAMSI_KRISHNA_GALI_Resume.pdf" download>
                  <Download className="mr-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
                  Download Resume
                </a>
              </Button>
              <Button asChild variant="outline" className="group">
                <a href="#projects">
                  View Projects
                  <motion.div
                    className="ml-2 inline-block"
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    ↓
                  </motion.div>
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" />
                Charlotte, NC
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" />
                +1 (201) 680-1594
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" />
                Vamsikrishnaft2026@gmail.com
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <motion.a
                href="https://www.linkedin.com/in/vamsigali23/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-3 glass-card rounded-full hover:glow-effect transition-all"
              >
                <Linkedin className="h-5 w-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Branded Identity Card (Replacing Profile Image) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              className="relative w-full max-w-md mx-auto aspect-[3/4]"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* The Main Card */}
              <div className="absolute inset-0 bg-accent rounded-[2rem] overflow-hidden shadow-2xl flex flex-col items-center justify-center p-8 text-center group">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
                  <div className="absolute -top-20 -left-20 w-80 h-80 border-[40px] border-background rounded-full" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20rem] font-bold text-background select-none opacity-10">
                    V
                  </div>
                </div>

                {/* Card Content */}
                <div className="relative z-10 w-full space-y-6">
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <h2 className="text-4xl md:text-5xl font-black text-background leading-tight uppercase tracking-tighter">
                      Vamsi<br />Krishna<br />Gali
                    </h2>
                  </motion.div>
                  
                  <div className="h-px w-16 bg-background mx-auto opacity-50" />
                  
                  <p className="text-lg md:text-xl font-bold text-background/80 tracking-[0.2em] uppercase">
                    Software Developer
                  </p>

                  <div className="flex flex-wrap justify-center gap-2 pt-8">
                    {['Java', 'Apex', 'REST API', 'JavaScript'].map((skill) => (
                      <span 
                        key={skill}
                        className="px-4 py-2 bg-background/10 backdrop-blur-md border border-background/20 rounded-full text-sm font-bold text-background uppercase tracking-wider"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Inner Border Decorative */}
                <div className="absolute inset-4 border-2 border-background/10 rounded-[1.5rem] pointer-events-none" />
              </div>

              {/* Card Outer Glow */}
              <div className="absolute -inset-4 bg-accent/20 blur-3xl -z-10 rounded-[3rem]" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;



