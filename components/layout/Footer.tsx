import Link from 'next/link'
import { Icon } from '@/components/shared/Icon'
import { footerServices, footerConnect, footerLegal } from '@/data/footer'
import { Container } from '@/components/ui/Container'

export function Footer() {
  return (
    <footer className="bg-background-dark py-20 border-t border-white/5">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="size-8 bg-accent flex items-center justify-center rounded">
                <Icon name="bolt" className="text-white text-sm" />
              </div>
              <h2 className="text-lg font-bold tracking-tight">
                FUTURE<span className="text-accent">PROOF</span>
              </h2>
            </Link>
            <p className="text-slate-400 max-w-md leading-relaxed">
              Building the digital backbone of tomorrow's leaders. We combine cutting-edge AI research with battle-tested business strategies.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6">{footerServices.title}</h4>
            <ul className="flex flex-col gap-4 text-sm text-slate-400">
              {footerServices.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">{footerConnect.title}</h4>
            <ul className="flex flex-col gap-4 text-sm text-slate-400">
              {footerConnect.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>{footerLegal.copyright}</p>
          <div className="flex gap-8">
            {footerLegal.links.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}