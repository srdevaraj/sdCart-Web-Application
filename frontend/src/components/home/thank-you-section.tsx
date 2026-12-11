import { Heart } from 'lucide-react'
import { MotionReveal } from '@/components/common/motion'

export function ThankYouSection() {
  return (
    <section className="container pb-16 lg:pb-24" aria-labelledby="thank-you-heading">
      <MotionReveal>
        <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-card via-card to-primary/[0.05] px-6 py-12 text-center shadow-sm sm:px-12 lg:py-16 card-glow">
          {/* Subtle ambient lighting */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-rose-500/10 blur-3xl" />
            <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 text-rose-500 shadow-sm">
              <Heart className="h-6 w-6 fill-rose-500 text-rose-500" aria-hidden />
            </div>

            <h2
              id="thank-you-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-foreground text-balance sm:text-4xl"
            >
              Thank you!{' '}
              <span className="text-primary">For being a valuable customer</span>
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base text-balance">
              Your trust inspires us to bring you better products, honest prices, and a shopping experience built around you.
            </p>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/80 px-5 py-2 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur-sm">
              <span>With love,</span>
              <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" aria-hidden />
              <span className="font-display font-bold tracking-tight text-foreground">sdCart</span>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  )
}
