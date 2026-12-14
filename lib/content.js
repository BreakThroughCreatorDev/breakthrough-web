// All website copy, sourced from Content.pdf.
// Edit text here and it updates everywhere on the site.

export const site = {
  name: 'BREAKTHROUGH',
  tagline:
    'A leading 360° marketing agency helping businesses build powerful brands, reach the right audience and achieve measurable growth.',
  contact: {
    email: 'marketing@breakthroughcreators.com',
    phones: ['+968 9947 6760', '+968 7758 9339'],
    // One line per entry; shown on separate lines on the Connect page.
    address: ['Door No 51, 4th Floor, Al Khaleej Building', 'Al Ghubra, Muscat', 'Sultanate of Oman'],
    // Google Maps: link opens the office in Maps; embed is the map shown on the Connect page.
    mapUrl: 'https://maps.app.goo.gl/ASNrdTPWcdRNcEHw7',
    mapEmbed: 'https://www.google.com/maps?q=23.5871098,58.4054142&z=17&output=embed',
  },
  socials: [
    { label: 'LinkedIn', short: 'in', href: '#' },
    { label: 'Facebook', short: 'f', href: '#' },
    { label: 'Instagram', short: 'ig', href: '#' },
    { label: 'X', short: 'x', href: '#' },
    { label: 'YouTube', short: 'yt', href: '#' },
  ],
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Works', href: '/works' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'About', href: '/about' },
  { label: 'Connect', href: '/connect' },
];

export const heroCards = [
  { n: '01', title: 'Branding', text: 'Strategy, logo design and corporate collaterals', href: '/services#branding' },
  { n: '02', title: 'Digital Growth', text: 'Social media, SEO, Google Ads and content', href: '/services#marketing' },
  { n: '03', title: 'Brand Activation', text: 'Events, outdoor, retail and vehicle branding', href: '/services#marketing' },
  { n: '04', title: 'Technology', text: 'Websites, e-commerce, apps and cloud', href: '/solutions' },
];

export const about = {
  intro: [
    'BREAKTHROUGH is a leading 360° marketing agency with nearly two decades of experience helping businesses build powerful brands, reach the right audience, and achieve measurable growth.',
    'Our expertise lies in creating integrated marketing strategies that connect digital and traditional channels for maximum impact. From digital marketing, social media management, performance advertising, SEO, website development, e-commerce solutions, and mobile app development to branding, creative design, commercial printing, signage, packaging, exhibitions, vehicle branding, and promotional campaigns, we deliver complete marketing solutions under one roof.',
  ],
  belief: [
    'At BREAKTHROUGH, we believe that successful marketing is built on the perfect combination of creativity, strategy, and technology. Our team develops customized campaigns that strengthen brand identity, engage customers, generate qualified leads, and increase sales across both digital and physical touchpoints.',
    "Whether you're launching a new business, expanding into new markets, or strengthening an established brand, BREAKTHROUGH provides end-to-end marketing strategies that combine innovative online marketing with impactful offline promotions to deliver sustainable business growth.",
  ],
  tags: [
    'Digital Marketing', 'Social Media', 'Performance Ads', 'SEO',
    'Website Development', 'E-Commerce', 'Mobile Apps', 'Branding',
    'Creative Design', 'Commercial Printing', 'Signage', 'Packaging',
    'Exhibitions', 'Vehicle Branding', 'Promotional Campaigns',
  ],
};

export const why = {
  title: ['Innovation.', 'Creativity.', 'Results.'],
  lead: 'Every successful brand begins with a breakthrough idea.',
  text: "We believe every business deserves innovative solutions that connect with customers, strengthen brand identity, and create measurable growth. Our team combines creativity, technology, and marketing expertise to build experiences that make businesses stand out in today's competitive digital landscape.",
  pillars: [
    { icon: 'spark', title: 'Creativity', text: 'Our creative team transforms ideas into impactful designs that make your brand stand out and stay memorable.' },
    { icon: 'target', title: 'Strategy', text: 'Customised campaigns that strengthen brand identity, engage customers, generate qualified leads and increase sales.' },
    { icon: 'cmd', title: 'Technology', text: "Scalable digital solutions built by our technology experts for today's competitive digital landscape." },
  ],
};

export const approach = {
  intro: 'We begin by understanding your business goals and challenges. Our creative team transforms ideas into impactful designs while our technology experts develop scalable digital solutions. Through strategic marketing, we help your brand reach the right audience and achieve long-term success.',
  steps: [
    { n: '01', title: 'Understand', text: 'We begin by understanding your business goals and challenges.' },
    { n: '02', title: 'Create', text: 'Our creative team transforms ideas into impactful designs.' },
    { n: '03', title: 'Build', text: 'Our technology experts develop scalable digital solutions.' },
    { n: '04', title: 'Grow', text: 'Strategic marketing helps your brand reach the right audience.' },
  ],
};

export const mission =
  'To empower businesses through innovative digital solutions that enhance brand visibility, improve customer engagement, and drive sustainable growth.';
export const vision =
  'To become one of the leading digital transformation and creative agencies in the region by delivering exceptional experiences, embracing innovation, and building long-lasting client relationships.';

export const values = [
  { n: '01', title: 'Innovation', text: 'We continuously explore new ideas, technologies, and creative approaches.' },
  { n: '02', title: 'Excellence', text: 'We are committed to delivering high-quality solutions with attention to every detail.' },
  { n: '03', title: 'Integrity', text: 'We build relationships based on trust, transparency, and professionalism.' },
  { n: '04', title: 'Collaboration', text: 'Great ideas come from working together with our clients as strategic partners.' },
  { n: '05', title: 'Growth', text: 'Our success is measured by the success of our clients.' },
];

export const cta = {
  title: "Let's create something remarkable together.",
  text: "Every successful project begins with a conversation. Whether you're launching a new business, refreshing your brand, or expanding your digital presence, BREAKTHROUGH is here to help you achieve your goals with creativity, innovation, and measurable results.",
  button: 'Contact Breakthrough Today',
};

// ---------- Services ----------
export const pillars = [
  {
    id: 'branding',
    n: '01',
    title: 'Branding',
    short: 'Brands with a clear purpose, direction and a memorable identity.',
    theme: 'red',
    links: ['Branding Strategy', 'Logo Design', 'Corporate Collaterals', 'Packaging & Merchandise'],
    linkIds: ['branding-strategy', 'logo-design', 'corporate-collaterals', 'packaging'],
    explore: 'Explore Branding',
    services: [
      {
        id: 'branding-strategy',
        title: 'Branding Strategy',
        text: "We develop brands with a clear purpose and direction. Our process begins with understanding your business, target audience, and competitors. We then define your brand positioning, messaging, visual identity, and communication strategy to create a consistent and memorable brand experience across both online and offline platforms. From logo design and brand guidelines to marketing collateral and digital presence, we ensure every element reflects your brand's values and supports long-term business growth.",
        processTitle: 'The Process',
        process: [
          ['Business Discovery', 'Understand your business, goals, vision, and target audience.'],
          ['Market Research', 'Analyze competitors, industry trends, and customer behavior.'],
          ['Brand Positioning', 'Define what makes your brand unique and valuable.'],
          ['Brand Identity Design', 'Create logos, colors, typography, and visual elements.'],
          ['Brand Messaging', 'Develop your brand voice, tagline, and key communication.'],
          ['Brand Guidelines', 'Establish standards for consistent brand usage.'],
          ['Marketing Assets', 'Design business stationery, packaging, social media, and promotional materials.'],
          ['Brand Launch & Growth', 'Implement your brand across digital and offline channels, monitor performance, and refine strategies for continuous growth.'],
        ],
      },
      {
        id: 'logo-design',
        title: 'Logo Design',
        text: 'We create unique, memorable, and professionally crafted logos that reflect your brand identity and leave a lasting impression. Our design process combines creativity with strategic thinking to ensure your logo represents your business values and stands out in the marketplace.',
        processTitle: 'The Process',
        process: [
          ['Brand Discovery', 'Understand your business, industry, and target audience.'],
          ['Concept Development', 'Brainstorm and create multiple creative logo concepts.'],
          ['Design & Refinement', 'Refine the selected concept with colors, typography, and layout.'],
          ['Client Review', 'Gather feedback and make revisions to perfect the design.'],
          ['Final Delivery', 'Provide high-resolution files in AI, EPS, SVG, PDF, PNG, and JPG formats, along with logo usage guidelines.'],
        ],
      },
      {
        id: 'corporate-collaterals',
        title: 'Corporate Collaterals',
        text: 'From concept to production, we deliver complete corporate branding solutions that ensure consistency, quality, and professionalism. Our team manages every stage, from creative design and artwork development to premium printing and final delivery, so your business materials make a strong and lasting impression.',
        listTitle: 'Includes',
        list: [
          'Business Cards', 'Letterheads', 'Envelopes', 'Company Profiles', 'Brochures & Flyers',
          'Presentation Folders', 'ID Cards', 'Notepads', 'Email Signatures',
          'Corporate Presentation Templates', 'Certificates & Stationery', 'Corporate Gifts',
        ],
      },
      {
        id: 'packaging',
        title: 'Packaging & Merchandise',
        text: 'Transform your products into memorable brand experiences with creative packaging and high-quality branded merchandise. From innovative package design to premium production, we create solutions that enhance product appeal, strengthen brand recognition, and leave a lasting impression on your customers.',
        listTitle: 'Our Services Include',
        list: [
          'Product Packaging Design', 'Labels & Stickers', 'Boxes & Cartons', 'Paper Bags & Carry Bags',
          'Gift Boxes', 'Hang Tags & Product Tags', 'Promotional Merchandise', 'Corporate Gifts',
          'Branded Apparel', 'Mugs, Pens, Bottles & Accessories',
        ],
      },
    ],
  },
  {
    id: 'marketing',
    n: '02',
    title: 'Marketing',
    short: 'Grow, engage and convert across every digital and physical platform.',
    theme: 'purple',
    links: ['Digital Growth', 'Social Media & SEO', 'Google Ads & Content', 'Brand Activation & Events'],
    linkIds: ['digital-growth', 'digital-growth', 'digital-growth', 'brand-activation'],
    explore: 'Explore Marketing',
    services: [
      {
        id: 'digital-growth',
        title: 'Digital Growth',
        text: 'Accelerate your business with strategic digital marketing solutions designed to increase brand visibility, attract the right audience, and drive measurable results. From building a strong social media presence to running high-performing advertising campaigns, we help your brand grow, engage, and convert across every digital platform.',
        listTitle: 'Services Include',
        list: [
          'Social Media Marketing', 'Google Ads', 'SEO', 'Website Marketing', 'Influencer Marketing',
          'Content Creation', 'Email Marketing', 'Analytics & Performance Reporting',
        ],
      },
      {
        id: 'brand-activation',
        title: 'Brand Activation',
        text: 'Bring your brand to life through impactful real-world marketing experiences that capture attention, build meaningful customer connections, and increase brand awareness. From events and retail branding to outdoor advertising and promotional campaigns, we create memorable experiences that turn audiences into loyal customers.',
        listTitle: 'Services Include',
        list: [
          'Events & Exhibitions', 'Outdoor Advertising', 'Retail Branding', 'Vehicle Branding',
          'Print Campaigns', 'Public Relations (PR)', 'Promotional Merchandise',
        ],
      },
    ],
  },
  {
    id: 'technology',
    n: '03',
    title: 'Technology',
    short: 'Fast, secure and scalable digital solutions for your business.',
    theme: 'mint',
    links: ['Website Development', 'Mobile & Web Apps', 'E-Commerce', 'Email Hosting & Cloud'],
    linkIds: ['website-development', 'mobile-web-apps', 'e-commerce', 'email-hosting'],
    explore: 'Explore Technology',
    services: [
      {
        id: 'website-development',
        title: 'Website Development',
        text: 'Build a powerful online presence with custom websites designed to engage visitors, strengthen your brand, and drive business growth. We create fast, responsive, and SEO-friendly websites that deliver an exceptional user experience across all devices.',
        listTitle: 'Solutions Include',
        list: [
          'Corporate Websites', 'E-commerce Websites', 'Landing Pages', 'Portfolio Websites',
          'Booking & Reservation Systems', 'CMS Development', 'Custom Web Applications',
          'Website Maintenance & Support', 'SEO Optimization', 'Website Hosting & Domain Management',
        ],
      },
      {
        id: 'mobile-web-apps',
        title: 'Mobile & Web Apps',
        text: 'Transform your ideas into powerful digital solutions with custom mobile and web applications tailored to your business needs. We develop secure, scalable, and user-friendly applications that streamline operations, enhance customer experiences, and support business growth.',
        listTitle: 'Solutions Include',
        list: [
          'Custom Web Applications', 'Android App Development', 'iOS App Development',
          'Cross-Platform Mobile Apps', 'Progressive Web Apps (PWA)', 'Customer Portals',
          'Business Management Systems', 'Booking & Reservation Systems', 'E-commerce Applications',
          'API Integration & Cloud Solutions',
        ],
      },
      {
        id: 'maintenance',
        title: 'Website Maintenance & Support',
        text: 'Keep your website secure, up-to-date, and performing at its best with our comprehensive maintenance and support services. We provide continuous monitoring, regular updates, security enhancements, and technical support to ensure your website remains reliable, fast, and optimized for your business.',
        listTitle: 'Solutions Include',
        list: [
          'Website Content Updates', 'CMS & Plugin Updates', 'Security Monitoring & Patches',
          'Website Backup & Recovery', 'Speed & Performance Optimization', 'Bug Fixes & Technical Support',
          'SEO Health Monitoring', 'Hosting & Domain Management', 'Uptime Monitoring', 'Feature Enhancements',
        ],
      },
      {
        id: 'e-commerce',
        title: 'E-Commerce',
        text: 'Launch and grow your online business with powerful e-commerce solutions designed to deliver seamless shopping experiences and drive sales. We build secure, scalable, and user-friendly online stores with integrated payment gateways, inventory management, and order processing to help your business succeed in the digital marketplace.',
        listTitle: 'Solutions Include',
        list: [
          'Custom E-Commerce Website Development', 'Online Store Design & Development',
          'Shopping Cart & Checkout Solutions', 'Payment Gateway Integration', 'Inventory & Order Management',
          'Multi-Vendor Marketplace Development', 'Product Catalog Management', 'Mobile Commerce (M-Commerce)',
          'SEO & Performance Optimization', 'Maintenance & Technical Support',
        ],
      },
      {
        id: 'email-hosting',
        title: 'Business Email Hosting',
        text: 'Enhance your business communication with secure, professional email hosting solutions using your own domain name. We provide reliable email services with enterprise-grade security, seamless access across devices, and expert support to keep your team connected and productive.',
        listTitle: 'Solutions Include',
        list: [
          'Professional Business Email Setup', 'Google Workspace & Microsoft 365 Configuration',
          'Email Migration', 'IMAP, POP3 & SMTP Configuration', 'Spam & Virus Protection',
          'SPF, DKIM & DMARC Configuration', 'Multi-Device Synchronization', 'Email Backup & Recovery',
          'User & Account Management', 'Ongoing Technical Support',
        ],
      },
      {
        id: 'cloud',
        title: 'Cloud Services',
        text: 'Empower your business with secure, scalable, and reliable cloud solutions that improve collaboration, enhance data security, and support business continuity. We help organizations migrate, manage, and optimize cloud infrastructure for greater flexibility and operational efficiency.',
        listTitle: 'Solutions Include',
        list: [
          'Cloud Infrastructure Setup', 'Cloud Migration Services', 'Cloud Storage & Backup',
          'Virtual Servers (VPS & Cloud Hosting)', 'Microsoft 365 & Google Workspace Solutions',
          'Disaster Recovery & Business Continuity', 'Cloud Security & Access Management',
          'Server Monitoring & Maintenance', 'Collaboration & Productivity Solutions', 'Managed Cloud Support',
        ],
      },
    ],
  },
];

// ---------- Works (placeholder showcase: replace with real projects) ----------
export const works = [
  { id: 1, cat: 'Branding', title: 'Brand Identity System', desc: 'Positioning, logo suite and brand guidelines.', art: 'rings', size: 'tall' },
  { id: 2, cat: 'Website', title: 'Corporate Website', desc: 'Responsive, SEO-friendly corporate site.', art: 'browser' },
  { id: 3, cat: 'Social Campaign', title: 'Social Media Campaign', desc: 'Content, ads and performance reporting.', art: 'bars' },
  { id: 4, cat: 'Packaging', title: 'Product Packaging', desc: 'Packaging design, labels and gift boxes.', art: 'boxes' },
  { id: 5, cat: 'Exhibition', title: 'Exhibition Stand', desc: 'Event presence and brand activation.', art: 'stage' },
  { id: 6, cat: 'Website', title: 'E-Commerce Store', desc: 'Online store with payments and inventory.', art: 'cart' },
  { id: 7, cat: 'Branding', title: 'Corporate Collaterals', desc: 'Stationery, profiles and presentation kits.', art: 'cards' },
  { id: 8, cat: 'Social Campaign', title: 'Performance Ads', desc: 'Google Ads and paid social for lead generation.', art: 'wave' },
  { id: 9, cat: 'Exhibition', title: 'Vehicle Branding', desc: 'Fleet graphics that travel with your brand.', art: 'road' },
];
