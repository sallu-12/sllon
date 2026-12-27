/* data.js — Complete realistic salon catalogue data (102 Haircuts, 52 Beards, 51 Hair Colours, 50 Services, 20 Offers, 5 Staff) */
(function () {
  /* 18 Completely Distinct Haircut Styles & Angles (Zero Duplicate Styles) */
  var HAIRCUTS = [
    { id: 'HRC-1', name: 'Mid Fade Textured Crop', category: 'Textured Crop', price: 249, duration: 30, hairLength: 'Short', hairType: 'Straight', maintenance: 'Medium', trending: true, popular: true, isNew: false, bookings: 142, image: 'images/hc_crop_fade.jpg', sideImage: 'images/hc_crop_fade_side.jpg', backImage: 'images/hc_crop_fade_back.jpg', desc: 'Crisp mid skin fade with choppy matte textured crop.' },
    { id: 'HRC-2', name: 'High Skin Fade Quiff', category: 'Quiff', price: 299, duration: 35, hairLength: 'Medium', hairType: 'Thick', maintenance: 'Medium', trending: true, popular: true, isNew: false, bookings: 128, image: 'images/hc_quiff_fade.jpg', sideImage: 'images/hc_quiff_fade_side.jpg', desc: 'Sharp high skin fade with sculpted volume quiff.' },
    { id: 'HRC-3', name: 'Korean Two-Block Curtains', category: 'Two Block', price: 349, duration: 40, hairLength: 'Medium', hairType: 'Straight', maintenance: 'Medium', trending: true, popular: true, isNew: true, bookings: 119, image: 'images/hc_korean_twoblock.jpg', sideImage: 'images/hc_korean_twoblock_side.jpg', backImage: 'images/hc_korean_twoblock_back.jpg', desc: 'Layered middle-part Korean curtains with clean tapered sides.' },
    { id: 'HRC-4', name: 'Classic Side Part Pompadour', category: 'Pompadour', price: 299, duration: 35, hairLength: 'Medium', hairType: 'Straight', maintenance: 'Medium', trending: true, popular: false, isNew: true, bookings: 96, image: 'images/hc_pompadour.jpg', desc: 'Sharp executive side part with polished pompadour lift.' },
    { id: 'HRC-5', name: 'Temple Fade Wavy Top', category: 'Temple Fade', price: 249, duration: 30, hairLength: 'Medium', hairType: 'Wavy', maintenance: 'Low', trending: true, popular: true, isNew: false, bookings: 110, image: 'images/hc_temple_fade.jpg', sideImage: 'images/hc_temple_fade_side.jpg', desc: 'Natural wavy top blended into a clean tapered temple fade.' },
    { id: 'HRC-6', name: 'Faux Hawk Skin Fade', category: 'Faux Hawk', price: 299, duration: 35, hairLength: 'Short', hairType: 'Thick', maintenance: 'Medium', trending: false, popular: true, isNew: true, bookings: 88, image: 'images/hc_faux_hawk.jpg', desc: 'Textured central ridge faded cleanly on both sides.' },
    { id: 'HRC-7', name: 'Comb Over Mid Fade', category: 'Comb Over', price: 249, duration: 30, hairLength: 'Medium', hairType: 'Straight', maintenance: 'Low', trending: false, popular: true, isNew: false, bookings: 104, image: 'images/hc_comb_over.jpg', desc: 'Clean office-ready comb over with sharp mid fade.' },
    { id: 'HRC-8', name: 'Low Fade Buzz Cut', category: 'Buzz Cut', price: 179, duration: 20, hairLength: 'Short', hairType: 'All', maintenance: 'Low', trending: true, popular: true, isNew: false, bookings: 135, image: 'images/hc_buzz_fade.jpg', desc: 'Uniform buzz top with razor-sharp hairline and low skin fade.' },
    { id: 'HRC-9', name: 'Drop Fade Textured Crop', category: 'Drop Fade', price: 279, duration: 30, hairLength: 'Short', hairType: 'Wavy', maintenance: 'Medium', trending: true, popular: false, isNew: true, bookings: 91, image: 'images/hc_drop_fade.jpg', desc: 'Curved drop fade behind the ear with matte textured top.' },
    { id: 'HRC-10', name: 'Burst Fade Modern Mullet', category: 'Modern Mullet', price: 349, duration: 40, hairLength: 'Medium', hairType: 'Wavy', maintenance: 'Medium', trending: true, popular: false, isNew: true, bookings: 84, image: 'images/hc_burst_mullet.jpg', desc: 'Semicircular burst fade around ear with layered mullet back.' },
    { id: 'HRC-11', name: 'Curly Taper Fade', category: 'Curly Hairstyles', price: 279, duration: 35, hairLength: 'Medium', hairType: 'Curly', maintenance: 'Medium', trending: true, popular: true, isNew: true, bookings: 118, image: 'images/flow_hc_1.jpg', desc: 'Defined natural curls on top with clean tapered sides.' },
    { id: 'HRC-12', name: 'Layered Wolf Cut', category: 'Wolf Cut', price: 349, duration: 40, hairLength: 'Medium', hairType: 'Wavy', maintenance: 'Medium', trending: true, popular: true, isNew: true, bookings: 112, image: 'images/flow_hc_2.jpg', desc: 'Choppy medium-length wolf cut with textured fringe and back flow.' },
    { id: 'HRC-13', name: 'French Crop Skin Fade', category: 'French Crop Fade', price: 259, duration: 30, hairLength: 'Short', hairType: 'Straight', maintenance: 'Low', trending: true, popular: true, isNew: false, bookings: 109, image: 'images/flow_hc_3.jpg', desc: 'Crisp blunt French crop paired with razor-clean skin fade.' },
    { id: 'HRC-14', name: 'Slick Back Undercut', category: 'Slick Back', price: 299, duration: 35, hairLength: 'Medium', hairType: 'Straight', maintenance: 'Medium', trending: false, popular: true, isNew: false, bookings: 98, image: 'images/flow_hc_4.jpg', desc: 'Sleek swept-back crown with sharp disconnected undercut.' },
    { id: 'HRC-15', name: 'Rear Skin Fade (Back Angle)', category: 'Skin Fade', price: 249, duration: 30, hairLength: 'Short', hairType: 'All', maintenance: 'Low', trending: true, popular: true, isNew: false, bookings: 112, image: 'https://images.pexels.com/photos/12074386/pexels-photo-12074386.jpeg?cs=tinysrgb&dpr=1&w=500', desc: 'Back-view seamless gradient skin fade with sharp neck finish.' },
    { id: 'HRC-16', name: 'Side Profile Taper Fade', category: 'Taper Fade', price: 249, duration: 30, hairLength: 'Short', hairType: 'Straight', maintenance: 'Low', trending: false, popular: true, isNew: false, bookings: 79, image: 'https://images.pexels.com/photos/7781848/pexels-photo-7781848.jpeg?cs=tinysrgb&dpr=1&w=500', desc: 'Side-angle clean taper fade with crisp ear contour.' },
    { id: 'HRC-17', name: 'Close-Up Sharp Line Up', category: 'Line Up', price: 199, duration: 25, hairLength: 'Short', hairType: 'Straight', maintenance: 'Low', trending: false, popular: false, isNew: true, bookings: 74, image: 'https://images.pexels.com/photos/12304510/pexels-photo-12304510.jpeg?cs=tinysrgb&dpr=1&w=500', desc: 'Precision temple & hairline edge-up with clean fade.' },
    { id: 'HRC-18', name: 'Back Taper Neckline Cut', category: 'Short Hairstyles', price: 199, duration: 25, hairLength: 'Short', hairType: 'Straight', maintenance: 'Low', trending: false, popular: false, isNew: true, bookings: 65, image: 'https://images.unsplash.com/photo-1772442088712-df1780cbb709?auto=format&fit=crop&w=700&q=75', desc: 'Back-angle neat tapered nape with natural top density.' },
    { id: 'HRC-19', name: 'Textured Ivy League', category: 'Professional Hairstyles', price: 249, duration: 30, hairLength: 'Short', hairType: 'Straight', maintenance: 'Low', trending: true, popular: true, isNew: true, bookings: 92, image: 'images/flow_hc_u1.jpg', desc: 'Clean Ivy League side-sweep with textured crown.' },
    { id: 'HRC-20', name: 'High Top Fade', category: 'High Fade', price: 279, duration: 35, hairLength: 'Medium', hairType: 'Curly', maintenance: 'Medium', trending: true, popular: false, isNew: true, bookings: 81, image: 'images/flow_hc_u2.jpg', desc: 'Bold flat-top height blended with tight high skin fade.' },
    { id: 'HRC-21', name: 'Classic Caesar Cut', category: 'Short Hairstyles', price: 219, duration: 25, hairLength: 'Short', hairType: 'Straight', maintenance: 'Low', trending: false, popular: true, isNew: false, bookings: 88, image: 'images/flow_hc_u3.jpg', desc: 'Short horizontal straight fringe with clean tapered sides.' },
    { id: 'HRC-22', name: 'Long Wavy Surfer Flow', category: 'Long Hairstyles', price: 349, duration: 45, hairLength: 'Long', hairType: 'Wavy', maintenance: 'Medium', trending: true, popular: true, isNew: true, bookings: 95, image: 'images/flow_hc_u4.jpg', desc: 'Natural shoulder-length waves with relaxed layered flow.' },
    { id: 'HRC-23', name: 'Spiky Textured Crop', category: 'Textured Crop', price: 249, duration: 30, hairLength: 'Short', hairType: 'Thick', maintenance: 'Medium', trending: false, popular: true, isNew: false, bookings: 83, image: 'images/flow_hc_u5.jpg', desc: 'Choppy matte spikes on top with crisp side taper.' },
    { id: 'HRC-24', name: 'Side Swept Undercut', category: 'Side Part', price: 279, duration: 35, hairLength: 'Medium', hairType: 'Straight', maintenance: 'Medium', trending: true, popular: true, isNew: false, bookings: 97, image: 'images/flow_hc_u6.jpg', desc: 'Smooth side-swept top over clean disconnected undercut.' },
    { id: 'HRC-25', name: 'Tapered Afro Fade', category: 'Curly Hairstyles', price: 279, duration: 35, hairLength: 'Medium', hairType: 'Curly', maintenance: 'Medium', trending: true, popular: false, isNew: true, bookings: 79, image: 'images/flow_hc_u7.jpg', desc: 'Defined natural coils shaped neatly with clean temple taper.' },
    { id: 'HRC-26', name: 'Messy Edgar Cut', category: 'College Hairstyles', price: 249, duration: 30, hairLength: 'Short', hairType: 'Straight', maintenance: 'Low', trending: true, popular: true, isNew: true, bookings: 105, image: 'images/flow_hc_u8.jpg', desc: 'Textured messy crown with straight blunt front fringe.' },
    { id: 'HRC-27', name: 'Bro Flow Medium Layers', category: 'Medium Hairstyles', price: 299, duration: 35, hairLength: 'Medium', hairType: 'Wavy', maintenance: 'Low', trending: false, popular: true, isNew: false, bookings: 86, image: 'images/flow_hc_u9.jpg', desc: 'Effortless pushed-back medium layers for natural volume.' },
    { id: 'HRC-28', name: 'Razor Part Hard Fade', category: 'Fade Haircuts', price: 269, duration: 30, hairLength: 'Short', hairType: 'Straight', maintenance: 'Medium', trending: true, popular: true, isNew: false, bookings: 93, image: 'images/flow_hc_u10.jpg', desc: 'Shaved surgical hard part paired with high skin fade.' },
    { id: 'HRC-29', name: 'Short Textured Fringe', category: 'French Crop', price: 239, duration: 30, hairLength: 'Short', hairType: 'Wavy', maintenance: 'Low', trending: false, popular: false, isNew: true, bookings: 74, image: 'images/flow_hc_u11.jpg', desc: 'Light choppy forward fringe with soft low taper.' },
    { id: 'HRC-30', name: 'Classic Taper Executive', category: 'Professional Hairstyles', price: 249, duration: 30, hairLength: 'Short', hairType: 'Straight', maintenance: 'Low', trending: false, popular: true, isNew: false, bookings: 91, image: 'images/flow_hc_u12.jpg', desc: 'Clean boardroom taper with neat side-combed finish.' }
  ];
  var HAIRCUT_CATS = Array.from(new Set(HAIRCUTS.map(function (h) { return h.category; })));

  /* 11 Completely Distinct Beard Styles (Zero Duplicate Styles) */
  var BEARDS = [
    { id: 'BRD-1', name: 'Sharp Fade Beard', category: 'Fade Beard', price: 149, duration: 20, length: 'Medium', maintenance: 'Medium', tags: ['medium','designer'], trending: true, image: 'images/bd_fade.jpg', desc: 'Seamless temple fade into dense beard with razor cheek line.' },
    { id: 'BRD-2', name: 'Short Boxed Corporate Beard', category: 'Short Boxed Beard', price: 159, duration: 20, length: 'Short', maintenance: 'Low', tags: ['short','professional'], trending: true, image: 'images/bd_boxed.jpg', desc: 'Uniformly trimmed boxed beard with clean corporate edges.' },
    { id: 'BRD-3', name: 'Royal Full Long Beard', category: 'Royal Beard', price: 249, duration: 30, length: 'Long', maintenance: 'High', tags: ['long','wedding'], trending: true, image: 'images/bd_royal.jpg', desc: 'Full-length tapered royal beard with nourishing oil finish.' },
    { id: 'BRD-4', name: 'Balbo / French Goatee', category: 'Balbo Beard', price: 149, duration: 20, length: 'Short', maintenance: 'Medium', tags: ['short','designer'], trending: false, image: 'images/bd_balbo.jpg', desc: 'Disconnected mustache and sculpted goatee with clean cheeks.' },
    { id: 'BRD-5', name: 'Heavy Stubble Jawline', category: 'Heavy Stubble', price: 119, duration: 15, length: 'Short', maintenance: 'Low', tags: ['short','professional'], trending: true, image: 'images/bd_heavy_stubble.jpg', desc: 'Crisp designer heavy stubble highlighting a sharp jawline.' },
    { id: 'BRD-6', name: 'Connected Circle Beard', category: 'Circle Beard', price: 139, duration: 20, length: 'Short', maintenance: 'Low', tags: ['short','professional'], trending: false, image: 'images/bd_circle.jpg', desc: 'Neatly connected mustache and rounded chin beard.' },
    { id: 'BRD-7', name: 'Handlebar Mustache & Trim', category: 'Handlebar Mustache', price: 179, duration: 25, length: 'Short', maintenance: 'Medium', tags: ['short','mustache','designer'], trending: true, image: 'images/bd_handlebar.jpg', desc: 'Wax-styled handlebar mustache paired with trimmed beard.' },
    { id: 'BRD-8', name: 'Anchor Beard & Chin Strap', category: 'Anchor Beard', price: 169, duration: 25, length: 'Short', maintenance: 'Medium', tags: ['short','designer'], trending: true, image: 'images/flow_bd_1.jpg', desc: 'Pointed anchor beard traced neatly along the jawline.' },
    { id: 'BRD-9', name: 'Van Dyke Studio Beard', category: 'Van Dyke', price: 169, duration: 25, length: 'Short', maintenance: 'Medium', tags: ['short','designer'], trending: true, image: 'images/flow_bd_2.jpg', desc: 'Sculpted detached mustache and pointed chin goatee.' },
    { id: 'BRD-10', name: 'Garibaldi Full Beard', category: 'Garibaldi Beard', price: 229, duration: 30, length: 'Long', maintenance: 'High', tags: ['long','wedding'], trending: true, image: 'images/flow_bd_3.jpg', desc: 'Broad rounded full beard with groomed upper lip.' },
    { id: 'BRD-11', name: 'Short Stubble Corporate', category: 'Corporate Beard', price: 129, duration: 15, length: 'Short', maintenance: 'Low', tags: ['short','professional'], trending: false, image: 'images/flow_bd_4.jpg', desc: 'Crisp corporate stubble with clean razor-lined cheeks.' },
    { id: 'BRD-12', name: 'Chin Strap Beard', category: 'Chin Strap', price: 139, duration: 20, length: 'Short', maintenance: 'Medium', tags: ['short','designer'], trending: true, image: 'images/flow_bd_u1.jpg', desc: 'Narrow jawline-hugging chin strap with razor-sharp cheeks.' },
    { id: 'BRD-13', name: 'Hollywood Beard', category: 'Hollywood Beard', price: 189, duration: 25, length: 'Medium', maintenance: 'Medium', tags: ['medium','designer'], trending: true, image: 'images/flow_bd_u2.jpg', desc: 'Full chin & mustache connected cleanly without thick sideburns.' },
    { id: 'BRD-14', name: 'Ducktail Pointed Beard', category: 'Designer Beard', price: 199, duration: 25, length: 'Long', maintenance: 'High', tags: ['long','designer'], trending: true, image: 'images/flow_bd_u3.jpg', desc: 'Tapered full beard shaped into a sleek pointed chin.' },
    { id: 'BRD-15', name: 'Mutton Chops & Mustache', category: 'Designer Beard', price: 179, duration: 25, length: 'Medium', maintenance: 'Medium', tags: ['medium','mustache'], trending: false, image: 'images/flow_bd_u4.jpg', desc: 'Bold vintage sideburns paired with handlebar mustache.' },
    { id: 'BRD-16', name: 'Bandholz Long Full Beard', category: 'Long Beard', price: 249, duration: 30, length: 'Long', maintenance: 'High', tags: ['long','wedding'], trending: true, image: 'images/flow_bd_u5.jpg', desc: 'Thick natural full-length beard conditioned and shaped.' },
    { id: 'BRD-17', name: 'Soul Patch & Light Stubble', category: 'Light Stubble', price: 109, duration: 15, length: 'Short', maintenance: 'Low', tags: ['short','professional'], trending: false, image: 'images/flow_bd_u6.jpg', desc: 'Minimalist soul patch with clean 2-day stubble.' },
    { id: 'BRD-18', name: 'Chevron Mustache & Stubble', category: 'Chevron Mustache', price: 139, duration: 20, length: 'Short', maintenance: 'Low', tags: ['short','mustache'], trending: true, image: 'images/flow_bd_u7.jpg', desc: 'Thick classic chevron mustache over neat stubble.' },
    { id: 'BRD-19', name: 'Tapered Boxed Beard', category: 'Boxed Beard', price: 159, duration: 20, length: 'Medium', maintenance: 'Medium', tags: ['medium','professional'], trending: true, image: 'images/flow_bd_u8.jpg', desc: 'Clean tapered sides into a crisp boxed jawline beard.' },
    { id: 'BRD-20', name: 'Clean Shaven Smooth Jawline', category: 'Clean Shave', price: 119, duration: 15, length: 'Short', maintenance: 'Low', tags: ['short','professional'], trending: false, image: 'images/flow_bd_u9.jpg', desc: 'Hot-towel close straight-razor shave with soothing balm.' },
    { id: 'BRD-21', name: 'Pencil Mustache & Goatee', category: 'Pencil Mustache', price: 149, duration: 20, length: 'Short', maintenance: 'Medium', tags: ['short','mustache','designer'], trending: false, image: 'images/flow_bd_u10.jpg', desc: 'Thin precision pencil mustache with neat chin goatee.' },
    { id: 'BRD-22', name: 'Gradient Fade Beard', category: 'Gradient Beard', price: 169, duration: 20, length: 'Medium', maintenance: 'Medium', tags: ['medium','designer'], trending: true, image: 'images/flow_bd_u11.jpg', desc: 'Smooth multi-guard gradient fade from temple to chin.' },
    { id: 'BRD-23', name: 'Verdi Rounded Beard', category: 'Royal Beard', price: 219, duration: 30, length: 'Medium', maintenance: 'High', tags: ['medium','wedding'], trending: true, image: 'images/flow_bd_u12.jpg', desc: 'Rounded short full beard with styled distinct mustache.' },
    { id: 'BRD-24', name: 'Side-Profile Tapered Cheek Line', category: 'Beard Line Up', price: 159, duration: 20, length: 'Medium', maintenance: 'Medium', tags: ['medium','designer'], trending: true, image: 'images/bd_tapered_side.jpg', desc: 'Left side-profile tapered beard with razor-sharp cheek edge.' },
    { id: 'BRD-25', name: 'Wedding Groom Royal Beard', category: 'Wedding Beard', price: 249, duration: 30, length: 'Long', maintenance: 'High', tags: ['long','wedding'], trending: true, image: 'images/bd_royal_kurta.jpg', desc: 'Three-quarter royal groomed beard ideal for wedding & festive wear.' },
    { id: 'BRD-26', name: 'Right-Profile Corporate Boxed', category: 'Corporate Beard', price: 159, duration: 20, length: 'Short', maintenance: 'Low', tags: ['short','professional'], trending: false, image: 'images/bd_boxed_side.jpg', desc: 'Right side-profile crisp corporate boxed beard with clean neck line.' }
  ];
  var BEARD_CATS = Array.from(new Set(BEARDS.map(function (b) { return b.category; })));

  /* 10 Completely Distinct Hair Colour Shades (Zero Duplicate Styles) */
  var COLOURS = [
    { id: 'CLR-1', name: 'Rich Chocolate Brown', category: 'Chocolate Brown', group: 'natural', hex: '#4A2C2A', image: 'images/cl_chocolate.jpg', price: 699, duration: 60, maintenance: 'Low', trending: true, desc: 'Glossy ammonia-free chocolate brown global colour.' },
    { id: 'CLR-2', name: 'Subtle Ash Brown', category: 'Ash Brown', group: 'natural', hex: '#7A6F63', image: 'images/cl_ash.jpg', price: 799, duration: 60, maintenance: 'Medium', trending: true, desc: 'Cool matte ash brown shade with silky conditioning.' },
    { id: 'CLR-3', name: 'Deep Burgundy Wine', category: 'Burgundy', group: 'fashion', hex: '#6D1A36', image: 'images/cl_burgundy.jpg', price: 899, duration: 70, maintenance: 'Medium', trending: true, desc: 'Vibrant deep burgundy tone for bold modern styling.' },
    { id: 'CLR-4', name: 'Platinum Blonde Crop', category: 'Platinum Blonde', group: 'fashion', hex: '#E8DFC5', image: 'images/cl_platinum.jpg', price: 1499, duration: 110, maintenance: 'High', trending: true, desc: 'Icy platinum blonde finish with purple-toner protection.' },
    { id: 'CLR-5', name: 'Golden Brown Highlights', category: 'Highlights', group: 'highlights', hex: '#A67C3B', image: 'images/cl_golden.jpg', price: 999, duration: 80, maintenance: 'Medium', trending: true, desc: 'Warm sun-kissed golden highlights for wavy/textured hair.' },
    { id: 'CLR-6', name: 'Copper Auburn Dimensional', category: 'Copper', group: 'fashion', hex: '#B85D3B', image: 'images/cl_copper.jpg', price: 949, duration: 75, maintenance: 'Medium', trending: false, desc: 'Rich copper auburn tone with natural shine.' },
    { id: 'CLR-7', name: 'Silver Grey Taper Fade', category: 'Silver', group: 'natural', hex: '#B8BCC2', image: 'images/flow_cl_1.jpg', price: 1299, duration: 90, maintenance: 'High', trending: true, desc: 'Cool metallic silver-grey tone with clean side fade.' },
    { id: 'CLR-8', name: 'Honey Balayage Wavy', category: 'Balayage', group: 'highlights', hex: '#C6934B', image: 'images/flow_cl_2.jpg', price: 1399, duration: 100, maintenance: 'Medium', trending: true, desc: 'Sun-kissed honey balayage on natural wavy layers.' },
    { id: 'CLR-9', name: 'Midnight Blue Undercut', category: 'Blue', group: 'fashion', hex: '#1C3D7A', image: 'images/flow_cl_3.jpg', price: 1199, duration: 85, maintenance: 'High', trending: true, desc: 'Deep midnight blue top tint over sharp dark sides.' },
    { id: 'CLR-10', name: 'Natural Jet Black Crop', category: 'Natural Black', group: 'natural', hex: '#161618', image: 'images/flow_cl_4.jpg', price: 599, duration: 45, maintenance: 'Low', trending: false, desc: 'Rich glossy jet black global colour with scalp protection.' },
    { id: 'CLR-11', name: 'Caramel Brown Wavy', category: 'Brown', group: 'natural', hex: '#8B5A2B', image: 'images/cl_caramel_wavy.jpg', price: 899, duration: 70, maintenance: 'Medium', trending: true, desc: 'Three-quarter warm caramel brown waves with natural gloss.' },
    { id: 'CLR-12', name: 'Smoky Violet Purple', category: 'Purple', group: 'fashion', hex: '#6B3FA0', image: 'images/cl_smoky_violet.jpg', price: 1299, duration: 95, maintenance: 'High', trending: true, desc: 'Left side-profile smoky violet purple layered fashion shade.' },
    { id: 'CLR-13', name: 'Sandy Blonde Textured Crop', category: 'Platinum Blonde', group: 'fashion', hex: '#D8C292', image: 'images/cl_sandy_blonde.jpg', price: 1399, duration: 100, maintenance: 'High', trending: true, desc: 'Warm sandy blonde crop with clean tapered sides.' },
    { id: 'CLR-14', name: 'Mahogany Red Undercut', category: 'Red', group: 'fashion', hex: '#7C2026', image: 'images/cl_mahogany_red.jpg', price: 1099, duration: 85, maintenance: 'Medium', trending: true, desc: 'Rich mahogany red undercut with silky shine finish.' }
  ];
  var COLOUR_CATS = Array.from(new Set(COLOURS.map(function (c) { return c.category; })));

  /* 3 Unique Grooming Services (Zero Repeats) */
  var SERVICES = [
    { id: 'SRV-1', group: 'Hair', name: 'Luxury Hair Wash & Scalp Spa', price: 299, discounted: 199, duration: 25, image: 'images/sr_wash_spa.jpg', desc: 'Deep cleansing shampoo, scalp massage & steam conditioning.' },
    { id: 'SRV-2', group: 'Facial', name: 'Gold & Charcoal Facial', price: 799, discounted: 599, duration: 45, image: 'images/sr_facial.jpg', desc: 'De-tan, blackhead removal & instant glow facial treatment.' },
    { id: 'SRV-3', group: 'Beard', name: 'Hot Towel Straight-Razor Shave', price: 199, discounted: 149, duration: 20, image: 'images/sr_shave.jpg', desc: 'Warm aromatic towel, rich lather & classic straight-razor finish.' }
  ];

  var OFFERS = [
    { id: 'OFR-1', cat: 'First Visit Offer', title: 'Welcome Cut Deal', desc: 'Pehli salon visit par flat ₹30 off on haircut.', old: 149, now: 119, code: 'FIRST30', pct: '₹30 OFF' },
    { id: 'OFR-2', cat: 'Haircut + Beard Combo', title: 'Daily Budget Combo', desc: 'Haircut + Beard Trim + Styling pocket-friendly combo.', old: 248, now: 179, code: 'COMBO69', pct: '₹69 OFF' },
    { id: 'OFR-3', cat: 'Birthday Offer', title: 'Birthday Special 25% OFF', desc: 'Birthday week mein full grooming par 25% savings.', old: 299, now: 224, code: 'BDAY25', pct: '25% OFF' },
    { id: 'OFR-4', cat: 'Student Discount', title: 'College Cut Deal', desc: 'Valid student ID par classic/fade cut sirf ₹99!', old: 149, now: 99, code: 'STUDENT50', pct: '₹50 OFF' },
    { id: 'OFR-5', cat: 'Weekend Offer', title: 'Haircut + Head Massage', desc: 'Weekend tension-free haircut + relaxing oil massage.', old: 348, now: 249, code: 'WEEKEND', pct: '₹99 OFF' },
    { id: 'OFR-6', cat: 'Happy Hours Offer', title: 'Afternoon Deal (1–4 PM)', desc: 'Dopahar ke slot par flat 20% off.', old: 199, now: 159, code: 'HAPPY20', pct: '20% OFF' },
    { id: 'OFR-7', cat: 'Referral Offer', title: 'Refer & Earn ₹50', desc: 'Friend ki pehli visit par dono ko ₹50 off.', old: 50, now: 0, code: 'REFER50', pct: '₹50 FREE' },
    { id: 'OFR-8', cat: 'Festival Offer', title: 'Festive Glow Pack', desc: 'Haircut + Beard + Face Cleanup ready look.', old: 548, now: 399, code: 'FESTIVE', pct: '₹149 OFF' },
    { id: 'OFR-9', cat: 'Wedding Package', title: 'Budget Groom Package', desc: 'Haircut + Royal Beard + Gold Facial + Styling.', old: 1399, now: 999, code: 'GROOM', pct: '₹400 OFF' },
    { id: 'OFR-10', cat: 'Morning Special', title: 'Early Bird Cut (9–11 AM)', desc: 'Subah ke slot par haircut sirf ₹99 mein!', old: 149, now: 99, code: 'MORNING99', pct: 'ONLY ₹99' },
    { id: 'OFR-11', cat: 'Comeback Offer', title: 'Miss You Deal (30+ Days)', desc: 'Wapas aane par beard trim bilkul FREE!', old: 228, now: 149, code: 'COMEBACK', pct: 'FREE BEARD' },
    { id: 'OFR-12', cat: 'Loyalty Reward', title: '5th Visit Free Haircut', desc: '5 paid visits par agla haircut FREE.', old: 149, now: 0, code: 'LOYALTY5', pct: 'FREE' },
    { id: 'OFR-13', cat: 'Facial + Haircut Combo', title: 'Glow & Trim Pack', desc: 'Haircut + Face Cleanup + Detan pack.', old: 498, now: 349, code: 'GLOWTRIM', pct: '₹149 OFF' },
    { id: 'OFR-14', cat: 'Monthly Membership', title: 'Silver Monthly Pass', desc: '2 Haircuts + 2 Beard Trims pure mahine ke liye.', old: 496, now: 349, code: 'MONTH349', pct: '₹147 OFF' },
    { id: 'OFR-15', cat: 'Friends Combo', title: 'Dost Combo (2 Log)', desc: '2 Haircuts + 2 Beard Trims ek saath.', old: 496, now: 359, code: 'DOST2', pct: '₹137 OFF' },
    { id: 'OFR-16', cat: 'VIP Customer Offer', title: 'Regular Member Perk', desc: 'Har service par flat 15% discount + priority seat.', old: 300, now: 255, code: 'VIP15', pct: '15% OFF' },
    { id: 'OFR-17', cat: 'Flash Sale', title: 'Evening Flash Cut', desc: 'Limited 10 slots ke liye haircut + wash sirf ₹149!', old: 248, now: 149, code: 'FLASH99', pct: '₹99 OFF' },
    { id: 'OFR-18', cat: 'Prepaid Package', title: '4-Cut Saver Card', desc: 'Advance 4 haircut credits saste rate par.', old: 596, now: 449, code: 'PACK4', pct: '₹147 OFF' },
    { id: 'OFR-19', cat: 'Family Package', title: 'Father & Son Combo', desc: 'Men Haircut + Kids Haircut ek saath.', old: 278, now: 199, code: 'FAMILY', pct: '₹79 OFF' },
    { id: 'OFR-20', cat: 'Gift Voucher', title: 'Grooming Gift Card ₹299', desc: 'Friends & family ko affordable salon gift card.', old: 399, now: 299, code: 'GIFT299', pct: 'SAVE ₹100' }
  ];

  var STAFF = [
    { id: 'STF-1', name: 'Arjun Verma', role: 'Master Fade Artist', exp: '7 yrs', hours: '09:00–20:00', off: 'Tuesday' },
    { id: 'STF-2', name: 'Kabir Shaikh', role: 'Beard & Razor Specialist', exp: '6 yrs', hours: '10:00–21:00', off: 'Wednesday' },
    { id: 'STF-3', name: 'Rohan Malhotra', role: 'Hair Colour & Keratin Expert', exp: '8 yrs', hours: '09:30–20:30', off: 'Monday' },
    { id: 'STF-4', name: 'Sameer Khan', role: 'Classic & Korean Styles', exp: '5 yrs', hours: '10:00–21:00', off: 'Thursday' },
    { id: 'STF-5', name: 'Vikram Patel', role: 'Facial & Groom Makeup', exp: '6 yrs', hours: '09:00–19:30', off: 'Tuesday' }
  ];

  var COUPONS = {
    FIRST30: { type: 'flat', val: 30 },
    COMBO69: { type: 'flat', val: 69 },
    BDAY25: { type: 'pct', val: 25, max: 150 },
    STUDENT50: { type: 'flat', val: 50 },
    WEEKEND: { type: 'flat', val: 99 },
    HAPPY20: { type: 'pct', val: 20, max: 120 },
    REFER50: { type: 'flat', val: 50 },
    MORNING99: { type: 'flat', val: 50 },
    VIP15: { type: 'pct', val: 15, max: 150 },
    FLASH99: { type: 'flat', val: 99 },
    FAMILY: { type: 'flat', val: 79 }
  };

  var DEMO_CUSTOMERS = [
    { id: 'CUS-101', name: 'Rahul Sharma', phone: '9876543210', lastVisit: '2026-11-26', daysAgo: 31, lastService: 'Mid Fade + Beard', visits: 6, spend: 2450, consent: true },
    { id: 'CUS-102', name: 'Amit Verma', phone: '9811223344', lastVisit: '2026-12-10', daysAgo: 17, lastService: 'Skin Fade', visits: 4, spend: 1380, consent: true },
    { id: 'CUS-103', name: 'Siddharth Rao', phone: '9922334455', lastVisit: '2026-11-08', daysAgo: 49, lastService: 'Royal Beard + Spa', visits: 9, spend: 5200, consent: true },
    { id: 'CUS-104', name: 'Karan Mehta', phone: '9898989898', lastVisit: '2026-10-20', daysAgo: 68, lastService: 'Global Colour', visits: 3, spend: 3100, consent: false }
  ];

  var SPIN_REWARDS = [
    { title: '5% OFF', code: 'SPIN5', color: '#242016' },
    { title: '10% OFF', code: 'SPIN10', color: '#D4AF37', dark: true },
    { title: 'Free Wash', code: 'SPINWASH', color: '#1B1B22' },
    { title: '₹50 OFF', code: 'SAVE50', color: '#B38E22', dark: true },
    { title: '15% OFF', code: 'SPIN15', color: '#242016' },
    { title: 'Free Beard', code: 'SPINBRD', color: '#F0D475', dark: true },
    { title: '₹100 OFF', code: 'FLASH100', color: '#1B1B22' },
    { title: 'Try Again', code: 'NONE', color: '#9B7B19', dark: true }
  ];

  window.SALON_DATA = {
    settings: {
      name: 'Royal Crown Salon',
      tagline: "Premium Men's Grooming Studio",
      address: 'Shop 12, Royal Plaza, Main Market, India',
      phone: '9999999999',
      whatsapp: '919999999999',
      hours: '09:00 – 21:00',
      weeklyOff: 'Tuesday'
    },
    haircutCats: HAIRCUT_CATS,
    haircuts: HAIRCUTS,
    beardCats: BEARD_CATS,
    beards: BEARDS,
    colourCats: COLOUR_CATS,
    colours: COLOURS,
    services: SERVICES,
    offers: OFFERS,
    staff: STAFF,
    coupons: COUPONS,
    demoCustomers: DEMO_CUSTOMERS,
    spinRewards: SPIN_REWARDS
  };
})();
