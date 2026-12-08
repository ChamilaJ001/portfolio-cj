import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { StatusDot } from "@/components/ui/StatusDot";
import { hero, profile } from "@/content/site";
import { fade, fadeUp } from "@/lib/motion";

/** Entrance: pills fade (0 s), headline lines rise 80 ms apart, intro (0.42 s) then buttons (0.56 s) fade up. */
export function Hero() {
  const [availablePill, locationPill] = hero.pills;

  return (
    <section className="wrap pt-12 md:pt-[72px]">
      <motion.div
        className="flex flex-wrap gap-2.5"
        variants={fade}
        custom={0}
        initial="hidden"
        animate="show"
      >
        {profile.available && (
          <Pill>
            <StatusDot />
            {availablePill}
          </Pill>
        )}
        {/* <Pill className="max-md:hidden">{locationPill}</Pill> */}
      </motion.div>

      <SplitHeadline
        lines={hero.headline}
        mutedLast
        className="text-display mt-7 max-w-[1040px]"
      />

      <div className="mt-8 flex flex-wrap items-end justify-between gap-7">
        <motion.p
          className="text-lead max-w-[560px]"
          variants={fadeUp}
          custom={0.42}
          initial="hidden"
          animate="show"
        >
          {hero.intro}
        </motion.p>
        <motion.div
          className="flex flex-wrap gap-2.5"
          variants={fadeUp}
          custom={0.56}
          initial="hidden"
          animate="show"
        >
          <Button href={hero.primaryCta.href} arrow={ArrowDown}>
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
