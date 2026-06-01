import { motion } from 'motion/react';
import { Layers, Server, Cloud, Code, Settings, HeartPulse } from 'lucide-react';

const services = [
  {
    id: 'web-mobile',
    title: 'Web & Mobile Development',
    description: 'Design and development of responsive web applications and native mobile platforms optimized for high engagement and performance.',
    icon: Layers,
    features: ['Progressive Web Apps (PWA)', 'iOS & Android Native Apps', 'Cross-Platform Frameworks', 'Complex UI/UX Architectures'],
  },
  {
    id: 'backend',
    title: 'Backend & System Architecture',
    description: 'Centralized technology services responsible for robust server-side development, strict database administration, and API integration.',
    icon: Server,
    features: ['Microservices Architecture', 'RESTful & GraphQL APIs', 'Database Optimization', 'High-Concurrency Systems'],
  },
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure Management',
    description: 'Deploying, managing, and optimizing cloud environments to guarantee continuous scaling and highly secure data persistence.',
    icon: Cloud,
    features: ['AWS / GCP Deployments', 'Containerization (Docker/K8s)', 'CI/CD Pipelines', 'Disaster Recovery Systems'],
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description: 'Bespoke third-party software engineering for clients, managing the complete lifecycle from system analysis to deployment.',
    icon: Code,
    features: ['Requirements Engineering', 'Enterprise Systems Integration', 'Legacy System Modernization', 'Agile Delivery'],
  },
  {
    id: 'tech-ops',
    title: 'Technical Operations & Support',
    description: 'Uninterrupted service delivery achieved through meticulous application lifecycle management, process automation, and service desk operation.',
    icon: Settings,
    features: ['L1/L2/L3 Service Desk', 'Performance Monitoring', 'Process Automation', 'SLA Management'],
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Automation',
    description: 'Proactive infra-optimization, ensuring minimal downtime and preemptive automated resolution of system irregularities.',
    icon: HeartPulse,
    features: ['Real-time Telemetry', 'Automated Health Checks', 'Resource Optimization', 'Security Logging'],
  },
];

export function Services() {
  return (
    <div className="w-full bg-white pb-24">
      <div className="bg-slate-900 py-24 sm:py-32 overflow-hidden relative">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-slate-800/30 blur-3xl" />
        <div className="mx-auto max-w-[960px] px-6 lg:px-10 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[32px] font-extrabold tracking-[-1px] text-white sm:text-[42px] leading-[1.1]"
          >
              <span className="text-blue-600">Capabilities & </span>
  <span className="text-[#D4AF37]">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-[16px] leading-[1.6] text-slate-300 max-w-2xl mx-auto"
          >
            A full-stack suite encompassing engineering, cloud operations, and continuous technical support for internal and external enterprise use.
          </motion.p>
        </div>
      </div>

      <div className="mx-auto max-w-[960px] px-6 lg:px-10 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col border border-slate-100 rounded-xl p-8 hover:border-slate-200 hover:shadow-sm transition-all bg-white"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-primary-500">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-[18px] font-bold text-slate-900">{service.title}</h3>
              </div>
              <p className="text-[14px] text-slate-500 leading-relaxed flex-grow">
                {service.description}
              </p>
              <div className="mt-8 pt-6 border-t border-slate-100">
                <h4 className="text-[12px] font-semibold text-slate-900 uppercase tracking-wider mb-4">Key Capabilities</h4>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-[13px] text-slate-500">
                      <div className="h-1.5 w-1.5 rounded-full bg-slate-300 mr-3 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
