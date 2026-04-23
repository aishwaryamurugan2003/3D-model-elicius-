"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-black/40">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold text-white mb-4">Elicius Energy</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Any Industry.. Any Process.. We make it happen Deep-tech innovation from IIT Madras Research Park.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2">
              {[
                { label: "About", href: "/about" },
                { label: "Our Solutions", href: "/solutions/industrial-iot" },
                { label: "Case Studies", href: "/case-studies" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-neutral-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Solutions</h4>
            <ul className="space-y-2">
              {[
                { label: "Industrial IoT", href: "/solutions/industrial-iot" },
                { label: "Air Quality", href: "/solutions/air-quality-monitoring" },
                { label: "Process Modelling", href: "/solutions/process-modelling" },
                { label: "AI Solutions", href: "/solutions/ai-solutions" },
                { label: "Corporate Training", href: "/solutions/corporate-training" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-neutral-400 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-neutral-400">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[var(--color-primary)]" />
                <span>No.3, Fourth Floor, Gokul Arcade, Sardar Patel Road, Adyar, Chennai - 600020</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-neutral-400">
                <Phone className="w-4 h-4 shrink-0 text-[var(--color-primary)]" />
                <span>+91 8939890310</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-neutral-400">
                <Mail className="w-4 h-4 shrink-0 text-[var(--color-primary)]" />
                <span>contact@eliciusenergy.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-neutral-500">
          © {new Date().getFullYear()} Elicius Energy Private Limited. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
