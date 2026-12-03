export interface SampleReview {
  id: string;
  quote: string;
  author: string;
  neighbourhood: string;
  rating: string;
}

export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'review-1',
    quote:
      'Quiet mornings on the cedar terrace with a Himalayan Cold Brew feel like a world away from the city rush.',
    author: 'Ananya Rawat',
    neighbourhood: 'Sample Guest · Dehradun',
    rating: '5.0',
  },
  {
    id: 'review-2',
    quote:
      "The Hazelnut Latte isn't overly sweet—just warm roasted nuts and a proper espresso pull, paired with a flaky croissant.",
    author: 'Kabir Malhotra',
    neighbourhood: 'Sample Guest · Mussoorie Road',
    rating: '5.0',
  },
  {
    id: 'review-3',
    quote:
      'Unrushed atmosphere, soft daylight, and thoughtful V60 pour-overs. Easily my favourite corner to read on weekends.',
    author: 'Meera Joshi',
    neighbourhood: 'Sample Guest · Vasant Vihar',
    rating: '5.0',
  },
];
