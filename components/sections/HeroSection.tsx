import Button from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { GradientText } from '@/components/shared/GradientText'
import { Icon } from '@/components/shared/Icon'
import { Container } from '@/components/ui/Container'

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center hero-gradient overflow-hidden">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-8">
            <Badge withPing>
              Next-Gen Digital Solutions
            </Badge>

            <h1 className="text-6xl md:text-7xl font-bold leading-[1.1] tracking-tight">
              The Future is Now: <br />
              <GradientText>AI-Driven Growth</GradientText>
            </h1>

            <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
              Revolutionizing enterprises through high-tech digital transformation, 
              intelligent automation, and professional training designed for the 22nd century.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg">Start Transformation</Button>
              <Button size="lg" variant="secondary">View Services</Button>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-primary to-accent/20 border border-white/10 p-4 relative overflow-hidden group">
              <div className="absolute inset-0 opacity-40 bg-[url('/images/placeholder.svg')] bg-cover bg-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent" />
              
              <div className="relative h-full flex flex-col justify-end p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="size-12 rounded-full bg-accent flex items-center justify-center">
                    <Icon name="psychology" />
                  </div>
                  <div>
                    <p className="font-bold">Neural Engine v4.0</p>
                    <p className="text-sm text-slate-400">Processing active...</p>
                  </div>
                </div>
                
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-2/3 shadow-[0_0_10px_#F47C20]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}