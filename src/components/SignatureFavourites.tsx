import { SIGNATURE_FAVOURITES } from '../data/menu';
import { DietaryMark } from './DietaryMark';
import { ResilientImage } from './ResilientImage';

export function SignatureFavourites() {
  return (
    <section
      aria-labelledby="signature-heading"
      className="bg-surface-container-low border-y border-outline-variant py-10 lg:py-16"
    >
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 lg:gap-6 mb-6 lg:mb-10">
          <div className="flex flex-col gap-1.5 lg:gap-2">
            <span className="font-label text-[11px] lg:text-[12px] leading-[16px] font-semibold text-secondary uppercase tracking-widest">
              House Favourites
            </span>
            <h2
              id="signature-heading"
              className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] tracking-[-0.15px] lg:tracking-[-0.25px] font-medium text-primary"
            >
              Signature Favourites
            </h2>
          </div>
          <p className="hidden sm:block font-body text-[15px] leading-[24px] text-on-surface-variant max-w-md text-pretty">
            Four daily rituals our regulars ask for by name, from morning microfoam to flaky laminated pastry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 items-stretch">
          {SIGNATURE_FAVOURITES.map((item) => (
            <article
              key={item.id}
              className="h-full flex sm:flex-col bg-surface border border-outline-variant rounded-md overflow-hidden transition-colors duration-150 hover:border-tertiary"
            >
              <div className="w-28 sm:w-full sm:aspect-[4/3] shrink-0 overflow-hidden bg-surface-container">
                <ResilientImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>

              <div className="p-3.5 sm:p-5 flex flex-col flex-1 justify-between gap-2 sm:gap-3 min-w-0">
                <div className="flex flex-col gap-1.5">
                  <header className="flex items-start justify-between gap-2">
                    <h3 className="font-headline text-[16px] leading-[22px] sm:text-[22px] sm:leading-[28px] font-medium text-primary">
                      {item.name}
                    </h3>
                    <span className="font-title text-[16px] leading-[24px] font-semibold text-primary tabular-nums shrink-0">
                      ₹{item.priceInr}
                    </span>
                  </header>
                  <p className="font-body text-[13px] leading-[20px] text-on-surface-variant text-pretty">
                    <span className="sm:hidden">{item.mobileDescription}</span>
                    <span className="hidden sm:inline">{item.description}</span>
                  </p>
                </div>

                <div className="pt-1">
                  <DietaryMark dietary={item.dietary} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
