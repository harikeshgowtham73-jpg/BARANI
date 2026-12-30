export type GalleryCategory = 'all' | 'wooden' | 'traditional' | 'modern' | 'interior';
export type AccountRole = 'client' | 'dealer';
export type AppView = 'website' | 'login' | 'portal';

export interface ProductItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
  description: string;
  specs: string;
  image: string;
  alt: string;
  accent?: 'gold' | 'peacock' | 'featured';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'architecture' | 'manufacturing' | 'carpenter' | 'customize' | 'repair';
}

export interface GalleryItem {
  id: string;
  title: string;
  categoryLabel: string;
  categoryColor: 'peacock' | 'gold';
  categories: Exclude<GalleryCategory, 'all'>[];
  image: string;
  alt: string;
  spanClass: string;
  heightClass: string;
  details: string;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  submittedAt: string;
}

export interface PortalSession {
  identifier: string;
  role: AccountRole;
  remember: boolean;
  signedInAt: string;
  authMethod: 'password' | 'whatsapp-otp';
}

export const BRAND_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrB1cg6XF6wjoY1_fN4Sbz8ADjyAZTTlkksUoaciSnti0H8lWw1xw4GwG3XrAV9cUNqckkc2GwPNG-O93v8CNVN-l9D6AbDOknliCHS6cIiv-394nIPPpXBhgN8X-1dJxSTCGw6IxA_XZ7dDBbvjLjSzn3Hb2wDNBGrgzLwIJb3fUM1kRxQSnWQ-3Fn2iqflVQ5uoYCRq5FRP0t1eBDdnTi-79p42zVenNoyBAhhiV5eVhjIRkpxlinbZC8T8F0H',
  heroEntrance: 'https://lh3.googleusercontent.com/aida/ALJJyrCRRc_AjCsFAu713h7141itss3vp8ih1CByq2Nrr0N7qmL_VAWc3UFsLY66pKZ28S-5Y5vr2LUcFKYaEalcS9UAaxdFSilKj9yYMcEsI4jkHsmoxg5Trxv_iRWBJvhmU22afKtqjwdiSJHMEzemJ-Wpu7ZNtWrfcBXhQfEB5Gmng_X49LQP588F4VdWfkHKJYJRs_mICuoX9987u2n8RBckT29G_vJxtfreJ7tKZywfE71ubGp0ym0C86on1g',
  aboutCraftsmanship: 'https://lh3.googleusercontent.com/aida/ALJJyrCBKl0tWtNBDzF0z9t9l0gA3wihS4Ce2EbnI9xYGWzXj3vbXNEVHhl07dl_1tJiekCXi-Gg8bBQk9TttFTzETlI5ZAqDsO-VrvpYQCjqMwConl-2qUIDzvfQvAnQfuP7Cp4we8P6JD6j0T0uT8j8E5o6OVgJEgsJ2wiZqUe1SaVFPEvxVVAlYl3zEMDibDLBv7G1y2S_9QJOzB0Trfxt_HnNyaJHNgvO6DZD1hnQ8Llc5yC7tol9kVrLL0BOOfu',
  traditionalCarved: 'https://lh3.googleusercontent.com/aida/ALJJyrAbOR4PahGEEMdDiA19ezZ9bQ4yNNqHd4_TZPZlI3LkZQTCFegk5aiWOCVTiy51pEyZdQL_SN4GrlE-It6ZTbZq9_bkC56tmibNNGnQaAsRlQFhsnGUH0pUe9Gzxw__B34hvyquORU-UbxGYh4cpCg15wDPHv5sxjrdv4A3dEHzP8vlswwNZS7gDDPsP77AHDvcDBzU4AixF3yAcokbt5312T-wGqSPu3czk_-epYi-1ZWefTh1GyBjcYpJ7ByqkfeaFw',
  modernMain: 'https://lh3.googleusercontent.com/aida/ALJJyrAwq8kT3MztGQRCpfQXuDOPIlnSg-ysc2YpEMDjn3mgGjq6gU6g3FrSqUegRKbJUgCJKCD9cRl7V8JZ9XtUSjgvhNs4mRhsojnFoGGYnaI62dP9-oL8EYYVGNhsrbZmwYqpe1yiOiRPvmGxHY6ye-nBTfWPY4cvcZceSTaa4uefio0qZWoZlib8zBAUB_cJlwCn9Zdvr922eCTE3kY5hoNbZ4lX1Yv9INNtEMS6Z27dbTMPFvrKDPjS0oq',
  designer: 'https://lh3.googleusercontent.com/aida/ALJJyrBuVHXgZHXBPmu_OAlgDuLVodHHal2JdjgkzTRGDNkLnSAOM5OoF3i-eYqU2L6fdBzdRLnoiXm9hPsvQILXGdA1DkTX_cesBRV2xjgFfatYIwQBvcMwBunTCSPBb06XNQJzD7vW5SHAIm4MYVBR5ilqzqprjy0R09i1JbtMUQwR8RlsBGABOQBGwcfkXokGDUwkhe7BYxIjlcLGpNu2ZiWBjzIvNTA74jg5MtAU5TTgL7J5L801HKw',
  poojaRoom: 'https://lh3.googleusercontent.com/aida/ALJJyrC_iyM-SdT2gYp68kctL5LU-QD55hmJWCv3QRSmE5Q33AdRZZ1pv3F2fZpVAE54Bo1aXbgysgHvlGE6PMrW-TbXLPXYRPMoqCDhCxh4YVYNduKUCbXh76nrQn9MRlDWsgraX-KOvl1hhxXzO1Gl88NQ5Es42LIj-DSiuE-WIlXV7buqb-zTYatOn7A6YUk24RtYrMAAlcSyi2sGXMjv8NsqjKpNZHHAVFUqz8XpLCdsWNCE9WvQl7Ckkuw',
  glass: 'https://lh3.googleusercontent.com/aida/ALJJyrA5oHSLc9sFvplNE-BlTTVzMtEePMzyT0xkJIXztadKzxK7izhVyvA_i2V_mZnUarZI-mznP2IBHY9YF0uUPaMei9Cz-4Io4sHc5MgfwW3e-jFklXzjC-Qem1f8ro58A4zBSQD5xEsPRGJLkb9NXiCYQRrf7qlhFhiwr-OtK5LKhBxBYw-9DVzzmPjdynKhWCCHjFe4TxYS5RnYiy5rAKbKCHoNetPXBqzRtX7BuX4WFJQWxII',
  sliding: 'https://lh3.googleusercontent.com/aida/ALJJyrDIkMWtQHOw9TRMNxd5ph56j6_ZDcNkvHlv-AZM0ZvwL-KuAO0kW_S0MPCKccbupzI4N8ZB4vsg3RjK6xa6HAtkzBtL2tkx90Ju1QxcWLp9hlhAj6f-QfzgdF1dFttC3f4Cm5pwFtRPTLYLXfWPb27lMDNzEWh9k6hk5WovQdIA3w84tuYofnXTIzOaSPLHgkVow_zVzpDmbrhtT4uoQ0oB59wEa-t_beR1O2w-2XgJtwC7x-5ahA',
  customized: 'https://lh3.googleusercontent.com/aida/ALJJyrCukocVHWAF341fcQllx18w2uZO-zGRonFs3x8w2RC86c6V3PDyXVTNh1PlCZGus6DcQci8BgUn1zxQbyYQ4rJQ1-Gke2f8zIWnIFk1NeM9A6Zbjnmu7iJ166mqbG0jZic6C-w3mxdNqgryJUwGGqnMtRi2Oiev0a8XWm6NYA17qH3r8qXGheCxqSri5OU_cRPMJoM7E_ZyMt5ZvA8fCD2x1SONJvEDs5e5MMRlOn1W_PD4DqVuXOiLXw',
} as const;

export const STUDIO_INFO = {
  brandName: 'OHM DOORS & DESIGNERS',
  tagline: 'Traditional Elegance. Modern Designs.',
  headerSubtitle: 'Traditional Elegance • Modern Craft',
  owner: 'T. Baranidharan',
  phoneDisplay: '+91 96294 24164',
  phoneRaw: '919629424164',
  hours: 'Mon–Sat, 9:30 AM – 7:30 PM',
  address: 'No. 48, Heritage Timber Avenue, Design District, Chennai',
  shortAddress: 'No. 48, Heritage Timber Avenue, Chennai',
  email: 'enquiries@omdoorsdesigners.com',
  whatsappUrl: 'https://wa.me/919629424164',
} as const;

export const CRAFTSMANSHIP_HIGHLIGHTS = [
  { value: '100% Teak', label: 'Seasoned & kiln-dried hardwood' },
  { value: 'Heritage', label: 'Hand-carved & CNC-milled precision' },
  { value: '15 Year', label: 'Structural & finish warranty' },
  { value: 'Bespoke', label: 'Custom-fitted to your threshold' },
] as const;

export const PRODUCTS: ProductItem[] = [
  {
    id: 'traditional-wooden-doors',
    title: 'Traditional Wooden Doors',
    tag: 'Heritage Teak',
    summary:
      'Hand-carved Burmese teak and seasoned hardwood doors featuring classic temple borders and warm natural wood finishes.',
    description:
      'Crafted from seasoned Burmese and Ghana teakwood with traditional mortise-and-tenon joinery, deep relief carvings, and antique brass hardware options.',
    specs: 'Thickness: 45mm–54mm | Wood: Burma Teak / Rosewood | Finish: Hand-rubbed Natural Oil or Matte PU',
    image: BRAND_IMAGES.traditionalCarved,
    alt: 'Traditional hand-carved solid teak wooden door',
  },
  {
    id: 'main-entrance-doors',
    title: 'Main Entrance Doors',
    tag: 'Grand Threshold',
    summary:
      'Heavy-duty statement entrance doors engineered for weather resistance, multi-point security, and commanding curb appeal.',
    description:
      'Steel-reinforced solid timber entrance doors built to withstand sun and monsoon exposure while integrating smart biometric locks and royal gold pulls.',
    specs: 'Thickness: 54mm–65mm | Core: Steel-Reinforced Teak | Security: Multi-Point Mortise & Smart Lock Ready',
    image: BRAND_IMAGES.modernMain,
    alt: 'Grand main entrance door with royal gold pull handle',
  },
  {
    id: 'modern-designer-doors',
    title: 'Modern Designer Doors',
    tag: 'Contemporary Craft',
    summary:
      'Sculptural CNC-fluted panels, metallic brass inlays, and book-matched veneers designed for luxury modern interiors.',
    description:
      'Architectural statement doors pairing smoked oak and walnut veneers with flush brushed-brass inlays and concealed hinges.',
    specs: 'Thickness: 45mm Acoustic Core | Inlays: Brushed Royal Gold / Matte Black | Hinges: 3D Concealed',
    image: BRAND_IMAGES.designer,
    alt: 'Modern designer door with geometric grooves and gold inlay',
  },
  {
    id: 'pooja-room-doors',
    title: 'Pooja Room Doors',
    tag: 'Sacred Craftsmanship',
    summary:
      'Auspicious double-leaf teakwood pooja doors adorned with Om motifs, peacock carvings, and traditional brass bell panels.',
    description:
      'Bespoke sacred sanctuary doors featuring hand-carved Tamil Om emblems, peacock and lotus reliefs, ventilation jaali panels, and pure brass temple bells.',
    specs: 'Configuration: Single or Double Leaf | Timber: First-Grade Burma Teak | Accents: Cast Brass Bells & Om Medallions',
    image: BRAND_IMAGES.poojaRoom,
    alt: 'Sacred carved teakwood Pooja room double door with brass bells',
    accent: 'peacock',
  },
  {
    id: 'glass-doors',
    title: 'Glass Doors',
    tag: 'Light & Elegance',
    summary:
      'Slim anodized black and champagne-gold framed doors with tempered fluted, frosted, or etched architectural glass.',
    description:
      'Precision-extruded slim aluminum and timber-clad frames fitted with 10mm–12mm toughened fluted, smoked, or frosted safety glass.',
    specs: 'Glass: 10mm–12mm Toughened | Frame: Matte Black / Brushed Gold | Acoustic Seal: Drop-Down Perimeter',
    image: BRAND_IMAGES.glass,
    alt: 'Architectural fluted and clear glass interior partition door',
  },
  {
    id: 'sliding-doors',
    title: 'Sliding Doors',
    tag: 'Space-Saving Systems',
    summary:
      'Whisper-quiet soft-close pocket and telescopic sliding doors for living rooms, patios, and wardrobe suites.',
    description:
      'Concealed ceiling-track and synchronized telescopic sliding doors engineered with German soft-close rollers rated up to 120kg per leaf.',
    specs: 'Track: Concealed Ceiling / Pocket | Capacity: 120kg Soft-Close | Panels: Solid Wood or Smoked Glass',
    image: BRAND_IMAGES.sliding,
    alt: 'Floor-to-ceiling walnut and smoked glass sliding door',
  },
  {
    id: 'customized-doors',
    title: 'Customized Doors',
    tag: 'Made to Measure',
    summary:
      'Double-height villa entrances, arched temple frames, custom family emblems, and architect-specified dimensions—built from your exact drawings and material palette.',
    description:
      '100% bespoke fabrication tailored to non-standard heights, arched openings, custom carved motifs, and architect CAD specifications.',
    specs: 'Max Height: Up to 3.6m | Styles: Arched, Double-Leaf, Pivot, Sidelight | Lead Time: 3–5 Weeks',
    image: BRAND_IMAGES.customized,
    alt: 'Custom-designed oversized double-leaf entrance door',
    accent: 'featured',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-designing',
    title: 'Custom Door Designing',
    description:
      'Personalized design consultations, Vastu-aligned entrance proportions, 3D carving layouts, and wood-and-brass sample previews.',
    icon: 'architecture',
  },
  {
    id: 'manufacturing',
    title: 'Door Manufacturing',
    description:
      'Precision CNC routing combined with master hand-carving, kiln-dried timber joinery, and multi-layer weather-resistant polishing.',
    icon: 'manufacturing',
  },
  {
    id: 'installation',
    title: 'Door Installation',
    description:
      'Laser-aligned frame installation, heavy-duty hinge and pivot fitting, smart digital lock setup, and clean site handover.',
    icon: 'carpenter',
  },
  {
    id: 'customization',
    title: 'Door Customization',
    description:
      'Bespoke sizing, custom stain matching to your interior woodwork, sacred brass emblems, and acoustic or fire-rated core upgrades.',
    icon: 'customize',
  },
  {
    id: 'repair-maintenance',
    title: 'Door Repair and Maintenance',
    description:
      'Teakwood repolishing, hinge realignment, lockset replacement, and weather-seal servicing to preserve your doors for decades.',
    icon: 'repair',
  },
];

export const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Designs' },
  { id: 'wooden', label: 'Premium Wooden' },
  { id: 'traditional', label: 'Traditional Carved' },
  { id: 'modern', label: 'Modern Entrance' },
  { id: 'interior', label: 'Luxury Interior' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'imperial-walnut-pivot',
    title: 'Imperial Walnut Pivot Entrance',
    categoryLabel: 'Modern Entrance',
    categoryColor: 'peacock',
    categories: ['wooden', 'modern'],
    image: BRAND_IMAGES.heroEntrance,
    alt: 'Modern walnut pivot entrance door with gold pull',
    spanClass: 'md:col-span-7',
    heightClass: 'h-80 md:h-96',
    details: 'Monumental solid walnut pivot entrance finished in matte exterior PU with custom brushed royal-gold architectural pull hardware.',
  },
  {
    id: 'auspicious-teak-pooja',
    title: 'Auspicious Teak Pooja Sanctum',
    categoryLabel: 'Traditional Carved',
    categoryColor: 'gold',
    categories: ['traditional', 'wooden'],
    image: BRAND_IMAGES.poojaRoom,
    alt: 'Traditional carved teakwood Pooja room door with brass bells',
    spanClass: 'md:col-span-5',
    heightClass: 'h-80 md:h-96',
    details: 'Double-leaf sacred pooja sanctuary door carved in first-grade Burma teak featuring brass temple bells and fine pierced jaali panels.',
  },
  {
    id: 'heritage-temple-border',
    title: 'Heritage Temple Border Teak',
    categoryLabel: 'Traditional Carved',
    categoryColor: 'gold',
    categories: ['traditional', 'wooden'],
    image: BRAND_IMAGES.traditionalCarved,
    alt: 'Hand-carved Burmese teakwood entrance door',
    spanClass: 'md:col-span-4',
    heightClass: 'h-72',
    details: 'Deep-relief hand-carved temple perimeter mouldings paired with mortise-and-tenon solid teak framing for enduring curb appeal.',
  },
  {
    id: 'atelier-fluted-glass',
    title: 'Atelier Fluted Glass Suite',
    categoryLabel: 'Luxury Interior',
    categoryColor: 'peacock',
    categories: ['interior'],
    image: BRAND_IMAGES.glass,
    alt: 'Luxury fluted glass double partition door',
    spanClass: 'md:col-span-4',
    heightClass: 'h-72',
    details: 'Slim champagne-anodized double partition frame fitted with 10mm toughened fluted glass that balances natural light and acoustic privacy.',
  },
  {
    id: 'linea-pocket-slider',
    title: 'Linea Concealed Pocket Slider',
    categoryLabel: 'Luxury Interior',
    categoryColor: 'peacock',
    categories: ['interior', 'wooden'],
    image: BRAND_IMAGES.sliding,
    alt: 'Concealed track walnut and smoked glass sliding door',
    spanClass: 'md:col-span-4',
    heightClass: 'h-72',
    details: 'Ceiling-recessed soft-close sliding partition crafted from smoked glass and book-matched walnut veneers for seamless open-plan living.',
  },
];

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#products', label: 'Products' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
] as const;
