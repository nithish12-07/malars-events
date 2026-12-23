/**
 * Bundled Tamil Nadu event sample photography and catalog fallback.
 * Live Django REST API data always takes priority when the backend is running;
 * this ensures images and service cards also display if the frontend runs standalone.
 */
const IMAGE_MODULES = import.meta.glob("../assets/images/*.jpg", {
  eager: true,
  import: "default",
});

export function getBundledImage(filename) {
  if (!filename) return null;
  const key = `../assets/images/${filename}`;
  return IMAGE_MODULES[key] || null;
}

export const FALLBACK_HERO_IMAGE = getBundledImage("hero-tamil-wedding.jpg");

export const FALLBACK_SERVICE_CATEGORIES = [
  { id: 1, name: "Wedding and Traditional Services", slug: "wedding-and-traditional-services", service_count: 11 },
  { id: 2, name: "Art and Beauty", slug: "art-and-beauty", service_count: 3 },
  { id: 3, name: "Decoration Support", slug: "decoration-support", service_count: 2 },
  { id: 4, name: "Entertainment", slug: "entertainment", service_count: 3 },
  { id: 5, name: "Event Support", slug: "event-support", service_count: 3 },
  { id: 6, name: "Game Stalls", slug: "game-stalls", service_count: 3 },
  { id: 7, name: "Snack Stalls", slug: "snack-stalls", service_count: 3 },
];

const RAW_SERVICES = [
  { id: 1, category_name: "Wedding and Traditional Services", category_slug: "wedding-and-traditional-services", name: "Welcome Girls", slug: "welcome-girls", short_description: "Courteous Tamil women in traditional Kanjeevaram silk sarees welcoming guests with warmth and rose water.", file: "welcome-girls.jpg", is_featured: true, ideal_for: "Tamil Weddings, Receptions, Engagements, Housewarmings" },
  { id: 2, category_name: "Wedding and Traditional Services", category_slug: "wedding-and-traditional-services", name: "Hosties / Event Hostesses", slug: "hosties-event-hostesses", short_description: "Professional, well-spoken Indian event hostesses assisting guests, VIP seating, and event flow.", file: "event-hostesses.jpg", is_featured: true, ideal_for: "Wedding Receptions, Corporate Events, College & Cultural Functions" },
  { id: 3, category_name: "Wedding and Traditional Services", category_slug: "wedding-and-traditional-services", name: "Welcome Doll", slug: "welcome-doll", short_description: "Cheerful Mickey Mouse doll, Teddy Bear doll, and Joker doll welcome mascots greeting wedding & birthday guests.", file: "welcome-doll.jpg", is_featured: false, ideal_for: "Weddings, Birthday Parties, Baby Showers, Receptions" },
  { id: 4, category_name: "Wedding and Traditional Services", category_slug: "wedding-and-traditional-services", name: "Mehandhi Art", slug: "mehandhi-art", short_description: "Skilled Indian bridal and guest mehndhi artists crafting intricate natural henna designs.", file: "mehandhi-art.jpg", is_featured: true, ideal_for: "Bridal Mehndhi, Engagement, Baby Shower, Sangeet & Cultural Events" },
  { id: 5, category_name: "Wedding and Traditional Services", category_slug: "wedding-and-traditional-services", name: "Bridal Works", slug: "bridal-works", short_description: "Dedicated South Indian bridal saree draping, traditional adornment, and muhurtham prep support.", file: "bridal-works.jpg", is_featured: false, ideal_for: "Tamil Weddings, Engagements, Puberty Ceremonies, Baby Showers" },
  { id: 6, category_name: "Wedding and Traditional Services", category_slug: "wedding-and-traditional-services", name: "Stall Works", slug: "stall-works", short_description: "Festive traditional Tamil Nadu event stall setups for return gifts, activities, and guest engagement.", file: "stall-works.jpg", is_featured: true, ideal_for: "Tamil Weddings, Receptions, Engagements, College & Cultural Fests" },
  { id: 7, category_name: "Wedding and Traditional Services", category_slug: "wedding-and-traditional-services", name: "Ceremony Works", slug: "ceremony-works", short_description: "Organized arrangement of Tamil ritual items, kuthu vilakku lamps, garlands, and samagri.", file: "ceremony-works.jpg", is_featured: false, ideal_for: "Muhurtham, Nichayathartham, Seemantham, Sashtiapthapoorthi" },
  { id: 8, category_name: "Wedding and Traditional Services", category_slug: "wedding-and-traditional-services", name: "Aarthi Plates", slug: "aarthi-plates", short_description: "Artistically decorated traditional Tamil wedding aarthi plates with lamps, flowers, and auspicious motifs.", file: "aarthi-plates.jpg", is_featured: true, ideal_for: "Wedding Couple Welcome, Nalangu, Engagement, Gruhapravesam" },
  { id: 9, category_name: "Wedding and Traditional Services", category_slug: "wedding-and-traditional-services", name: "Plate Packing", slug: "plate-packing", short_description: "Elegant seer varisai and tamboolam return-gift plate packing wrapped with ribbons and net.", file: "plate-packing.jpg", is_featured: false, ideal_for: "Engagements, Seer Varisai, Baby Showers, Wedding Return Gifts" },
  { id: 10, category_name: "Wedding and Traditional Services", category_slug: "wedding-and-traditional-services", name: "Poo Kolam", slug: "poo-kolam", short_description: "Vibrant traditional Tamil flower kolam crafted fresh with marigold, rose, and jasmine petals.", file: "poo-kolam.jpg", is_featured: true, ideal_for: "Weddings, Receptions, Pongal & Temple Festivals, Housewarmings" },
  { id: 11, category_name: "Wedding and Traditional Services", category_slug: "wedding-and-traditional-services", name: "Rangoli Kolam", slug: "rangoli-kolam", short_description: "Intricate colourful traditional pulli and sikku kolam artwork for festive entrances.", file: "rangoli-kolam.jpg", is_featured: false, ideal_for: "Weddings, Cultural Events, College Functions, Family Celebrations" },
  { id: 12, category_name: "Art and Beauty", category_slug: "art-and-beauty", name: "Pencil Art", slug: "pencil-art", short_description: "Live Indian pencil portrait artists sketching memorable keepsakes for guests during your event.", file: "pencil-art.jpg", is_featured: false, ideal_for: "Wedding Receptions, Birthday Parties, Corporate & College Events" },
  { id: 13, category_name: "Art and Beauty", category_slug: "art-and-beauty", name: "Nail Art", slug: "nail-art", short_description: "Trendy festive nail art booth offering safe polish, glitter, and bridal-inspired designs.", file: "nail-art.jpg", is_featured: false, ideal_for: "Mehndhi Functions, Sangeet, Birthday Parties, Ladies Gatherings" },
  { id: 14, category_name: "Art and Beauty", category_slug: "art-and-beauty", name: "Tattoo Stalls", slug: "tattoo-stalls", short_description: "Skin-safe temporary glitter, metallic, and airbrush tattoo stall loved by kids and youth.", file: "tattoo-stalls.jpg", is_featured: false, ideal_for: "Birthday Parties, Wedding Receptions, College & Cultural Fests" },
  { id: 15, category_name: "Decoration Support", category_slug: "decoration-support", name: "Bedroom Decoration", slug: "bedroom-decoration", short_description: "Graceful, romantic floral and fabric bedroom decoration for newlywed welcome nights.", file: "bedroom-decoration.jpg", is_featured: false, ideal_for: "Newlywed Welcome, Anniversaries, Surprise Family Celebrations" },
  { id: 16, category_name: "Decoration Support", category_slug: "decoration-support", name: "Balloon Decoration", slug: "balloon-decoration", short_description: "Cheerful colourful balloon arches, photo corners, and ceiling styling for birthday & baby showers.", file: "balloon-decoration.jpg", is_featured: false, ideal_for: "Birthday Parties, Baby Showers, Naming Ceremonies, Home Celebrations" },
  { id: 17, category_name: "Entertainment", category_slug: "entertainment", name: "MC / Master of Ceremonies", slug: "mc-master-of-ceremonies", short_description: "Lively bilingual Tamil & English event anchors hosting games, introductions, and smooth schedules.", file: "mc-anchor.jpg", is_featured: false, ideal_for: "Wedding Receptions, Birthday Parties, Sangeet, Corporate Events" },
  { id: 18, category_name: "Entertainment", category_slug: "entertainment", name: "DJ Services", slug: "dj-services", short_description: "Vibrant DJ music setup playing Tamil hits, folk beats, and celebratory mixes.", file: "dj-services.jpg", is_featured: false, ideal_for: "Wedding Receptions, Sangeet, Birthday Parties, College Fests" },
  { id: 19, category_name: "Entertainment", category_slug: "entertainment", name: "Dance Performances", slug: "dance-performances", short_description: "Graceful Bharatanatyam, Tamil folk, and celebratory fusion dance troupes.", file: "dance-performances.jpg", is_featured: false, ideal_for: "Wedding Receptions, Cultural Events, College Functions, Corporate Galas" },
  { id: 20, category_name: "Event Support", category_slug: "event-support", name: "Bouncers", slug: "bouncers", short_description: "Courteous, disciplined event security personnel ensuring safe crowd and VIP management.", file: "bouncers-security.jpg", is_featured: false, ideal_for: "Grand Weddings, Receptions, College Fests, VIP Events" },
  { id: 21, category_name: "Event Support", category_slug: "event-support", name: "Parking Assistance", slug: "parking-assistance", short_description: "Organized traffic and vehicle parking coordinators preventing congestion outside venues.", file: "parking-assistance.jpg", is_featured: false, ideal_for: "Weddings, Receptions, Temple & Cultural Gatherings" },
  { id: 22, category_name: "Event Support", category_slug: "event-support", name: "Supporting Boys and Girls", slug: "supporting-boys-and-girls", short_description: "Dependable young event support crew helping with trays, seating, gifts, and backstage logistics.", file: "supporting-staff.jpg", is_featured: false, ideal_for: "Weddings, Engagements, Baby Showers, Cultural & College Functions" },
  { id: 23, category_name: "Game Stalls", category_slug: "game-stalls", name: "Gun Shoot Games", slug: "gun-shoot-games", short_description: "Exciting carnival balloon and target gun shoot game stall with attendant and fun prizes.", file: "game-stalls-gun.jpg", is_featured: false, ideal_for: "Birthday Parties, Wedding Receptions, College & Family Fests" },
  { id: 24, category_name: "Game Stalls", category_slug: "game-stalls", name: "Ring Toss Games", slug: "ring-toss-games", short_description: "Cheerful colourful ring toss carnival stall where guests of all ages win exciting prizes.", file: "game-stalls-ring-toss.jpg", is_featured: false, ideal_for: "Birthday Parties, Receptions, School & College Carnivals" },
  { id: 25, category_name: "Game Stalls", category_slug: "game-stalls", name: "Other Customer-Requested Game Stalls", slug: "other-customer-requested-game-stalls", short_description: "Customizable carnival games such as dart throw, cup pyramid, lucky spin wheel, and more.", file: "game-stalls-ring-toss.jpg", is_featured: false, ideal_for: "Birthday Parties, Corporate Family Days, Receptions, College Fests" },
  { id: 26, category_name: "Snack Stalls", category_slug: "snack-stalls", name: "Popcorn Stalls", slug: "popcorn-stalls", short_description: "Freshly popped warm butter popcorn stall with hygienic serving cups and cheerful attendant.", file: "snack-stalls-popcorn.jpg", is_featured: true, ideal_for: "Birthday Parties, Wedding Receptions, College & Cultural Events" },
  { id: 27, category_name: "Snack Stalls", category_slug: "snack-stalls", name: "Cotton Candy Stalls", slug: "cotton-candy-stalls", short_description: "Colourful live-spun fluffy cotton candy (panjumittai) stall loved by kids and families.", file: "snack-stalls-cotton-candy.jpg", is_featured: false, ideal_for: "Birthday Parties, Wedding Receptions, Baby Showers, Carnivals" },
  { id: 28, category_name: "Snack Stalls", category_slug: "snack-stalls", name: "Other Customer-Requested Snack Stalls", slug: "other-customer-requested-snack-stalls", short_description: "Custom fun treat stalls like sweet corn cups, chocolate fountain, or ice gola on request.", file: "snack-stalls-popcorn.jpg", is_featured: false, ideal_for: "Birthday Parties, Receptions, Family Get-Togethers, Fests" },
];

export const FALLBACK_SERVICES = RAW_SERVICES.map((svc) => ({
  ...svc,
  full_description: svc.short_description,
  highlights: [
    "Tailored to Tamil Nadu traditional & modern celebration customs",
    "Coordinated by S Malar's Events Supporters across Tamil Nadu",
  ],
  image_url: getBundledImage(svc.file),
  image_alt: `${svc.name} — S Malar's Events Supporters, Trichy & Tamil Nadu`,
}));

export const FALLBACK_GALLERY_CATEGORIES = [
  { id: 1, name: "Tamil Weddings", slug: "tamil-weddings", image_count: 2 },
  { id: 2, name: "Receptions", slug: "receptions", image_count: 4 },
  { id: 3, name: "Birthday Parties", slug: "birthday-parties", image_count: 2 },
  { id: 4, name: "Welcome Services", slug: "welcome-services", image_count: 5 },
  { id: 5, name: "Mehandhi and Bridal Works", slug: "mehandhi-and-bridal-works", image_count: 2 },
  { id: 6, name: "Traditional Ceremonies", slug: "traditional-ceremonies", image_count: 4 },
  { id: 7, name: "Poo Kolam and Rangoli", slug: "poo-kolam-and-rangoli", image_count: 2 },
  { id: 8, name: "Game Stalls", slug: "game-stalls", image_count: 2 },
  { id: 9, name: "Snack Stalls", slug: "snack-stalls", image_count: 2 },
  { id: 10, name: "Entertainment", slug: "entertainment", image_count: 3 },
  { id: 11, name: "Decoration Support", slug: "decoration-support", image_count: 1 },
];

const RAW_GALLERY = [
  ["Tamil Weddings", "tamil-weddings", "Grand Tamil Wedding Welcome & Lamps", "Traditional entrance hospitality with brass kuthu vilakku lamps and fresh garlands.", "Trichy, Tamil Nadu", "hero-tamil-wedding.jpg", true],
  ["Tamil Weddings", "tamil-weddings", "South Indian Bridal Muhurtham Elegance", "Traditional Tamil bride adorned in rich Kanjeevaram silk saree and temple jewellery.", "Thanjavur, Tamil Nadu", "bridal-works.jpg", true],
  ["Welcome Services", "welcome-services", "Silk Saree Welcome Girls Team", "Smiling Tamil welcome girls in traditional silk sarees greeting guests with rose water.", "Trichy, Tamil Nadu", "welcome-girls.jpg", true],
  ["Welcome Services", "welcome-services", "Event Hostesses Assisting Reception Guests", "Courteous Indian event hostesses guiding families at a reception hall.", "Madurai, Tamil Nadu", "event-hostesses.jpg", false],
  ["Welcome Services", "welcome-services", "Mickey Mouse Welcome Doll", "Cheerful Mickey Mouse mascot doll greeting kids and families at the entrance.", "Trichy, Tamil Nadu", "welcome-doll-mickey.jpg", false],
  ["Welcome Services", "welcome-services", "Teddy Bear Welcome Doll", "Cute giant Teddy Bear welcome doll entertaining children and wedding guests.", "Trichy, Tamil Nadu", "welcome-doll-teddy.jpg", false],
  ["Welcome Services", "welcome-services", "Joker Welcome Doll", "Lively, colourful Joker doll mascot bringing smiles and fun photo moments.", "Trichy, Tamil Nadu", "welcome-doll-joker.jpg", false],
  ["Mehandhi and Bridal Works", "mehandhi-and-bridal-works", "Intricate Indian Bridal Mehndhi Art", "Detailed traditional bridal henna work adorned with bangles and marigold blooms.", "Coimbatore, Tamil Nadu", "mehandhi-art.jpg", true],
  ["Mehandhi and Bridal Works", "mehandhi-and-bridal-works", "Traditional Nail Art Station", "Festive pastel and gold nail art counter for bridesmaids and guests.", "Trichy, Tamil Nadu", "nail-art.jpg", false],
  ["Traditional Ceremonies", "traditional-ceremonies", "Traditional Tamil Wedding Stall Works", "Festive silk-draped return-gift and activity stalls inside a Tamil mandapam.", "Trichy, Tamil Nadu", "stall-works.jpg", true],
  ["Traditional Ceremonies", "traditional-ceremonies", "Muhurtham Ritual Brass Platters", "Arranged brass lamps, betel leaves, turmeric, coconuts, and jasmine garlands.", "Kumbakonam, Tamil Nadu", "ceremony-works.jpg", false],
  ["Traditional Ceremonies", "traditional-ceremonies", "Ornate Tamil Wedding Aarthi Plates", "Decorated traditional aarthi plates with glowing diyas and auspicious motifs.", "Trichy, Tamil Nadu", "aarthi-plates.jpg", true],
  ["Traditional Ceremonies", "traditional-ceremonies", "Seer Varisai & Return-Gift Plate Packing", "Festive wrapped engagement and tamboolam plates with ribbons and tulle.", "Karur, Tamil Nadu", "plate-packing.jpg", false],
  ["Poo Kolam and Rangoli", "poo-kolam-and-rangoli", "Fresh Marigold & Jasmine Poo Kolam", "Traditional Tamil flower kolam crafted neatly at a wedding entrance.", "Trichy, Tamil Nadu", "poo-kolam.jpg", true],
  ["Poo Kolam and Rangoli", "poo-kolam-and-rangoli", "Colourful Traditional Rangoli Kolam", "Vibrant symmetrical rangoli artwork welcoming guests at a family celebration.", "Salem, Tamil Nadu", "rangoli-kolam.jpg", false],
  ["Birthday Parties", "birthday-parties", "Sky Blue & Silver Birthday Balloons", "Cheerful Tamil Nadu birthday party balloon arch and photo corner styling.", "Trichy, Tamil Nadu", "balloon-decoration.jpg", false],
  ["Birthday Parties", "birthday-parties", "Playful Kids Temporary Tattoo Stall", "Skin-safe glitter and stencil tattoos delighting children at a birthday event.", "Chennai, Tamil Nadu", "tattoo-stalls.jpg", false],
  ["Decoration Support", "decoration-support", "Romantic Newlywed Bedroom Floral Styling", "Soft floral garlands and warm lighting prepared for newlywed welcome.", "Trichy, Tamil Nadu", "bedroom-decoration.jpg", false],
  ["Receptions", "receptions", "Live Portrait Pencil Art Stall", "Indian portrait artist sketching live keepsake portraits for reception guests.", "Chennai, Tamil Nadu", "pencil-art.jpg", false],
  ["Receptions", "receptions", "Disciplined Venue Bouncers & Support", "Smartly attired event security and hospitality coordination at a reception.", "Madurai, Tamil Nadu", "bouncers-security.jpg", false],
  ["Receptions", "receptions", "Organized Mandapam Parking Assistance", "Dedicated parking crew guiding guest vehicles smoothly outside the hall.", "Trichy, Tamil Nadu", "parking-assistance.jpg", false],
  ["Receptions", "receptions", "Coordinated Event Supporting Crew", "Helpful supporting boys and girls organizing seating and gift distribution.", "Thanjavur, Tamil Nadu", "supporting-staff.jpg", false],
  ["Entertainment", "entertainment", "Energetic Bilingual Event MC Hosting", "Charismatic Indian anchor engaging wedding reception guests with games.", "Trichy, Tamil Nadu", "mc-anchor.jpg", false],
  ["Entertainment", "entertainment", "Vibrant Reception DJ & Lighting", "DJ spinning upbeat Tamil celebration tracks for family and youth.", "Coimbatore, Tamil Nadu", "dj-services.jpg", false],
  ["Entertainment", "entertainment", "South Indian Classical & Folk Dance", "Graceful cultural dance troupe performing in traditional silk costumes.", "Madurai, Tamil Nadu", "dance-performances.jpg", false],
  ["Game Stalls", "game-stalls", "Carnival Balloon Gun Shoot Stall", "Exciting target shooting stall entertaining kids and families.", "Trichy, Tamil Nadu", "game-stalls-gun.jpg", false],
  ["Game Stalls", "game-stalls", "Colourful Carnival Ring Toss Stall", "All-age ring toss stall with bright pegs and fun prizes.", "Salem, Tamil Nadu", "game-stalls-ring-toss.jpg", false],
  ["Snack Stalls", "snack-stalls", "Fresh Hot Popcorn Live Stall", "Warm butter popcorn served fresh in hygienic cups for guests.", "Trichy, Tamil Nadu", "snack-stalls-popcorn.jpg", false],
  ["Snack Stalls", "snack-stalls", "Fluffy Pastel Cotton Candy Stall", "Freshly spun panjumittai cotton candy delighting kids and families.", "Erode, Tamil Nadu", "snack-stalls-cotton-candy.jpg", false],
];

export const FALLBACK_GALLERY_IMAGES = RAW_GALLERY.map(
  ([category_name, category_slug, title, description, location_tag, file, is_featured], index) => ({
    id: index + 1,
    title,
    description,
    category_name,
    category_slug,
    location_tag,
    is_featured,
    image_url: getBundledImage(file),
    alt_text: `${title} — ${category_name} by S Malar's Events Supporters`,
  })
);
