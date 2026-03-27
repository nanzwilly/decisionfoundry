export interface Testimonial {
  quote: string;
  author: string;
  role?: string;
  company?: string;
  rating?: number;
}

export const testimonials: Testimonial[] = [
  {
    quote: "Decision Foundry transformed our data infrastructure and helped us unlock insights we never thought possible. Their Salesforce expertise is unmatched.",
    author: "Marketing Director",
    company: "Global Media Agency",
    rating: 5,
  },
  {
    quote: "The team delivered a comprehensive analytics solution on time and on budget. Their deep knowledge of Tableau and data architecture made all the difference.",
    author: "VP of Analytics",
    company: "Fortune 500 Retailer",
    rating: 5,
  },
  {
    quote: "Working with Decision Foundry was a game-changer. They helped us consolidate our data stack, reduce costs, and deliver faster insights to our stakeholders.",
    author: "Chief Data Officer",
    company: "Healthcare Organization",
    rating: 5,
  },
];
