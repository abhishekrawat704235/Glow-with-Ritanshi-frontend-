import { packages } from '@/data/packages';
import SectionHeading from '@/components/SectionHeading';
import PackageCard from '@/components/PackageCard';
import Reveal from '@/components/Reveal';

export default function Packages() {
  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="container-px">
        <Reveal>
          <SectionHeading
            eyebrow="Packages"
            title="Bundled packages, built for your event"
            description="Combine makeup, hairstyling and draping into a single package — or request a fully custom plan for multi-event celebrations."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-14">
          {packages.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90}>
              <PackageCard pkg={p} />
            </Reveal>
          ))}
        </div>

        <p className="text-xs text-ink/40 mt-10 max-w-xl">
          All prices shown are demo/sample placeholders for layout purposes. Edit real pricing in{' '}
          <code className="text-ink/60">src/data/packages.ts</code>.
        </p>
      </div>
    </div>
  );
}
