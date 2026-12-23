"""
Management command to seed initial WebsiteInformation, ServiceCategories,
Services, GalleryCategories, and GalleryImages with Tamil Nadu temporary sample images.
Safe to re-run (idempotent via get_or_create / update_or_create).
"""
from pathlib import Path
from django.conf import settings
from django.core.files import File
from django.core.management.base import BaseCommand
from django.utils.text import slugify
from core.models import WebsiteInformation
from gallery.models import GalleryCategory, GalleryImage
from services.models import Service, ServiceCategory

SAMPLES_DIR = Path(settings.MEDIA_ROOT) / "samples"


def attach_sample_image(instance, field_name: str, filename: str, overwrite: bool = False):
    """
    Attach a deterministic sample image from media/samples/ without generating
    random filename suffixes. Repairs missing paths after container redeploys.
    """
    field = getattr(instance, field_name)
    sample_path = SAMPLES_DIR / filename
    if not sample_path.exists():
        png_path = sample_path.with_suffix(".png")
        if png_path.exists():
            sample_path = png_path
        else:
            return

    upload_to = instance._meta.get_field(field_name).upload_to
    target_rel = f"{upload_to.rstrip('/')}/{sample_path.name}"
    target_abs = Path(settings.MEDIA_ROOT) / target_rel

    current_missing = bool(field.name) and not (Path(settings.MEDIA_ROOT) / field.name).exists()
    if field.name and not overwrite and not current_missing:
        return

    target_abs.parent.mkdir(parents=True, exist_ok=True)
    if not target_abs.exists() or overwrite:
        target_abs.write_bytes(sample_path.read_bytes())

    field.name = target_rel


SERVICE_DATA = [
    {
        "category": "Wedding and Traditional Services",
        "icon": "HeartHandshake",
        "order": 1,
        "desc": "Graceful Tamil hospitality, traditional guest welcoming, bridal preparation, and ritual coordination.",
        "services": [
            {
                "name": "Welcome Girls",
                "short": "Courteous Tamil women in traditional Kanjeevaram silk sarees welcoming guests with warmth and rose water.",
                "full": "Our Welcome Girls team brings authentic Tamil Nadu hospitality to your wedding or reception entrance. Dressed in elegant traditional silk sarees with fresh jasmine flowers, they greet every guest with a warm smile, sandalwood paste, rose water (panneer), and traditional welcome trays.",
                "highlights": [
                    "Traditional Kanjeevaram silk saree attire with matching accessories",
                    "Warm guest greeting with panneer chembu, kumkum & sandalwood",
                    "Coordinated entrance welcome for Tamil weddings, engagements & receptions",
                ],
                "ideal": "Tamil Weddings, Receptions, Engagements, Housewarmings",
                "image": "welcome-girls.jpg",
                "featured": True,
            },
            {
                "name": "Hosties / Event Hostesses",
                "short": "Professional, well-spoken Indian event hostesses assisting guests, VIP seating, and event flow.",
                "full": "Our Event Hostesses ensure every guest feels guided and valued from arrival to departure. They assist with registration desks, VIP seating, return gift distribution, and coordinating smoothly with family hosts.",
                "highlights": [
                    "Polite bilingual assistance (Tamil & English)",
                    "VIP & elder family guest escorting and seating support",
                    "Neat traditional or formal event attire matching your theme",
                ],
                "ideal": "Wedding Receptions, Corporate Events, College & Cultural Functions",
                "image": "event-hostesses.jpg",
                "featured": True,
            },
            {
                "name": "Welcome Doll",
                "short": "Cheerful Mickey Mouse doll, Teddy Bear doll, and Joker doll welcome mascots greeting wedding & birthday guests.",
                "full": "Add joyful charm at your venue entrance with our Welcome Doll mascots—available in Mickey Mouse doll, Teddy Bear doll, and Joker doll costumes. Ideal for entertaining children, families, and wedding guests arriving at kalyana mandapams and birthday halls across Tamil Nadu.",
                "highlights": [
                    "Choice of Mickey Mouse doll, Teddy Bear doll, and Joker doll mascots",
                    "Interactive greeting and fun photo moments for children and families",
                    "Trained mascot performer accompanied by a support coordinator",
                ],
                "ideal": "Weddings, Birthday Parties, Baby Showers, Receptions",
                "image": "welcome-doll.jpg",
                "featured": False,
            },
            {
                "name": "Mehandhi Art",
                "short": "Skilled Indian bridal and guest mehndhi artists crafting intricate natural henna designs.",
                "full": "Celebrate pre-wedding functions and family gatherings with natural, rich-staining mehndhi designs. Our artists specialize in South Indian bridal motifs, traditional peacock and lotus patterns, and quick festive designs for guests.",
                "highlights": [
                    "Natural henna cones free from harsh chemical dyes",
                    "Intricate bridal mehndhi and fast guest-line designs",
                    "Custom motifs including temple art and wedding initials",
                ],
                "ideal": "Bridal Mehndhi, Engagement, Baby Shower, Sangeet & Cultural Events",
                "image": "mehandhi-art.jpg",
                "featured": True,
            },
            {
                "name": "Bridal Works",
                "short": "Dedicated South Indian bridal saree draping, traditional adornment, and muhurtham prep support.",
                "full": "Our Bridal Works specialists support the bride with neat Kanjeevaram silk saree pleating, traditional madisar or muhurtham draping, temple jewellery arrangement, and fresh jasmine veni styling so every ritual runs calmly on time.",
                "highlights": [
                    "Traditional Tamil silk saree box-folding & neat draping",
                    "Support with temple jewellery, oddiyanam & hair flowers",
                    "Calm on-location coordination before muhurtham & reception",
                ],
                "ideal": "Tamil Weddings, Engagements, Puberty Ceremonies, Baby Showers",
                "image": "bridal-works.jpg",
                "featured": False,
            },
            {
                "name": "Stall Works",
                "short": "Festive traditional Tamil Nadu event stall setups for return gifts, activities, and guest engagement.",
                "full": "Our Stall Works team designs and manages welcoming activity, return-gift, and traditional welcome counters inside your mandapam or celebration courtyard. Decorated with colourful silk drapes, marigold garlands, and brass lamps, every stall blends seamlessly with Tamil cultural aesthetics.",
                "highlights": [
                    "Traditional silk-draped and marigold-adorned festive stall canopies",
                    "Dedicated counters for thamboolam bags, return gifts, and guest activities",
                    "Trained support staff managing setup, presentation, and guest flow",
                ],
                "ideal": "Tamil Weddings, Receptions, Engagements, College & Cultural Fests",
                "image": "stall-works.jpg",
                "featured": True,
            },
            {
                "name": "Ceremony Works",
                "short": "Organized arrangement of Tamil ritual items, kuthu vilakku lamps, garlands, and samagri.",
                "full": "Traditional Tamil functions involve dozens of sacred items at exact moments. Our Ceremony Works team prepares and hands over ritual trays, kuthu vilakku lamps, betel leaves, turmeric, coconuts, and garlands smoothly alongside family elders and priests.",
                "highlights": [
                    "Systematic arrangement of muhurtham and engagement ritual items",
                    "Prompt handing over of garlands, thali tray & homam essentials",
                    "Respectful coordination with priests and elder family members",
                ],
                "ideal": "Muhurtham, Nichayathartham, Seemantham, Sashtiapthapoorthi",
                "image": "ceremony-works.jpg",
                "featured": False,
            },
            {
                "name": "Aarthi Plates",
                "short": "Artistically decorated traditional Tamil wedding aarthi plates with lamps, flowers, and auspicious motifs.",
                "full": "Welcome the bride, groom, and special guests with our exquisitely decorated Aarthi Plates. Each brass or decorated platter is crafted with glowing diyas, kumkum, turmeric, vibrant flowers, and traditional South Indian designs.",
                "highlights": [
                    "Custom themes matching wedding sarees and ceremony colours",
                    "Ready-to-use plates with camphor, lamps, kumkum & floral accents",
                    "Ideal for couple entry, nalangu, and housewarming welcomes",
                ],
                "ideal": "Wedding Couple Welcome, Nalangu, Engagement, Gruhapravesam",
                "image": "aarthi-plates.jpg",
                "featured": True,
            },
            {
                "name": "Plate Packing",
                "short": "Elegant seer varisai and tamboolam return-gift plate packing wrapped with ribbons and net.",
                "full": "Present your traditional seer varisai, nichayathartham trays, and return gifts gracefully with our professional Plate Packing service. We wrap fruit, coconut, sweet, and gift plates cleanly with festive tulle, satin ribbons, and floral touches.",
                "highlights": [
                    "Uniform, photo-ready seer varisai & engagement plate wrapping",
                    "Protective clear net wrapping with colour-coordinated ribbons",
                    "Customizable packing counts for intimate or grand weddings",
                ],
                "ideal": "Engagements, Seer Varisai, Baby Showers, Wedding Return Gifts",
                "image": "plate-packing.jpg",
                "featured": False,
            },
            {
                "name": "Poo Kolam",
                "short": "Vibrant traditional Tamil flower kolam crafted fresh with marigold, rose, and jasmine petals.",
                "full": "Transform your mandapam entrance or courtyard with a breathtaking fresh Poo Kolam. Our artists design traditional geometric and lotus-inspired flower carpets using fresh marigold, chrysanthemum, rose petals, and mango leaves.",
                "highlights": [
                    "Fresh flowers arranged in traditional Tamil kolam geometry",
                    "Custom sizes for mandapam entrances, homes & reception lobbies",
                    "Completed neatly before guest arrival",
                ],
                "ideal": "Weddings, Receptions, Pongal & Temple Festivals, Housewarmings",
                "image": "poo-kolam.jpg",
                "featured": True,
            },
            {
                "name": "Rangoli Kolam",
                "short": "Intricate colourful traditional pulli and sikku kolam artwork for festive entrances.",
                "full": "Celebrate Tamil artistry with rich, symmetrical Rangoli Kolam designs at your venue foyer, courtyard, or function hall. Using fine vibrant kolam powders, our artists create welcoming traditional patterns tailored to your celebration.",
                "highlights": [
                    "Authentic South Indian pulli, sikku & festive rangoli patterns",
                    "Bright colour combinations coordinated with event attire",
                    "Clean execution at venue entrances and courtyard spaces",
                ],
                "ideal": "Weddings, Cultural Events, College Functions, Family Celebrations",
                "image": "rangoli-kolam.jpg",
                "featured": False,
            },
        ],
    },
    {
        "category": "Art and Beauty",
        "icon": "Palette",
        "order": 2,
        "desc": "Interactive live art and beauty stations that delight guests of all ages.",
        "services": [
            {
                "name": "Pencil Art",
                "short": "Live Indian pencil portrait artists sketching memorable keepsakes for guests during your event.",
                "full": "Give your guests a timeless artistic souvenir with our live Pencil Art portrait station. Experienced portrait artists sketch expressive charcoal and graphite portraits within minutes, making receptions and college events unforgettable.",
                "highlights": [
                    "Quick 10–15 minute live portraits per guest or couple",
                    "High-quality sketch paper keepsakes guests take home",
                    "Engaging crowd attraction for receptions and birthday parties",
                ],
                "ideal": "Wedding Receptions, Birthday Parties, Corporate & College Events",
                "image": "pencil-art.jpg",
                "featured": False,
            },
            {
                "name": "Nail Art",
                "short": "Trendy festive nail art booth offering safe polish, glitter, and bridal-inspired designs.",
                "full": "Our Nail Art counter is a favorite among young guests, bridesmaids, and birthday attendees. Technicians offer neat manicure prep, pastel and bright polishes, shimmer accents, and sticker art using skin-safe products.",
                "highlights": [
                    "Hygienic tools and quick-dry vibrant polish collection",
                    "Custom bridal, pastel, and celebratory nail designs",
                    "Managed neatly by friendly trained nail artists",
                ],
                "ideal": "Mehndhi Functions, Sangeet, Birthday Parties, Ladies Gatherings",
                "image": "nail-art.jpg",
                "featured": False,
            },
            {
                "name": "Tattoo Stalls",
                "short": "Skin-safe temporary glitter, metallic, and airbrush tattoo stall loved by kids and youth.",
                "full": "Add playful sparkle to birthday celebrations, receptions, and college fests with our Tattoo Stall. We offer non-toxic, wash-off temporary glitter and stencil tattoos featuring stars, butterflies, floral patterns, and fun motifs.",
                "highlights": [
                    "100% skin-safe, washable temporary tattoo inks & glitters",
                    "Wide stencil variety for kids, teens, and adult guests",
                    "Fast queue handling for lively event crowds",
                ],
                "ideal": "Birthday Parties, Wedding Receptions, College & Cultural Fests",
                "image": "tattoo-stalls.jpg",
                "featured": False,
            },
        ],
    },
    {
        "category": "Decoration Support",
        "icon": "Sparkles",
        "order": 3,
        "desc": "Focused room and balloon decoration support for personal milestones and parties.",
        "services": [
            {
                "name": "Bedroom Decoration",
                "short": "Graceful, romantic floral and fabric bedroom decoration for newlywed welcome nights.",
                "full": "Create a serene and memorable welcome space for newlyweds with our Bedroom Decoration support. We arrange fresh jasmine and rose petal garlands, soft warm lighting accents, and tasteful drapery tailored to family preferences.",
                "highlights": [
                    "Fresh jasmine, rose petals & subtle floral arrangements",
                    "Warm, elegant styling suited for Tamil wedding traditions",
                    "Respectful, timely setup at home or hotel rooms",
                ],
                "ideal": "Newlywed Welcome, Anniversaries, Surprise Family Celebrations",
                "image": "bedroom-decoration.jpg",
                "featured": False,
            },
            {
                "name": "Balloon Decoration",
                "short": "Cheerful colourful balloon arches, photo corners, and ceiling styling for birthday & baby showers.",
                "full": "Brighten up birthday parties, naming ceremonies, and baby showers with vibrant Balloon Decoration support. Choose sky blue, lavender, soft pink, or custom theme palettes arranged neatly for joyful family photographs.",
                "highlights": [
                    "Custom colour themes for kids' birthdays & baby showers",
                    "Balloon garlands, welcome pillars & ceiling clusters",
                    "Clean, timely setup at homes, halls, and party lawns",
                ],
                "ideal": "Birthday Parties, Baby Showers, Naming Ceremonies, Home Celebrations",
                "image": "balloon-decoration.jpg",
                "featured": False,
            },
        ],
    },
    {
        "category": "Entertainment",
        "icon": "Music",
        "order": 4,
        "desc": "Energetic anchors, DJs, and South Indian dance troupes keeping celebrations lively.",
        "services": [
            {
                "name": "MC / Master of Ceremonies",
                "short": "Lively bilingual Tamil & English event anchors hosting games, introductions, and smooth schedules.",
                "full": "Keep your guests engaged and smiling with our charismatic MC (Master of Ceremonies). Fluent in Tamil and English, our anchors host interactive family games, couple entries, birthday cake-cuttings, and timely program announcements.",
                "highlights": [
                    "Fluent Tamil & English family-friendly hosting",
                    "Interactive couple games, guest icebreakers & prize rounds",
                    "Seamless coordination with DJ and event schedule",
                ],
                "ideal": "Wedding Receptions, Birthday Parties, Sangeet, Corporate Events",
                "image": "mc-anchor.jpg",
                "featured": False,
            },
            {
                "name": "DJ Services",
                "short": "Vibrant DJ music setup playing Tamil hits, folk beats, and celebratory mixes.",
                "full": "Turn up the energy at your reception, sangeet, or college celebration with our professional DJ Services. Our DJs curate clean, upbeat playlists spanning Tamil cinema hits, kuthu beats, melodies, and dance-floor classics.",
                "highlights": [
                    "Curated Tamil, Indian & celebratory dance playlists",
                    "Coordinated audio support for entries, sangeet & dance floor",
                    "Family-friendly volume & track selection",
                ],
                "ideal": "Wedding Receptions, Sangeet, Birthday Parties, College Fests",
                "image": "dj-services.jpg",
                "featured": False,
            },
            {
                "name": "Dance Performances",
                "short": "Graceful Bharatanatyam, Tamil folk, and celebratory fusion dance troupes.",
                "full": "Captivate your audience with expressive South Indian cultural dance performances. From classical Bharatanatyam welcome pieces to energetic Tamil folk and celebratory fusion medleys, our troupes bring colour and rhythm to your event.",
                "highlights": [
                    "Classical Bharatanatyam, folk & celebratory fusion options",
                    "Traditional costumes and synchronized choreography",
                    "Flexible performance slots for receptions and cultural nights",
                ],
                "ideal": "Wedding Receptions, Cultural Events, College Functions, Corporate Galas",
                "image": "dance-performances.jpg",
                "featured": False,
            },
        ],
    },
    {
        "category": "Event Support",
        "icon": "ShieldCheck",
        "order": 5,
        "desc": "Trained bouncers, parking coordinators, and reliable on-ground supporting crew.",
        "services": [
            {
                "name": "Bouncers",
                "short": "Courteous, disciplined event security personnel ensuring safe crowd and VIP management.",
                "full": "Maintain calm, orderly celebrations at large weddings, receptions, and college events with our trained Bouncers. Dressed neatly in formal dark suits, they oversee entry gates, VIP movement, and crowd safety respectfully.",
                "highlights": [
                    "Polite yet firm crowd control and entrance monitoring",
                    "Stage-front and VIP family protection during crowded rituals",
                    "Clean formal attire suited for family & corporate events",
                ],
                "ideal": "Grand Weddings, Receptions, College Fests, VIP Events",
                "image": "bouncers-security.jpg",
                "featured": False,
            },
            {
                "name": "Parking Assistance",
                "short": "Organized traffic and vehicle parking coordinators preventing congestion outside venues.",
                "full": "Ensure your guests arrive stress-free from the very first moment. Our Parking Assistance team wears high-visibility gear and coordinates car, two-wheeler, and bus parking smoothly outside busy kalyana mandapams and halls.",
                "highlights": [
                    "Smooth entry/exit traffic flow at mandapam gates",
                    "Clear guidance for family cars, vans, and guest vehicles",
                    "Reflective safety vests & whistle/torch coordination",
                ],
                "ideal": "Weddings, Receptions, Temple & Cultural Gatherings",
                "image": "parking-assistance.jpg",
                "featured": False,
            },
            {
                "name": "Supporting Boys and Girls",
                "short": "Dependable young event support crew helping with trays, seating, gifts, and backstage logistics.",
                "full": "Every smooth celebration relies on quick, helpful hands behind the scenes. Our Supporting Boys and Girls assist families with carrying seer trays, distributing return-gift bags, organizing chairs, and coordinating stage cues.",
                "highlights": [
                    "Well-groomed, active & courteous support staff",
                    "Return gift, thamboolam bag & ritual material handling",
                    "Flexible team sizes from 4 to 30+ members across Tamil Nadu",
                ],
                "ideal": "Weddings, Engagements, Baby Showers, Cultural & College Functions",
                "image": "supporting-staff.jpg",
                "featured": False,
            },
        ],
    },
    {
        "category": "Game Stalls",
        "icon": "Gamepad2",
        "order": 6,
        "desc": "Fun carnival-style game stalls that keep kids, youth, and families entertained.",
        "services": [
            {
                "name": "Gun Shoot Games",
                "short": "Exciting carnival balloon and target gun shoot game stall with attendant and fun prizes.",
                "full": "Bring classic mela excitement to your celebration with our Gun Shoot Game stall. Safe, family-friendly air/soft-dart target games supervised by a cheerful attendant keep kids and adults happily competing throughout the function.",
                "highlights": [
                    "Safe carnival target & balloon shooting setup",
                    "Managed continuously by our friendly stall attendant",
                    "Great crowd-pleaser for evening receptions & birthdays",
                ],
                "ideal": "Birthday Parties, Wedding Receptions, College & Family Fests",
                "image": "game-stalls-gun.jpg",
                "featured": False,
            },
            {
                "name": "Ring Toss Games",
                "short": "Cheerful colourful ring toss carnival stall where guests of all ages win exciting prizes.",
                "full": "Simple to play and endlessly fun for children, parents, and grandparents alike! Our Ring Toss Game stall features bright pegs, colourful rings, and lively stall hosting that creates smiles and friendly cheers.",
                "highlights": [
                    "Bright carnival stall setup suitable for indoor & outdoor venues",
                    "All-age inclusive fun from kids to elders",
                    "Attendant included for smooth queue & ring collection",
                ],
                "ideal": "Birthday Parties, Receptions, School & College Carnivals",
                "image": "game-stalls-ring-toss.jpg",
                "featured": False,
            },
            {
                "name": "Other Customer-Requested Game Stalls",
                "short": "Customizable carnival games such as dart throw, cup pyramid, lucky spin wheel, and more.",
                "full": "Want specific carnival games tailored to your guest age group or event theme? We arrange custom customer-requested game stalls—including spin-the-wheel, bottle knock-down, hoopla, and kids' activity corners—across Tamil Nadu.",
                "highlights": [
                    "Customizable mix of classic Indian carnival & party games",
                    "Stall setup, props & dedicated attendant provided",
                    "Easily bundled with snack stalls and tattoo counters",
                ],
                "ideal": "Birthday Parties, Corporate Family Days, Receptions, College Fests",
                "image": "game-stalls-ring-toss.jpg",
                "featured": False,
            },
        ],
    },
    {
        "category": "Snack Stalls",
        "icon": "Popcorn",
        "order": 7,
        "desc": "Live fun-food snack stalls—fresh popcorn, cotton candy, and custom treat carts.",
        "services": [
            {
                "name": "Popcorn Stalls",
                "short": "Freshly popped warm butter popcorn stall with hygienic serving cups and cheerful attendant.",
                "full": "Delight children and wedding guests with the irresistible aroma of freshly popped hot popcorn. Our Popcorn Stall comes with a clean live popping machine, hygienic serving cups, and a dedicated attendant for continuous serving.",
                "highlights": [
                    "Live freshly popped warm popcorn throughout your event",
                    "Clean, neat cart setup with dedicated serving attendant",
                    "Hygienic paper cups/cones for effortless guest enjoyment",
                ],
                "ideal": "Birthday Parties, Wedding Receptions, College & Cultural Events",
                "image": "snack-stalls-popcorn.jpg",
                "featured": True,
            },
            {
                "name": "Cotton Candy Stalls",
                "short": "Colourful live-spun fluffy cotton candy (panjumittai) stall loved by kids and families.",
                "full": "Bring nostalgic Tamil Nadu panjumittai joy to your party! Guests watch fluffy pink and sky-blue cotton candy spun fresh right before their eyes at our cheerful Cotton Candy Stall.",
                "highlights": [
                    "Freshly spun fluffy cotton candy in festive pastel colours",
                    "Always a top favorite among children at weddings & birthdays",
                    "Clean machine operation by trained stall staff",
                ],
                "ideal": "Birthday Parties, Wedding Receptions, Baby Showers, Carnivals",
                "image": "snack-stalls-cotton-candy.jpg",
                "featured": False,
            },
            {
                "name": "Other Customer-Requested Snack Stalls",
                "short": "Custom fun treat stalls like sweet corn cups, chocolate fountain, or ice gola on request.",
                "full": "Planning a themed celebration and want additional fun treat stalls alongside popcorn and cotton candy? Let us know your preferred fun-snack stalls in the enquiry form and our team will coordinate them smoothly.",
                "highlights": [
                    "Flexible fun-snack stall options tailored to your celebration",
                    "Clean stall presentation with dedicated serving attendant",
                    "Ideal complement to kids' corners and carnival game zones",
                ],
                "ideal": "Birthday Parties, Receptions, Family Get-Togethers, Fests",
                "image": "snack-stalls-popcorn.jpg",
                "featured": False,
            },
        ],
    },
]

GALLERY_DATA = [
    ("Tamil Weddings", "Grand Tamil Wedding Welcome & Lamps", "Traditional entrance hospitality with brass kuthu vilakku lamps and fresh garlands.", "Trichy, Tamil Nadu", "hero-tamil-wedding.jpg", True),
    ("Tamil Weddings", "South Indian Bridal Muhurtham Elegance", "Traditional Tamil bride adorned in rich Kanjeevaram silk saree and temple jewellery.", "Thanjavur, Tamil Nadu", "bridal-works.jpg", True),
    ("Welcome Services", "Silk Saree Welcome Girls Team", "Smiling Tamil welcome girls in traditional silk sarees greeting guests with rose water.", "Trichy, Tamil Nadu", "welcome-girls.jpg", True),
    ("Welcome Services", "Event Hostesses Assisting Reception Guests", "Courteous Indian event hostesses guiding families at a reception hall.", "Madurai, Tamil Nadu", "event-hostesses.jpg", False),
    ("Welcome Services", "Mickey Mouse Welcome Doll", "Cheerful Mickey Mouse mascot doll greeting kids and families at the entrance.", "Trichy, Tamil Nadu", "welcome-doll-mickey.jpg", False),
    ("Welcome Services", "Teddy Bear Welcome Doll", "Cute giant Teddy Bear welcome doll entertaining children and wedding guests.", "Trichy, Tamil Nadu", "welcome-doll-teddy.jpg", False),
    ("Welcome Services", "Joker Welcome Doll", "Lively, colourful Joker doll mascot bringing smiles and fun photo moments.", "Trichy, Tamil Nadu", "welcome-doll-joker.jpg", False),
    ("Mehandhi and Bridal Works", "Intricate Indian Bridal Mehndhi Art", "Detailed traditional bridal henna work adorned with bangles and marigold blooms.", "Coimbatore, Tamil Nadu", "mehandhi-art.jpg", True),
    ("Mehandhi and Bridal Works", "Traditional Nail Art Station", "Festive pastel and gold nail art counter for bridesmaids and guests.", "Trichy, Tamil Nadu", "nail-art.jpg", False),
    ("Traditional Ceremonies", "Traditional Tamil Wedding Stall Works", "Festive silk-draped return-gift and activity stalls inside a Tamil mandapam.", "Trichy, Tamil Nadu", "stall-works.jpg", True),
    ("Traditional Ceremonies", "Muhurtham Ritual Brass Platters", "Arranged brass lamps, betel leaves, turmeric, coconuts, and jasmine garlands.", "Kumbakonam, Tamil Nadu", "ceremony-works.jpg", False),
    ("Traditional Ceremonies", "Ornate Tamil Wedding Aarthi Plates", "Decorated traditional aarthi plates with glowing diyas and auspicious motifs.", "Trichy, Tamil Nadu", "aarthi-plates.jpg", True),
    ("Traditional Ceremonies", "Seer Varisai & Return-Gift Plate Packing", "Festive wrapped engagement and tamboolam plates with ribbons and tulle.", "Karur, Tamil Nadu", "plate-packing.jpg", False),
    ("Poo Kolam and Rangoli", "Fresh Marigold & Jasmine Poo Kolam", "Traditional Tamil flower kolam crafted neatly at a wedding entrance.", "Trichy, Tamil Nadu", "poo-kolam.jpg", True),
    ("Poo Kolam and Rangoli", "Colourful Traditional Rangoli Kolam", "Vibrant symmetrical rangoli artwork welcoming guests at a family celebration.", "Salem, Tamil Nadu", "rangoli-kolam.jpg", False),
    ("Birthday Parties", "Sky Blue & Silver Birthday Balloons", "Cheerful Tamil Nadu birthday party balloon arch and photo corner styling.", "Trichy, Tamil Nadu", "balloon-decoration.jpg", False),
    ("Birthday Parties", "Playful Kids Temporary Tattoo Stall", "Skin-safe glitter and stencil tattoos delighting children at a birthday event.", "Chennai, Tamil Nadu", "tattoo-stalls.jpg", False),
    ("Decoration Support", "Romantic Newlywed Bedroom Floral Styling", "Soft floral garlands and warm lighting prepared for newlywed welcome.", "Trichy, Tamil Nadu", "bedroom-decoration.jpg", False),
    ("Receptions", "Live Portrait Pencil Art Stall", "Indian portrait artist sketching live keepsake portraits for reception guests.", "Chennai, Tamil Nadu", "pencil-art.jpg", False),
    ("Receptions", "Disciplined Venue Bouncers & Support", "Smartly attired event security and hospitality coordination at a reception.", "Madurai, Tamil Nadu", "bouncers-security.jpg", False),
    ("Receptions", "Organized Mandapam Parking Assistance", "Dedicated parking crew guiding guest vehicles smoothly outside the hall.", "Trichy, Tamil Nadu", "parking-assistance.jpg", False),
    ("Receptions", "Coordinated Event Supporting Crew", "Helpful supporting boys and girls organizing seating and gift distribution.", "Thanjavur, Tamil Nadu", "supporting-staff.jpg", False),
    ("Entertainment", "Energetic Bilingual Event MC Hosting", "Charismatic Indian anchor engaging wedding reception guests with games.", "Trichy, Tamil Nadu", "mc-anchor.jpg", False),
    ("Entertainment", "Vibrant Reception DJ & Lighting", "DJ spinning upbeat Tamil celebration tracks for family and youth.", "Coimbatore, Tamil Nadu", "dj-services.jpg", False),
    ("Entertainment", "South Indian Classical & Folk Dance", "Graceful cultural dance troupe performing in traditional silk costumes.", "Madurai, Tamil Nadu", "dance-performances.jpg", False),
    ("Game Stalls", "Carnival Balloon Gun Shoot Stall", "Exciting target shooting stall entertaining kids and families.", "Trichy, Tamil Nadu", "game-stalls-gun.jpg", False),
    ("Game Stalls", "Colourful Carnival Ring Toss Stall", "All-age ring toss stall with bright pegs and fun prizes.", "Salem, Tamil Nadu", "game-stalls-ring-toss.jpg", False),
    ("Snack Stalls", "Fresh Hot Popcorn Live Stall", "Warm butter popcorn served fresh in hygienic cups for guests.", "Trichy, Tamil Nadu", "snack-stalls-popcorn.jpg", False),
    ("Snack Stalls", "Fluffy Pastel Cotton Candy Stall", "Freshly spun panjumittai cotton candy delighting kids and families.", "Erode, Tamil Nadu", "snack-stalls-cotton-candy.jpg", False),
]


class Command(BaseCommand):
    help = "Seed initial categories, services, gallery items, and company info with Tamil Nadu sample photos."

    def add_arguments(self, parser):
        parser.add_argument(
            "--refresh-samples",
            action="store_true",
            help="Replace images on existing records that are marked is_sample_image=True.",
        )

    def handle(self, *args, **options):
        refresh_samples = options.get("refresh_samples", False)

        # 1. WebsiteInformation
        site_info, _ = WebsiteInformation.objects.get_or_create(pk=1)
        attach_sample_image(
            site_info,
            "hero_image",
            "hero-tamil-wedding.jpg",
            overwrite=refresh_samples and site_info.is_sample_hero_image,
        )
        site_info.save()
        self.stdout.write(self.style.SUCCESS("Seeded WebsiteInformation."))

        # 2. Service Categories & Services
        service_count = 0
        for cat_block in SERVICE_DATA:
            cat_slug = slugify(cat_block["category"])
            cat, _ = ServiceCategory.objects.update_or_create(
                slug=cat_slug,
                defaults={
                    "name": cat_block["category"],
                    "description": cat_block["desc"],
                    "icon_name": cat_block["icon"],
                    "display_order": cat_block["order"],
                    "is_active": True,
                },
            )
            for idx, svc in enumerate(cat_block["services"], start=1):
                svc_slug = slugify(svc["name"])
                obj, created = Service.objects.get_or_create(
                    slug=svc_slug,
                    defaults={
                        "category": cat,
                        "name": svc["name"],
                        "short_description": svc["short"],
                        "full_description": svc["full"],
                        "highlights": svc["highlights"],
                        "ideal_for": svc["ideal"],
                        "is_featured": svc["featured"],
                        "is_published": True,
                        "is_sample_image": True,
                        "display_order": idx,
                    },
                )
                if not created:
                    obj.category = cat
                    obj.short_description = svc["short"]
                    obj.full_description = svc["full"]
                    obj.highlights = svc["highlights"]
                    obj.ideal_for = svc["ideal"]
                    obj.is_featured = svc["featured"]
                    obj.display_order = idx
                attach_sample_image(
                    obj,
                    "image",
                    svc["image"],
                    overwrite=refresh_samples and obj.is_sample_image,
                )
                obj.save()
                service_count += 1

        self.stdout.write(self.style.SUCCESS(f"Seeded {len(SERVICE_DATA)} categories and {service_count} services."))

        # 3. Gallery Categories & Images
        gallery_cat_names = [
            "Tamil Weddings",
            "Receptions",
            "Birthday Parties",
            "Welcome Services",
            "Mehandhi and Bridal Works",
            "Traditional Ceremonies",
            "Poo Kolam and Rangoli",
            "Game Stalls",
            "Snack Stalls",
            "Entertainment",
            "Decoration Support",
        ]
        cat_map = {}
        for idx, cname in enumerate(gallery_cat_names, start=1):
            cslug = slugify(cname)
            gcat, _ = GalleryCategory.objects.update_or_create(
                slug=cslug,
                defaults={"name": cname, "display_order": idx, "is_active": True},
            )
            cat_map[cname] = gcat

        gallery_count = 0
        for idx, (cat_name, title, desc, loc, img_file, featured) in enumerate(GALLERY_DATA, start=1):
            gcat = cat_map[cat_name]
            gimg, created = GalleryImage.objects.get_or_create(
                title=title,
                category=gcat,
                defaults={
                    "description": desc,
                    "location_tag": loc,
                    "is_featured": featured,
                    "is_published": True,
                    "is_sample_image": True,
                    "display_order": idx,
                },
            )
            if not created:
                gimg.description = desc
                gimg.location_tag = loc
                gimg.is_featured = featured
                gimg.display_order = idx
            attach_sample_image(
                gimg,
                "image",
                img_file,
                overwrite=refresh_samples and gimg.is_sample_image,
            )
            gimg.save()
            gallery_count += 1

        self.stdout.write(self.style.SUCCESS(f"Seeded {len(gallery_cat_names)} gallery categories and {gallery_count} gallery photos."))
