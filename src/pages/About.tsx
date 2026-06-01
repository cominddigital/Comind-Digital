import { motion } from 'motion/react';
import { Target, Users, Zap, Briefcase } from 'lucide-react';

export function About() {
  return (
    <div className="w-full bg-white pb-24">
      {/* Header */}
      <div className="bg-slate-50 py-24 sm:py-32">
        <div className="mx-auto max-w-[960px] px-6 lg:px-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl"
          >
            
            <span className="text-[#1E3A8A]">About CoMind </span>{' '}
            <span className="text-[#D4AF37]">Digital Private Limited</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto"
          >
            An established technology hub dedicated to the end-to-end development, operation, and maintenance of digital applications.
          </motion.p>
        </div>
      </div>

      <div className="mx-auto max-w-[960px] px-6 lg:px-10 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-[#D4AF37] bg-clip-text text-transparent">
  Who we are
</h2>
              <p className="mt-4 text-base leading-7 text-gray-600">
                CoMind Digital Private Limited functions as a centralized technology and operations entity. Our principal activities encompass the architecture, backend development, API integration, and cloud infrastructure management for robust platforms.
              </p>
              <p className="mt-4 text-base leading-7 text-gray-600">
                While our primary initial focus is structurally deep-rooted in the education ecosystem—designing secure, reliable systems for students, parents, and institutions—we are fundamentally an enterprise-grade technology company. Our architecture is implicitly designed for broad scalability across diverse third-party sectors.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-[#D4AF37] bg-clip-text text-transparent">
  End-to-End Delivery
</h2>
              <p className="mt-4 text-base leading-7 text-gray-600">
                We handle the complete software lifecycle for internal platforms and external clients. This involves system analysis, rigorous testing, deployment, and crucial technical operations such as service desk support and performance monitoring.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 lg:gap-6"
          >
            <div className="space-y-4 lg:space-y-6">
              <div className="bg-primary-50 rounded-2xl p-6 aspect-square flex flex-col justify-center">
                <Target className="h-8 w-8 text-primary-600 mb-4" />
                <h3 className="font-semibold text-gray-900">Mission</h3>
                <p className="text-sm text-gray-600 mt-2">To deliver uninterrupted, efficient, and highly secure digital platforms.</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6 aspect-square flex flex-col justify-center">
                <Briefcase className="h-8 w-8 text-gray-700 mb-4" />
                <h3 className="font-semibold text-gray-900">Enterprise Focus</h3>
                <p className="text-sm text-gray-600 mt-2">Built for enterprise systems requiring complex logic.</p>
              </div>
            </div>
            <div className="space-y-4 lg:space-y-6 mt-8 lg:mt-12">
              <div className="bg-gray-50 rounded-2xl p-6 aspect-square flex flex-col justify-center border border-gray-100">
                <Users className="h-8 w-8 text-gray-700 mb-4" />
                <h3 className="font-semibold text-gray-900">Education First</h3>
                <p className="text-sm text-gray-600 mt-2">A strong initial footprint in educational ecosystems.</p>
              </div>
              <div className="bg-primary-900 rounded-2xl p-6 aspect-square flex flex-col justify-center shadow-lg">
                <Zap className="h-8 w-8 text-primary-300 mb-4" />
                <h3 className="font-semibold text-white">Future Ready</h3>
                <p className="text-sm text-primary-100 mt-2">Expanding into emerging technologies natively.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
