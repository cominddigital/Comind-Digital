import { motion } from 'motion/react';
import { Target, Factory, Building, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const industries = [
  {
    id: 'education',
    name: 'Education Ecosystems',
    label: 'Primary Focus',
    description: 'Specialized digital solutions engineered specifically for students, parents, and administrative hierarchies. We build systems that manage complex academic data securely and provide seamless portal experiences.',
    icon: Target,
    highlights: ['Student Information Systems (SIS)', 'Parent Engagement Portals', 'Learning Management Integration'],
    isPrimary: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise Solutions',
    label: 'Scalable Systems',
    description: 'We develop robust enterprise resource management platforms for diverse sectors, ensuring strict data governance, inter-departmental workflow automation, and centralized operations.',
    icon: Building,
    highlights: ['Workflow Automation', 'Internal Platform Development', 'Secure Data Governance'],
    isPrimary: false,
  },
  {
    id: 'emerging',
    name: 'Future-Ready Platforms',
    label: 'Emerging Tech',
    description: 'Structured to support expansion into next-generation digital platforms, leveraging newer paradigms to maintain market advantages for our internal initiatives and external clients.',
    icon: Factory,
    highlights: ['IoT Integrations', 'AI-Assisted Operations', 'Next-Gen Analytics'],
    isPrimary: false,
  }
];

export function Solutions() {
  return (
    <div className="w-full bg-slate-50 pb-24">
      <div className="bg-white py-24 sm:py-32 border-b border-slate-100">
        <div className="mx-auto max-w-[960px] px-6 lg:px-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[32px] font-extrabold tracking-[-1px] text-slate-900 sm:text-[42px] leading-[1.1]"
          >
              <span className="text-blue-600">Solutions & </span>
  <span className="text-[#D4AF37]">Industries</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-[16px] leading-[1.6] text-slate-500 max-w-2xl mx-auto"
          >
            Bridging the gap between specialized educational ecosystems and broad-scale enterprise operations.
          </motion.p>
        </div>
      </div>

      <div className="mx-auto max-w-[960px] px-6 lg:px-10 mt-20">
        <div className="space-y-12">
          {industries.map((ind, index) => (
            <motion.div
              key={ind.id}
              id={ind.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-2xl p-8 lg:p-12 shadow-sm border ${ind.isPrimary ? 'border-primary-200' : 'border-slate-200'}`}
            >
              <div className="flex flex-col lg:flex-row gap-12 items-start">
                <div className="lg:w-1/3 shrink-0">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6 ${ind.isPrimary ? 'bg-primary-100 text-primary-700' : 'bg-slate-100 text-slate-700'}`}>
                    {ind.label}
                  </div>
                  <div className="flex items-center gap-4 mb-4">
                    <ind.icon className={`h-8 w-8 ${ind.isPrimary ? 'text-primary-500' : 'text-slate-400'}`} />
                    <h2 className="text-[24px] font-bold text-slate-900">{ind.name}</h2>
                  </div>
                </div>
                <div className="lg:w-2/3">
                  <p className={`text-[16px] leading-[1.6] ${ind.isPrimary ? 'text-slate-900 font-medium' : 'text-slate-500'}`}>
                    {ind.description}
                  </p>
                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {ind.highlights.map((highlight) => (
                      <div key={highlight} className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex items-center">
                        <div className={`h-2 w-2 rounded-full mr-3 ${ind.isPrimary ? 'bg-primary-500' : 'bg-slate-300'}`} />
                        <span className="text-[13px] font-medium text-slate-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <div className="bg-primary-900 rounded-3xl p-12 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 blur-3xl rounded-full mix-blend-overlay" />
             <h3 className="text-2xl font-bold text-white relative z-10">  <span className="text-blue-600">Cross-Sector Custom </span>
  <span className="text-[#D4AF37]">Development</span></h3>
             <p className="mt-4 text-primary-100 max-w-2xl mx-auto relative z-10">
                While focused strongly on EdTech frameworks, our core backend logic, API structuring, and operational lifecycle components are fundamentally agnostic and scalable.
             </p>
             <Link to="/contact" className="mt-8 inline-flex items-center gap-2 bg-white text-primary-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors relative z-10">
               Inquire about custom solutions <ArrowRight className="h-4 w-4" />
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
