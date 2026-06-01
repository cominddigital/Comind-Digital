import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export function Contact() {
  return (
    <div className="w-full bg-white pb-24">
      <div className="bg-slate-50 py-24 sm:py-32">
        <div className="mx-auto max-w-[960px] px-6 lg:px-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[32px] font-extrabold tracking-[-1px] text-slate-900 sm:text-[42px] leading-[1.1]"
          >
              <span className="text-blue-600">Contact </span>
  <span className="text-[#D4AF37]">Operations</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-[16px] leading-[1.6] text-slate-500 max-w-2xl mx-auto"
          >
            Reach out for partnership inquiries, custom software development requirements, or enterprise system analysis.
          </motion.p>
        </div>
      </div>

      <div className="mx-auto max-w-[960px] px-6 lg:px-10 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-900 rounded-[20px] p-10 text-white"
          >
            <h2 className="text-[24px] font-bold mb-8 tracking-[-0.5px]">  <span className="text-blue-600">Corporate Entity </span>
  <span className="text-[#D4AF37]">Details</span></h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-slate-800 p-3 rounded-lg shrink-0">
                  <MapPin className="h-6 w-6 text-primary-500" />
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold mb-1">Company Headquarters</h3>
                  <p className="text-slate-300 text-[14px] leading-[1.6]">
                      <a
                        href="https://maps.google.com/maps?q=18.516882,73.9120971&z=17"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm leading-6 text-slate-500 hover:text-blue-600"
                      >    Sr No 81, Bhairobanala Chimta Wasti<br />
                            Wanowarie, Pune 411040, India
                      </a>
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-slate-800 p-3 rounded-lg shrink-0">
                  <Mail className="h-6 w-6 text-primary-500" />
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold mb-1">Electronic Communication</h3>
                  <p className="text-slate-300 text-[14px]">
                      <a
                        href="https://mail.google.com/mail/?view=cm&to=cominddigital@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm leading-6 text-slate-500 hover:text-blue-600 hover:underline"
                      >
                        cominddigital@gmail.com
                      </a>                    
                  </p>
                  <p className="text-slate-400 text-[12px] mt-1">For official business inquiries</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-slate-800 p-3 rounded-lg shrink-0">
                  <Phone className="h-6 w-6 text-primary-500" />
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold mb-1">Direct Line</h3>
                  <p className="text-slate-300 text-[14px]">+91 8177988836</p>
                  <p className="text-slate-400 text-[12px] mt-1">Mon-Fri, 9:00 AM - 6:00 PM (IST)</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white"
          >
            <h2 className="text-[24px] font-bold text-slate-900 mb-8 tracking-[-0.5px]">Submit an Inquiry</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-[14px] font-semibold leading-6 text-slate-900">
                  Full Legal Name
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="block w-full rounded-md border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary-500 sm:text-[14px] sm:leading-6"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-[14px] font-semibold leading-6 text-slate-900">
                  Corporate Email Target
                </label>
                <div className="mt-2">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="block w-full rounded-md border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary-500 sm:text-[14px] sm:leading-6"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-[14px] font-semibold leading-6 text-slate-900">
                  Business Requirement Overview
                </label>
                <div className="mt-2">
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className="block w-full rounded-md border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary-500 sm:text-[14px] sm:leading-6"
                    placeholder="Detail your system architecture needs or operational support requirements..."
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-primary-500 px-3.5 py-3 text-center text-[14px] font-semibold text-white shadow-sm hover:bg-primary-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Transmit Query <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
