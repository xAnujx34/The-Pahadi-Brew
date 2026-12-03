import { ResilientImage } from './ResilientImage';

export function OurStory() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="bg-primary text-on-primary py-12 lg:py-20"
    >
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6">
          <div className="rounded-md lg:rounded-lg overflow-hidden border border-primary-container bg-primary-container">
            <ResilientImage
              src="/src/assets/images/story_interior_1796282322979.jpg"
              alt="Sunlit cedarwood interior of The Pahadi Brew overlooking misty Dehradun foothills"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4 lg:gap-6 lg:pl-4">
          <span className="font-label text-[11px] lg:text-[12px] leading-[16px] font-semibold text-tertiary uppercase tracking-widest">
            Our Story
          </span>
          <h2
            id="story-heading"
            className="font-display text-[28px] leading-[34px] lg:text-[44px] lg:leading-[50px] tracking-[-0.2px] lg:tracking-[-0.4px] font-semibold text-on-primary text-balance"
          >
            Built for Slow Mornings in the Foothills
          </h2>
          <p className="font-body text-[15px] leading-[24px] lg:text-[18px] lg:leading-[28px] text-on-primary-container text-pretty">
            Born out of a fondness for quiet Dehradun winters and unhurried conversation, The Pahadi Brew pairs single-estate Indian coffee with local mountain warmth.
          </p>
          <p className="font-body text-[14px] leading-[22px] lg:text-[15px] lg:leading-[24px] text-on-primary-container/90 text-pretty">
            Every detail—from reclaimed cedarwood tables to hand-thrown stoneware cups and 18-hour cold-steeped batches—invites you to linger a little longer while the mist lifts over Rajpur.
          </p>
        </div>
      </div>
    </section>
  );
}
