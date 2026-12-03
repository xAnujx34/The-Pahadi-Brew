import { useMemo, useRef, useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from '../data/menu';
import { DietaryMark } from './DietaryMark';

export function InteractiveMenu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Coffee');
  const [vegOnly, setVegOnly] = useState(false);
  const tabRefs = useRef<Record<MenuCategory, HTMLButtonElement | null>>({
    Coffee: null,
    'Cold Beverages': null,
    Snacks: null,
    Desserts: null,
  });

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (item.category !== activeCategory) return false;
      if (vegOnly && item.dietary === 'contains-egg') return false;
      return true;
    });
  }, [activeCategory, vegOnly]);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % MENU_CATEGORIES.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = MENU_CATEGORIES.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextCategory = MENU_CATEGORIES[nextIndex];
    setActiveCategory(nextCategory);
    tabRefs.current[nextCategory]?.focus();
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="max-w-[1240px] mx-auto px-5 lg:px-8 py-10 lg:py-16"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6 mb-6 lg:mb-8">
        <div className="flex flex-col gap-1.5 lg:gap-2">
          <span className="font-label text-[11px] lg:text-[12px] leading-[16px] font-semibold text-secondary uppercase tracking-widest">
            From the Bar &amp; Bakehouse
          </span>
          <h2
            id="menu-heading"
            className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] tracking-[-0.15px] lg:tracking-[-0.25px] font-medium text-primary"
          >
            Our Full Menu
          </h2>
        </div>
        <p className="font-body text-[14px] lg:text-[15px] leading-[22px] lg:leading-[24px] text-on-surface-variant max-w-md text-balance">
          Prepared fresh daily. All prices inclusive of taxes in Indian Rupees.
        </p>
      </div>

      {/* Category Tabs + Dietary Filter */}
      <div className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 lg:pb-6 border-b border-outline-variant">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-2 lg:gap-3 overflow-x-auto pb-1 sm:pb-0 -mx-1 px-1"
          >
            {MENU_CATEGORIES.map((category, index) => {
              const isSelected = activeCategory === category;
              const slug = category.toLowerCase().replace(/\s+/g, '-');
              return (
                <button
                  key={category}
                  ref={(el) => {
                    tabRefs.current[category] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${slug}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${slug}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveCategory(category)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`shrink-0 whitespace-nowrap px-4 lg:px-5 py-2.5 min-h-[44px] rounded-full font-label text-[12px] lg:text-[14px] leading-[20px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low border border-outline-variant text-on-surface-variant hover:bg-surface-container hover:text-primary'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
            <span className="font-body text-[13px] text-on-surface-variant tabular-nums">
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
            </span>
            <button
              type="button"
              aria-pressed={vegOnly}
              onClick={() => setVegOnly((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded border text-[13px] font-label font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary ${
                vegOnly
                  ? 'border-secondary bg-secondary-container text-on-secondary-container'
                  : 'border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-secondary hover:text-primary'
              }`}
            >
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-3 h-3 rounded-[2px] border border-secondary bg-surface shrink-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              </span>
              <span>Eggless &amp; Veg Only</span>
            </button>
          </div>
        </div>

        {/* Active Category Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeCategory.toLowerCase().replace(/\s+/g, '-')}`}
          aria-labelledby={`tab-${activeCategory.toLowerCase().replace(/\s+/g, '-')}`}
          tabIndex={0}
          className="pt-6 lg:pt-8 grid grid-cols-1 md:grid-cols-2 gap-3.5 lg:gap-5 focus-visible:outline-none"
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex items-start justify-between gap-4 p-4 lg:p-6 rounded-md border border-outline-variant bg-surface-container-low hover:border-tertiary transition-colors duration-150"
            >
              <div className="flex flex-col gap-1.5 min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h3 className="font-headline text-[18px] leading-[24px] lg:text-[22px] lg:leading-[28px] font-medium text-primary">
                    {item.name}
                  </h3>
                  {item.isFavourite && (
                    <span className="px-2 py-0.5 rounded-sm bg-tertiary-container text-on-tertiary-container font-label text-[11px] leading-[14px] font-medium whitespace-nowrap">
                      House Favourite
                    </span>
                  )}
                </div>
                <p className="font-body text-[13px] leading-[20px] lg:text-[15px] lg:leading-[24px] text-on-surface-variant text-pretty">
                  {item.description}
                </p>
                <div className="pt-1">
                  <DietaryMark dietary={item.dietary} />
                </div>
              </div>
              <span className="font-title text-[16px] lg:text-[20px] leading-[24px] lg:leading-[28px] font-semibold text-primary tabular-nums shrink-0">
                ₹{item.priceInr}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
