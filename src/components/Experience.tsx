import { motion } from 'framer-motion';
import { useEffect } from 'react';
import AOS from 'aos';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const experiences = [
    {
      title: 'Software Engineer',
      company: 'Intealth',
      period: 'Jun 2025 - Present',
      location: 'USA',
      achievements: [
        'Designed backend system architecture and scalable API development on the Salesforce platform using Apex and REST APIs, improving system throughput by 30%',
        'Implemented backend system design patterns and event-driven architecture using Record-Triggered Flows and asynchronous processing, reducing manual operations by 40%',
        'Optimized data access and query performance using SOQL tuning, indexing, and data modeling techniques, reducing response time by 20%',
        'Developed REST APIs and API integrations with external systems and institutional platforms using secure authentication (OAuth)',
        'Built backend data pipelines supporting batch data processing and reporting workflows for application tracking and program analytics',
        'Improved system reliability through backend performance optimization, logging and monitoring, and exception handling',
      ],
    },
    {
      title: 'Associate Software Engineer',
      company: 'Fiserv',
      period: 'Jun 2021 - Jan 2023',
      location: 'Bangalore, India',
      achievements: [
        'Developed backend development solutions for high-volume financial transaction systems improving processing efficiency by 30%',
        'Optimized concurrent workloads by analyzing API response metrics using JMeter and refining execution logic, increasing throughput by 20%',
        'Implemented CPQ-based pricing and product configuration logic using Apex and Conga tools, reducing manual quote generation time by 40%',
        'Engineered REST APIs for system integration between internal applications and external financial platforms',
        'Managed CI/CD pipelines using Jenkins and Git-based version control, reducing release cycle time by 20%',
        'Supported QA and UAT validation processes, reducing post-deployment defects by 25%',
      ],
    },
    {
      title: 'Software Engineer Trainee',
      company: 'Daze Works',
      period: 'Aug 2020 - Mar 2021',
      location: 'India',
      achievements: [
        'Assisted in developing a full-stack inventory management application using Apex, Visualforce, and JavaScript, improving tracking accuracy by 30%',
        'Supported REST API development and integration with external payment systems, improving payment success rate by 25%',
        'Contributed to automation testing using Selenium and TestNG across 200+ UI scenarios, reducing regression testing effort by 40%',
        'Worked on backend workflows using Apex and Process Builder for lead-to-cash processes',
        'Enhanced performance improvements by refining Visualforce rendering and backend execution paths, reducing page load time by 20%',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-40 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary hidden md:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                data-aos="fade-up"
                data-aos-delay={index * 200}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-6 top-6 w-5 h-5 bg-accent rounded-full border-4 border-background animate-glow-pulse"></div>

                <div className="md:ml-20 glass-card p-8 rounded-lg hover:glow-effect transition-all">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gradient mb-2">{exp.title}</h3>
                      <div className="flex items-center gap-2 text-lg text-foreground mb-1">
                        <Briefcase className="h-5 w-5 text-accent" />
                        {exp.company}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {exp.period}
                      </div>
                    </div>
                    <span className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-mono">
                      {exp.location}
                    </span>
                  </div>

                  <ul className="space-y-3 mt-6">
                    {exp.achievements.map((achievement, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <span className="text-accent mt-1">▹</span>
                        <span className="text-muted-foreground">{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

