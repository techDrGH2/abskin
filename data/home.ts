export const homeFaqs = [
  {
    question: "What types of skin conditions can be discussed at AB Skin Clinic?",
    answer:
      "The clinic’s published information describes care for concerns such as acne, acne scars, pigmentation, texture, and signs of ageing, along with listed procedures including peels, lasers, mole and wart removal, and tattoo lightening. A consultation is needed to confirm what is appropriate for you.",
  },
  {
    question: "Are treatments suitable for sensitive skin?",
    answer:
      "The clinic states that treatment plans are individualized. Sensitive or reactive skin needs a slower approach, and some peels or lasers may be deferred. Your dermatologist should review products you already use and any history of irritation before suggesting a procedure.",
  },
  {
    question: "How soon are results visible?",
    answer:
      "Timing depends on the concern and the treatment. Some people notice a change after a procedure, while pigment, scars, and hair reduction usually need a series of visits. The clinic’s own guidance is that your doctor will discuss a realistic timeline during consultation.",
  },
  {
    question: "Does the clinic use approved products and devices?",
    answer:
      "AB Skin Clinic states that it uses FDA-approved, clinically tested products and USFDA-approved laser equipment. Ask during your visit which device or product is planned for your treatment.",
  },
  {
    question: "Can laser treatment reduce unwanted hair?",
    answer:
      "Yes. Laser hair reduction is a listed service. It targets pigment in the hair follicle over multiple sessions. It is better described as long-term reduction than as a guarantee that every hair will disappear permanently.",
  },
  {
    question: "Is hair treatment available for both men and women?",
    answer:
      "The clinic states that hair restoration discussions are open to men and women. Pattern, density, scalp health, and the cause of shedding are assessed before PRP, GFC, or any other option is suggested.",
  },
  {
    question: "Are hair treatments surgical?",
    answer:
      "The clinic’s published FAQ says both surgical and non-surgical approaches may be discussed. The named hair services on the treatment menu are PRP and GFC, which are non-surgical. Any procedure is recommended only after assessment.",
  },
  {
    question: "Where are the clinics, and when are they open?",
    answer:
      "Consultations are offered at KPHB Colony and at Alkapuri near Manikonda. Published hours are Monday to Saturday, 10:00 am to 1:00 pm and 6:00 pm to 8:30 pm. Sunday is closed.",
  },
];

export const testimonialRating = {
  score: 5,
  label: "Average customer rating",
};

export const testimonials = [
  {
    name: "Sampathkumar U",
    text: "My daughter is undergoing laser hair treatment for her facial hair. Doctor Madhuri is performing the treatment very nicely. A difference is noticed within 3 sessions.",
  },
  {
    name: "Asok Leo",
    text: "Today I have taken my kid to hospital for some marks in face. They have treated well and good interaction. My kid is always cry when seeing doctor but this time he played infront of doctor. Maduri madam really treating well. By the way my kid got medicine to cure his marks in face. I will post the status after 6 weeks",
  },
  {
    name: "Usha G",
    text: "Dr. Madhuri is an extremely kind, positive, patient and a thoroughly professional and knowledgeable Dermatologist. She empathises with the client and provides quick and cost-efficient treatment. Highly recommended for laser therapies. The clinic is well-located and has a warm ambience. 10/10 for the latest laser machines and expert guidance.",
  },
  {
    name: "Snigdha B",
    text: "Dr Madhuri is very patient friendly and explains the procedure very clearly. I underwent laser hair removal, could see excellent results after 2 sittings. Ambience is good with clean atmosphere. Would definitely recommend her.",
  },
  {
    name: "Nayva Sindhu V",
    text: "I highly recommend AB skin clinic - Dr. Madhuri is a brilliant and miracle dermatologist! From a sparkling office, to highly trained and efficient staff, the experience at her clinic is incredibly pleasant and professional. Dr. Madhuri has an empathetic, trustworthy manner and offers a wide array of cutting-edge treatments with a conservative approach. I trust her implicitly that she will give me honest and knowledgeable advice. I will be seeing her for many years to come.",
  },
  {
    name: "Spoorthi Kolla",
    text: "Dr madhuri is very knowledgeable and patient. Visited AB clinic for my long standing problem of acne. She patiently explained to me about the various causes of acne, provoking factors and options of treatment. I underwent chemical peels for 3 sessions upto now, process is painless, could see the difference of acne healing. I am happy with the treatment and will continue the sessions. Dr Madhuri also threw light on availability of peels for face glow and brightening",
  },
  {
    name: "Priya Venkudavath",
    text: "I meet Dr Madhuri mam today with my problem. Dr was given the best treatment to me Very nice and polite Dr I have seen Thank you Dr Madhuri mam",
  },
  {
    name: "Lavanya Bhushan",
    text: "Dr madhuri is very professional. She is so kind in treating the patients and understanding pts concern. Thanks for all your ongoing care, support and treatment. Best place to visit for all dermat issues",
  },
];

export type GalleryCategory = "clinic" | "before-after" | "machinery";

export const gallery = [
  { src: "/images/gallery/before-after-01.jpg", alt: "Before and after photograph published on the AB Skin Clinic gallery.", caption: "Before and after", category: "before-after" },
  { src: "/images/gallery/before-after-02.jpg", alt: "Second before and after photograph published on the AB Skin Clinic gallery.", caption: "Before and after", category: "before-after" },
  { src: "/images/gallery/before-after-03.jpg", alt: "Third before and after photograph published on the AB Skin Clinic gallery.", caption: "Before and after", category: "before-after" },
  { src: "/images/gallery/smooth-skin.webp", alt: "Clinic photograph published with the caption smooth skin.", caption: "Smooth skin", category: "clinic" },
  { src: "/images/gallery/skin-clarity.webp", alt: "Clinic photograph published with the caption skin natural clarity.", caption: "Skin clarity", category: "clinic" },
  { src: "/images/gallery/laser-treatment.webp", alt: "Clinic photograph published with the caption effective laser treatment.", caption: "Laser treatment", category: "clinic" },
  { src: "/images/gallery/gfc-hair-treatment.webp", alt: "Clinic photograph published with the caption GFC hair treatment.", caption: "GFC hair treatment", category: "clinic" },
  { src: "/images/gallery/laser-wart-removal.webp", alt: "Clinic photograph published with the caption laser wart removal.", caption: "Laser wart removal", category: "clinic" },
  { src: "/images/gallery/vitiligo-care.webp", alt: "Clinic photograph published with the caption vitiligo treatment.", caption: "Vitiligo care", category: "clinic" },
  { src: "/images/gallery/painless-laser.webp", alt: "Clinic photograph published with the caption painless laser treatment.", caption: "Painless laser", category: "clinic" },
  { src: "/images/gallery/hair-loss-treatment.webp", alt: "Clinic photograph published with the caption hair loss treatment.", caption: "Hair loss treatment", category: "clinic" },
  { src: "/images/gallery/plantar-wart.webp", alt: "Clinic photograph published with the caption plantar wart.", caption: "Plantar wart", category: "clinic" },
  { src: "/images/clinic/clinic-laser-device-1.png", alt: "Laser device photographed at AB Skin Clinic.", caption: "Clinic laser device", category: "machinery" },
  { src: "/images/clinic/clinic-laser-device-2.png", alt: "A second treatment device photographed at AB Skin Clinic.", caption: "Treatment device", category: "machinery" },
  { src: "/images/clinic/clinic-laser-device-3.png", alt: "Dermatology equipment photographed at AB Skin Clinic.", caption: "Clinic equipment", category: "machinery" },
] as const;

export const galleryVideos = [
  { id: "jVSx0MpYxak", title: "Are you really getting the SPF protection you think?" },
  { id: "1mW7DYUxJcs", title: "Stretch marks and what can cause them" },
  { id: "NUeQF8Fnxp0", title: "Supplements are not a shortcut to health" },
  { id: "hteKpapqr98", title: "Is your posture affecting how you feel?" },
  { id: "xNRP-WdVEqM", title: "Protect your skin this summer" },
  { id: "7tWL1ju4_eA", title: "What is SPF and why does it matter for your skin?" },
  { id: "hcZE-sgE-yk", title: "Skincare during pregnancy" },
  { id: "4zz2dkuqUYo", title: "Five things a dermatologist does not recommend" },
  { id: "LHXP4uN6KC8", title: "Three procedures for a quicker glow" },
  { id: "5RdbO1dOpFM", title: "Understanding hair fall in children" },
  { id: "pC4o6d7G4d8", title: "Sunscreen: common questions" },
  { id: "GxZu-rJ7Qj8", title: "Hand, foot, and mouth disease" },
  { id: "sKd8QA3YM6I", title: "Freckles: what you need to know" },
  { id: "_tUgo353Dvw", title: "Winter weather and dry skin" },
  { id: "ad3Rw6RGjrM", title: "Melasma: causes and treatment options" },
  { id: "3wJ5hypEY5Y", title: "Dark pigmentation around the mouth" },
] as const;
