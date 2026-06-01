import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, Building2, GraduationCap, MonitorSmartphone, Cloud, Database } from 'lucide-react';

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="mx-auto max-w-[960px] pt-[60px] pb-[40px] px-6 lg:px-10 flex flex-col lg:flex-row gap-10 items-center">
        <div className="flex-1 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <span className="inline-block bg-primary-100 text-primary-500 uppercase tracking-[0.5px] font-semibold text-[12px] px-3 py-1 rounded-full">
              EdTech First & Enterprise Ready
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[42px] leading-[1.1] font-extrabold tracking-[-1px] mb-5"
          >
            <span className="text-[#1E3A8A]">Building Scalable Digital Solutions</span>{' '}
            <span className="text-[#D4AF37]">for the Future</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[16px] leading-[1.6] text-slate-500 mb-8 max-w-[500px]"
          >
            End-to-end software development focusing on security, scalability, and performance. We empower students, parents, and educational institutions with robust digital ecosystems.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex gap-4"
          >
            <Link
              to="/contact"
              className="px-6 py-3 rounded-md text-[14px] font-semibold bg-primary-500 text-white cursor-pointer"
            >
              <span className = "text-[#D4AF37]">Explore Platforms</span>
            </Link>
            <Link 
              to="/services" 
              className="px-6 py-3 rounded-md text-[14px] font-semibold border border-slate-200 bg-white text-slate-900 cursor-pointer"
            >
              Technical Ops
            </Link>
          </motion.div>
        </div>
        
        <div className="flex-1 bg-slate-200 h-[320px] rounded-[20px] flex items-center justify-center text-slate-400 font-semibold w-full">
          <img 
            src="/infra.jpeg" 
            alt="Detailed Educational API Platform Infrastructure Map" 
            className="max-h-full max-w-full object-contain p-4"
          />
        </div>
      </section>      {/* Industry Focus / Value Prop */}
      <section className="mx-auto max-w-[960px] pb-[60px] px-6 lg:px-10">
        <div className="bg-slate-900 p-8 lg:p-8 rounded-2xl text-[#C9A227] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <h2 className="text-[24px] font-bold mb-2">Specialized in Education</h2>
            <p className="text-[14px] opacity-80">Primary focus on creating seamless ecosystems for institutions, educators, and learners.</p>
          </div>
          <div className="flex gap-10">
            <div className="text-center">
              <div className="text-[28px] font-bold text-primary-500">99.9%</div>
              <div className="text-[11px] uppercase opacity-60 font-semibold tracking-wide mt-1">Uptime SLA</div>
            </div>
            <div className="text-center">
              <div className="text-[28px] font-bold text-primary-500">256-bit</div>
              <div className="text-[11px] uppercase opacity-60 font-semibold tracking-wide mt-1">Security Std</div>
            </div>
            <div className="text-center">
              <div className="text-[28px] font-bold text-primary-500">Global</div>
              <div className="text-[11px] uppercase opacity-60 font-semibold tracking-wide mt-1">Infrastructure</div>
            </div>
          </div>
        </div>
      </section>

 {/* Services Overview */}
<section className="mx-auto max-w-[960px] px-6 lg:px-10 pb-10">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {[
      { title: 'Web & Mobile Dev', desc: 'Full-stack development of cross-platform applications tailored for high-traffic educational environments.', icon: MonitorSmartphone },
      { title: 'Cloud & Backend', desc: 'Advanced system architecture, API management, and cloud infrastructure for mission-critical reliability.', icon: Cloud },
      { title: 'Custom Software', desc: 'From lifecycle management to process automation, we deliver bespoke solutions for third-party enterprises.', icon: Database },
    ].map((service, i) => (
      <motion.div 
        key={service.title}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1 }}
        className="group bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
      >
        {/* Icon */}
        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-[#1E3A8A] mb-4 group-hover:bg-[#1E3A8A] group-hover:text-[#D4AF37] transition-all duration-300">
          <service.icon className="h-5 w-5" />
        </div>

        {/* Title */}
        <h3 className="text-[18px] font-bold mb-[10px] text-[#1E3A8A] group-hover:text-[#D4AF37] transition-colors duration-300">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-[13px] leading-[1.5] text-slate-500 group-hover:text-slate-600 transition-colors duration-300">
          {service.desc}
        </p>
      </motion.div>
    ))}
  </div>
</section>

      {/* CTA Section */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-[960px] px-6 lg:px-10">
          <div className="bg-slate-900 rounded-[20px] p-8 sm:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="absolute inset-x-0 bottom-0 top-1/2 left-1/2 -ml-[40rem] -mt-[30rem] w-[80rem] bg-[radial-gradient(ellipse_at_center,theme(colors.slate.800)_0%,transparent_100%)] opacity-30 blur-3xl z-0" />
            
            <div className="relative z-10 lg:w-2/3">
              <h2 className="text-[32px] font-extrabold tracking-[-1px] text-white">
                <span className = "text-[#D4Af37]">Ready to architect your next digital platform?</span>
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-slate-300 max-w-xl">
                Partner with CoMind Digital for enterprise-grade software development and technical operations.
              </p>
            </div>
            <div className="relative z-10 flex shrink-0">
               <Link
                to="/contact"
                className="rounded-md bg-white px-6 py-3 text-[14px] font-semibold text-slate-900 shadow-sm hover:bg-slate-50 flex items-center gap-2"
              >
                Discuss Your Project <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
