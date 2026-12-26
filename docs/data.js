/* data.js — Complete realistic salon catalogue data (102 Haircuts, 52 Beards, 51 Hair Colours, 50 Services, 20 Offers, 5 Staff) */
(function () {
  var HAIRCUT_CATS = [
    'Fade Haircuts', 'Low Fade', 'Mid Fade', 'High Fade', 'Skin Fade',
    'Taper Fade', 'Burst Fade', 'Drop Fade', 'Temple Fade', 'French Crop',
    'Textured Crop', 'Crew Cut', 'Buzz Cut', 'French Crop Fade', 'Pompadour',
    'Quiff', 'Slick Back', 'Side Part', 'Comb Over', 'Two Block',
    'Korean Hairstyles', 'Curtains Haircut', 'Wolf Cut', 'Mullet', 'Modern Mullet',
    'Mohawk', 'Faux Hawk', 'Curly Hairstyles', 'Wavy Hairstyles', 'Long Hairstyles',
    'Short Hairstyles', 'Medium Hairstyles', 'College Hairstyles', 'Professional Hairstyles',
    'Wedding Hairstyles', 'Kids Haircuts', 'Hair Design', 'Line Up', 'Hair Tattoo'
  ];

  var variants = ['Classic', 'Modern', 'Textured'];
  var lengths = ['Short', 'Medium', 'Long'];
  var types = ['Straight', 'Wavy', 'Curly', 'Thick', 'Thin'];
  var maints = ['Low', 'Medium', 'High'];
  var HAIRCUTS = [];
  var hcCount = 0;

  var HC_PHOTOS = [
    'images/hc_crop_fade.jpg',
    'images/hc_quiff_fade.jpg',
    'images/hc_korean_twoblock.jpg',
    'https://images.unsplash.com/photo-1630827020718-3433092696e7?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1647140655214-e4a2d914971f?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1629189784191-9afdcbcb0398?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1761931403671-d020a14928d9?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1599011176306-4a96f1516d4d?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1783908688260-0c47404926f3?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1774294067490-b7e2a5964cf5?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1788328155052-e02abe9ba983?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1772442088712-df1780cbb709?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1635273051937-a0ddef9573b6?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1599834562135-b6fc90e642ca?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1568339434343-2a640a1a9946?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1768742466927-42153b867e8b?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1761931403667-a6753db21f32?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1567894340315-735d7c361db0?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1635273051839-003bf06a8751?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1669568921948-f0346e0ee73e?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1541533848490-bc8115cd6522?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1695662917617-a1bfc0e2fbed?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1701885183616-cf00e2db1a3b?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1733995471047-62a3bb52b657?auto=format&fit=crop&w=700&q=75'
  ];

  var BD_PHOTOS = [
    'images/bd_fade.jpg',
    'images/bd_boxed.jpg',
    'images/bd_royal.jpg',
    'images/bd_balbo.jpg',
    'https://images.unsplash.com/photo-1633601851802-ad8eb2bcf1f4?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1672739160939-e481eecc4946?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1648483072474-6233d1b6c437?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1643898191666-5803c29ea6ad?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1643898803340-c27d92822088?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1641856879556-c6fed6f5a26d?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1723854695853-72b191011f34?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1641786700526-feca9695d7e4?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1672761431756-7da1362efad3?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1672761431764-61b8d9a00dbb?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1643898804248-1239ef388ee9?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1643898804167-5e21a07d6fe7?auto=format&fit=crop&w=700&q=75'
  ];

  var SR_PHOTOS = [
    'images/sr_wash_spa.jpg',
    'images/sr_facial.jpg',
    'images/sr_shave.jpg',
    'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1621645582931-d1d3e6564943?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1532710093739-9470acff878f?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1678356164573-9a534fe43958?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1519500528352-2d1460418d41?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1576168056582-0a851a87ab8e?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1633121050918-ab208f1508b7?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1533245270348-821d4d5c7514?auto=format&fit=crop&w=700&q=75'
  ];

  var CL_PHOTOS = [
    'images/cl_chocolate.jpg',
    'images/cl_ash.jpg',
    'images/cl_burgundy.jpg',
    'https://images.unsplash.com/photo-1643898804167-5e21a07d6fe7?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1599834562135-b6fc90e642ca?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1774294067490-b7e2a5964cf5?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=700&q=75',
    'https://images.unsplash.com/photo-1630827020718-3433092696e7?auto=format&fit=crop&w=700&q=75'
  ];

  HAIRCUT_CATS.forEach(function (cat, i) {
    var cnt = i < 24 ? 3 : 2;
    for (var v = 0; v < cnt; v++) {
      hcCount++;
      var name = v === 0 ? cat : variants[v] + ' ' + cat;
      var price = cat === 'Kids Haircuts' ? 149 + v * 50 : cat === 'Wedding Hairstyles' ? 499 + v * 100 : 199 + (hcCount % 7) * 50;
      var len = /Long|Wolf/.test(cat) ? 'Long' : /Buzz|Crew|Fade/.test(cat) ? 'Short' : lengths[hcCount % 3];
      var type = /Curly/.test(cat) ? 'Curly' : /Wavy/.test(cat) ? 'Wavy' : types[hcCount % 5];
      var maint = /Buzz|Crew/.test(cat) ? 'Low' : maints[hcCount % 3];
      var hcImg = HC_PHOTOS[(hcCount - 1) % HC_PHOTOS.length];
      HAIRCUTS.push({
        id: 'HRC-' + hcCount,
        name: name,
        category: cat,
        price: price,
        duration: /Long|Wedding/.test(cat) ? 45 : 30 + v * 5,
        hairLength: len,
        hairType: type,
        maintenance: maint,
        trending: hcCount % 4 === 1,
        popular: hcCount % 3 === 0,
        isNew: hcCount % 6 === 2,
        bookings: 18 + (hcCount * 7) % 140,
        image: hcImg,
        desc: name + ' — crisp modern finish jo aapke face shape aur daily grooming ke liye best hai.'
      });
    }
  });

  var BEARD_CATS = [
    'Clean Shave', 'Light Stubble', 'Heavy Stubble', 'Short Beard', 'Medium Beard',
    'Long Beard', 'Full Beard', 'Boxed Beard', 'Short Boxed Beard', 'Long Boxed Beard',
    'Fade Beard', 'Taper Beard', 'Gradient Beard', 'Balbo Beard', 'Anchor Beard',
    'Goatee', 'Circle Beard', 'Van Dyke', 'French Beard', 'Chin Strap',
    'Chin Curtain', 'Garibaldi Beard', 'Hollywood Beard', 'Corporate Beard', 'Royal Beard',
    'Designer Beard', 'Beard Line Up', 'Beard Contouring', 'Beard Colour', 'Beard Straightening',
    'Beard Spa', 'Mustache Styling', 'Handlebar Mustache', 'Chevron Mustache', 'Pencil Mustache'
  ];

  var BEARDS = [];
  var bdCount = 0;
  BEARD_CATS.forEach(function (cat, i) {
    var vars = i < 17 ? [cat, 'Sharp ' + cat] : [cat];
    vars.forEach(function (name) {
      bdCount++;
      var len = /Long|Full|Garibaldi|Royal/i.test(cat) ? 'Long'
        : /Medium|Boxed|Balbo|Hollywood|Fade|Taper|Gradient/i.test(cat) ? 'Medium' : 'Short';
      var tags = [len.toLowerCase()];
      if (/Designer|Contour|Line Up|Straight|Spa|Colour|Van Dyke|Balbo/i.test(cat)) tags.push('designer');
      if (/Corporate|Boxed|Short Beard|Light Stubble|Clean Shave/i.test(cat)) tags.push('professional');
      if (/Royal|Full|Hollywood|Designer|Spa/i.test(cat)) tags.push('wedding');
      if (/Mustache|Handlebar|Chevron|Pencil/i.test(cat)) tags.push('mustache');
      var bdImg = BD_PHOTOS[(bdCount - 1) % BD_PHOTOS.length];
      BEARDS.push({
        id: 'BRD-' + bdCount,
        name: name,
        category: cat,
        price: /Spa|Straight|Colour|Royal/i.test(cat) ? 249 : 99 + (bdCount % 6) * 30,
        duration: /Spa|Straight|Colour/i.test(cat) ? 30 : 15 + (bdCount % 3) * 5,
        length: len,
        maintenance: len === 'Long' ? 'High' : len === 'Medium' ? 'Medium' : 'Low',
        tags: tags,
        trending: bdCount % 3 === 1,
        image: bdImg,
        desc: name + ' — razor-sharp cheek & neckline symmetry with optional hot towel finish.'
      });
    });
  });

  var COLOUR_CATS = [
    'Natural Black', 'Brown', 'Dark Brown', 'Chocolate Brown', 'Ash Brown',
    'Golden Brown', 'Burgundy', 'Silver', 'Grey', 'Platinum Blonde',
    'Copper', 'Blue', 'Red', 'Purple', 'Global Hair Colour',
    'Highlights', 'Balayage', 'Ombre', 'Babylights', 'Hair Streaks', 'Beard Colour'
  ];

  function shadeHex(name) {
    var s = name.toLowerCase();
    if (s.includes('platinum')) return '#E8DFC5';
    if (s.includes('chocolate')) return '#4A2C2A';
    if (s.includes('ash brown')) return '#7A6F63';
    if (s.includes('golden')) return '#A67C3B';
    if (s.includes('dark brown')) return '#322018';
    if (s.includes('brown')) return '#5C3A28';
    if (s.includes('burgundy')) return '#6D1A36';
    if (s.includes('silver')) return '#B8BCC2';
    if (s.includes('grey')) return '#7E8289';
    if (s.includes('copper')) return '#B85D3B';
    if (s.includes('blue')) return '#1C3D7A';
    if (s.includes('red')) return '#9E1F27';
    if (s.includes('purple')) return '#5C2C7A';
    if (s.includes('black')) return '#161618';
    return 'linear-gradient(135deg,#D4AF37,#6D4C23)';
  }

  var COLOURS = [];
  var clCount = 0;
  var clPref = ['', 'Deep ', 'Soft '];
  COLOUR_CATS.forEach(function (cat, i) {
    var cnt = i < 9 ? 3 : 2;
    for (var v = 0; v < cnt; v++) {
      clCount++;
      var name = v === 0 ? cat : clPref[v] + cat;
      var group = /Black|Brown|Grey|Silver/i.test(cat) ? 'natural'
        : /Beard/i.test(cat) ? 'beard'
        : /Highlight|Balayage|Ombre|Babylight|Streak|Global/i.test(cat) ? 'highlights' : 'fashion';
      var clImg = CL_PHOTOS[(clCount - 1) % CL_PHOTOS.length];
      COLOURS.push({
        id: 'CLR-' + clCount,
        name: name,
        category: cat,
        group: group,
        hex: shadeHex(name),
        image: clImg,
        price: /Balayage|Ombre|Platinum|Global/i.test(cat) ? 1499 + v * 300 : /Beard/i.test(cat) ? 249 + v * 50 : /Highlight|Babylight|Streak/i.test(cat) ? 899 + v * 200 : 599 + v * 150,
        duration: /Balayage|Ombre|Platinum/i.test(cat) ? 120 : /Beard/i.test(cat) ? 25 : 60 + v * 15,
        maintenance: /Blonde|Silver|Blue|Purple|Red|Balayage/i.test(cat) ? 'High' : /Black|Dark Brown|Beard/i.test(cat) ? 'Low' : 'Medium',
        trending: clCount % 3 === 1,
        desc: name + ' — ammonia-free rich salon shade with shine & deep conditioning.'
      });
    }
  });

  var SERVICE_LIST = [
    ['Hair', 'Normal Haircut', 199, 149, 25], ['Hair', 'Premium Haircut', 349, 299, 35], ['Hair', 'Kids Haircut', 199, 149, 20],
    ['Hair', 'Senior Haircut', 179, 149, 25], ['Hair', 'Hair Styling', 199, 149, 15], ['Hair', 'Hair Wash', 129, 99, 15],
    ['Hair', 'Hair Spa', 599, 499, 45], ['Hair', 'Hair Straightening', 2499, 1999, 120], ['Hair', 'Hair Smoothening', 2999, 2499, 150],
    ['Hair', 'Hair Keratin', 3499, 2999, 150], ['Hair', 'Hair Treatment', 799, 649, 40], ['Hair', 'Hair Mask', 499, 399, 30],
    ['Hair', 'Head Massage', 249, 199, 25], ['Hair', 'Hair Setting', 199, 159, 15], ['Hair', 'Hair Blow Dry', 249, 199, 20],
    ['Hair', 'Hair Design / Tattoo', 299, 249, 25], ['Hair', 'Anti-Dandruff Scalp Care', 699, 549, 40],
    ['Beard', 'Normal Beard Trim', 119, 99, 15], ['Beard', 'Premium Beard Trim', 179, 149, 20], ['Beard', 'Clean Shave', 129, 99, 15],
    ['Beard', 'Beard Styling', 199, 159, 20], ['Beard', 'Beard Colour', 299, 249, 25], ['Beard', 'Beard Spa', 349, 279, 30],
    ['Beard', 'Beard Wash', 129, 99, 10], ['Beard', 'Beard Massage', 179, 139, 15], ['Beard', 'Mustache Styling', 99, 79, 10],
    ['Facial', 'Normal Facial', 599, 499, 35], ['Facial', 'Gold Facial', 999, 799, 50], ['Facial', 'Diamond Facial', 1299, 999, 55],
    ['Facial', 'Pearl Facial', 1099, 899, 50], ['Facial', 'Vitamin C Facial', 1199, 949, 50], ['Facial', 'Charcoal Facial', 899, 699, 45],
    ['Facial', 'Hydrating Facial', 999, 799, 45], ['Facial', 'Face Cleanup', 449, 349, 30], ['Facial', 'Tan Removal', 499, 399, 30],
    ['Facial', 'Face Massage', 299, 249, 20], ['Facial', 'Face Pack', 249, 199, 20], ['Facial', 'Face Scrub', 199, 149, 15],
    ['Facial', 'De-Tan Treatment', 549, 449, 30],
    ['Grooming', 'Eyebrow Shaping', 79, 49, 10], ['Grooming', 'Waxing (Nose/Ear)', 149, 99, 15], ['Grooming', 'Manicure', 499, 399, 35],
    ['Grooming', 'Pedicure', 599, 499, 40], ['Grooming', 'Hand Massage', 249, 199, 20], ['Grooming', 'Foot Massage', 299, 249, 25],
    ['Grooming', 'Steam Treatment', 199, 149, 15], ['Grooming', 'Face Polishing', 699, 549, 35], ['Grooming', 'Groom Makeup', 1999, 1499, 60],
    ['Grooming', 'Wedding Grooming', 3999, 2999, 150], ['Grooming', 'Party Ready Combo', 999, 799, 60]
  ];
  var SERVICES = SERVICE_LIST.map(function (s, i) {
    var srImg = SR_PHOTOS[i % SR_PHOTOS.length];
    return { id: 'SRV-' + (i + 1), group: s[0], name: s[1], price: s[2], discounted: s[3], duration: s[4], image: srImg, desc: s[1] + ' — hygienic single-use tools & premium salon products.' };
  });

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
