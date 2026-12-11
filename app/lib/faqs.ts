// FAQ content per page. Shown in <FaqSection> and emitted as FAQPage JSON-LD,
// so the visible text and the structured data can never disagree.
export type Faq = { q: string; a: string };

export const faqs: Record<"home" | "services" | "work" | "about" | "contact", Faq[]> = {
  home: [
    {
      q: "What does Vendooz do?",
      a: "Vendooz installs smart, cashless vending machines for offices, campuses, gyms and other busy spaces in Ahmedabad and Gandhinagar.",
    },
    {
      q: "How much does a vending machine cost in Ahmedabad?",
      a: "The cost depends on the type and size of the machine, the payment options you want and how many machines you need. Tell us about your space and we will share a quote.",
    },
    {
      q: "Which areas do you serve?",
      a: "We work across Ahmedabad and Gandhinagar. Our office is at Lalji Plaza in Palaj, near IITGN.",
    },
    {
      q: "Do the machines accept cashless payments?",
      a: "Yes. Our machines are built for cashless payments. The exact options, such as UPI, cards and wallets, are confirmed in your quote.",
    },
    {
      q: "Where are your machines installed?",
      a: "Across IIT Gandhinagar, from the library to the Hiqom, Ijokha and Jurqia hostels, plus the Awaas hostel at EDII and the Jeet Royal hostel outside the campus.",
    },
    {
      q: "How do I get started?",
      a: "Send us a message from the contact page, call us, or message us on WhatsApp. We will ask about your location and requirements and get back to you with the next steps.",
    },
  ],
  services: [
    {
      q: "What does installation include?",
      a: "We assess your space, place the machine, install it and set it up for use. The details for your site are confirmed in your quote.",
    },
    {
      q: "How do I know which machine suits my space?",
      a: "We look at your layout, expected footfall and the nearest power point, then recommend a machine that fits. You do not need to decide in advance.",
    },
    {
      q: "Do you restock and maintain the machines?",
      a: "We support our installations with restocking and technical help so machines stay available. Tell us what you need and we will explain how it works for your site.",
    },
    {
      q: "Can the machine be branded for my business?",
      a: "Custom branding is part of how we tailor a setup to your space. Ask us about it when you request a quote.",
    },
    {
      q: "What do I need to prepare before installation?",
      a: "Usually a clear spot and a power point nearby. We check the details with you before the machine arrives.",
    },
  ],
  work: [
    {
      q: "Where have you installed vending machines?",
      a: "Across IIT Gandhinagar, from the library to the Hiqom, Ijokha and Jurqia hostels, along with the Awaas hostel at EDII and the Jeet Royal hostel outside the campus.",
    },
    {
      q: "Can I see projects similar to mine?",
      a: "Browse the projects on this page, or contact us and tell us about your space. We will share examples that are close to what you have in mind.",
    },
    {
      q: "Do you take on multiple locations?",
      a: "Yes. We can plan installations across several locations. Share the locations and we will put a plan together.",
    },
    {
      q: "Do you only work in offices?",
      a: "No. We install in offices, campuses, gyms, transit areas and other public or semi-public spaces.",
    },
    {
      q: "How can I start a similar project?",
      a: "Use the contact page to tell us about your location and we will get back to you.",
    },
  ],
  about: [
    {
      q: "Where is Vendooz based?",
      a: "We are based in Gandhinagar, at 11, 13 Lalji Plaza, near IITGN in Palaj, and we serve Ahmedabad and Gandhinagar.",
    },
    {
      q: "What are your working hours?",
      a: "We are open every day from 10:00 to 20:00.",
    },
    {
      q: "How can I reach you?",
      a: "Call us, email us or message us on WhatsApp. The contact page has all the details and a form.",
    },
    {
      q: "Do you work with small businesses and startups?",
      a: "Yes. We work with spaces of different sizes, from small offices to large campuses. Tell us about yours and we will suggest a fitting setup.",
    },
  ],
  contact: [
    {
      q: "What should I include in my enquiry?",
      a: "Your name, contact details, city, the kind of space (office, campus, gym and so on) and a short note on what you need. The more detail, the better our quote.",
    },
    {
      q: "How quickly will you reply?",
      a: "We aim to reply during working hours, every day from 10:00 to 20:00. For a faster answer, call or message us on WhatsApp.",
    },
    {
      q: "Can I send my enquiry on WhatsApp instead?",
      a: "Yes. Fill in the form and choose Send via WhatsApp, or message us directly on the number shown on this page.",
    },
    {
      q: "Do you visit the site before installing?",
      a: "We review your space, layout and power access before installation so the machine is placed in the right spot.",
    },
  ],
};
