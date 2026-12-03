import { SAMPLE_REVIEWS } from '../data/reviews';

export function SampleReviews() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-surface-container-low border-y border-outline-variant py-10 lg:py-16"
    >
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <div className="flex flex-col gap-1.5 lg:gap-2 mb-6 lg:mb-10">
          <span className="font-label text-[11px] lg:text-[12px] leading-[16px] font-semibold text-secondary uppercase tracking-widest">
            Guest Notes · Sample Testimonials
          </span>
          <h2
            id="reviews-heading"
            className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] tracking-[-0.15px] lg:tracking-[-0.25px] font-medium text-primary"
          >
            Words from the Terrace
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="h-full flex flex-col justify-between gap-4 p-5 lg:p-6 bg-surface border border-outline-variant rounded-md"
            >
              <header className="flex items-center justify-between gap-2">
                <span className="font-label text-[11px] leading-[14px] font-medium text-on-surface-variant uppercase tracking-wider">
                  Sample Review · Demo Content
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-tertiary-container text-on-tertiary-container font-label text-[12px] leading-[16px] font-semibold tabular-nums">
                  {review.rating} ★
                </span>
              </header>

              <p className="font-body text-[15px] leading-[24px] text-on-surface text-pretty">
                “{review.quote}”
              </p>

              <footer className="pt-3 border-t border-outline-variant">
                <span className="font-title text-[16px] leading-[24px] font-semibold text-primary block">
                  {review.author}
                </span>
                <span className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                  {review.neighbourhood}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
