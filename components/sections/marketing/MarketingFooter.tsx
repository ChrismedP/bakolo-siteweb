'use client'

import Link from 'next/link'
import { Icon } from '@/components/shared/Icon'
import { footerPlatformLinks, footerCompanyLinks } from '@/data/marketing/footerLinks'
import { Container } from '@/components/ui/Container'

export function MarketingFooter() {
  return (
    <footer className="bg-background-dark border-t border-border-subtle py-20 px-6 lg:px-20">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-1 bg-accent-orange rounded">
              <Icon name="rocket_launch" className="text-white text-xl" />
            </div>
            <h2 className="text-lg font-bold tracking-tight text-white uppercase tracking-wider">
              Growth Hub <span className="text-accent-orange">AI</span>
            </h2>
          </div>
          
          <p className="text-slate-500 max-w-sm mb-8">
            Empowering modern brands with AI-driven digital ecosystems. The future of marketing 
            is personal, automated, and intelligent.
          </p>

          <div className="flex gap-4">
            <Link 
              href="#" 
              className="w-10 h-10 rounded-lg bg-card-dark flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary transition-all"
            >
              <Icon name="share" />
            </Link>
            <Link 
              href="#" 
              className="w-10 h-10 rounded-lg bg-card-dark flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary transition-all"
            >
              <Icon name="alternate_email" />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Platform</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            {footerPlatformLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-accent-orange transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            {footerCompanyLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-accent-orange transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-20 pt-8 border-t border-border-subtle flex flex-col md:flex-row justify-between gap-4 text-xs text-slate-600">
        <p>© 2024 Growth Hub AI. All rights reserved.</p>
        <p>Designed for Performance & Scale.</p>
      </div>
    </footer>
  )
}