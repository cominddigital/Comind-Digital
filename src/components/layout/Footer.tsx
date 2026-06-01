import { Link } from 'react-router-dom';
import { Code2, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white text-slate-500 border-t border-slate-200">
      <div className="mx-auto max-w-[960px] px-6 pb-8 pt-16 lg:px-10 lg:pt-20">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-6 xl:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-white text-white w-8 h-8 flex items-center justify-center rounded-md">
                  <img
                    src="/logo.jpeg"
                    alt="CoMind Digital"
                    className="w-6 h-6 object-contain"
                  />
              </div>
              <span className="font-extrabold text-[20px] tracking-[-0.5px]">
                <span className="text-[#1E3A8A]">CoMind</span>{' '}
                <span className="text-[#D4AF37]">Digital</span>
              </span>
            </Link>
            <p className="text-sm leading-6 text-slate-500 max-w-xs">
              An education-focused technology company building scalable, reliable, and secure digital platforms for the future.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-slate-900">Solutions</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link to="/solutions#education" className="text-sm leading-6 text-slate-500 hover:text-primary-500 transition-colors">
                      Educational Ecosystems
                    </Link>
                  </li>
                  <li>
                    <Link to="/solutions#enterprise" className="text-sm leading-6 text-slate-500 hover:text-primary-500 transition-colors">
                      Enterprise Systems
                    </Link>
                  </li>
                  <li>
                    <Link to="/services#web-mobile" className="text-sm leading-6 text-slate-500 hover:text-primary-500 transition-colors">
                      Web & Mobile Apps
                    </Link>
                  </li>
                  <li>
                    <Link to="/services#cloud" className="text-sm leading-6 text-slate-500 hover:text-primary-500 transition-colors">
                      Cloud Architecture
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-slate-900">Company</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link to="/about" className="text-sm leading-6 text-slate-500 hover:text-primary-500 transition-colors">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="text-sm leading-6 text-slate-500 hover:text-primary-500 transition-colors">
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="text-sm leading-6 text-slate-500 hover:text-primary-500 transition-colors">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-slate-900">Contact</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-slate-400 shrink-0" />
                      <a
                        href="https://mail.google.com/mail/?view=cm&to=cominddigital@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm leading-6 text-slate-500 hover:text-blue-600 hover:underline"
                      >
                        cominddigital@gmail.com
                      </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-slate-400 shrink-0" />
                    <span className="text-sm leading-6 text-slate-500">+91 8177988836</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-slate-400 shrink-0" />
                      <a
                        href="https://maps.google.com/maps?q=18.516882,73.9120971&z=17"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm leading-6 text-slate-500 hover:text-blue-600"
                      >    Sr No 81, Bhairobanala Chimta Wasti<br />
                            Wanowarie, Pune 411040, India
                      </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] leading-5 text-slate-500">
            &copy; 2020 - {new Date().getFullYear()} CoMind Digital Private Limited. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="text-[12px] text-slate-500 hover:text-primary-500">Privacy Policy</Link>
            <Link to="#" className="text-[12px] text-slate-500 hover:text-primary-500">Terms of Service</Link>
            <span className="text-[12px] text-slate-500">Global Presence: Pune</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
