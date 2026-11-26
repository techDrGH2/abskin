export const site = {
  name: "AB Skin Clinic",
  url: "https://abskinclinics.com",
  email: "abskinandneurocentre@gmail.com",
  description:
    "AB Skin Clinic provides dermatology, hair, and laser consultations in KPHB and Manikonda, Hyderabad, with Dr. S. Madhuri.",
  instagram: "https://www.instagram.com/abskinclinic_7/",
  facebook: "https://www.facebook.com/AB-Skin-Clinic-113205008512999",
  youtube: "https://www.youtube.com/@ABSKINCLINIC-Dr.S.Madhuri",
  whatsappE164: "919494946701",
  whatsappDisplay: "94949 46701",
  bookingUrl: "https://tdappointments.com/doctor/ABSkinClinic",
} as const;

export const locations = [
  {
    id: "kphb",
    name: "AB Skin Clinic, KPHB",
    short: "KPHB",
    area: "KPHB Colony, Hyderabad",
    address:
      "1st floor, Triveni Towers, MIG-154, Road No. 1, Kukatpally Housing Board Colony, Hyderabad, Telangana 500072",
    phoneDisplay: "94949 46701",
    phoneTel: "+919494946701",
    maps: "https://maps.app.goo.gl/4SX9aqsKT7Gn1yUG8",
  },
  {
    id: "manikonda",
    name: "AB Skin Clinic, Manikonda",
    short: "Manikonda",
    area: "Alkapuri, Manikonda, Hyderabad",
    address:
      "Second Floor, Sy No 140, BLOCK-A, Plot No 14, No 5/1/14/1/G1, above HDFC Bank ATM, Alkapuri, near Neknampur, Gandipet, Telangana 500089",
    phoneDisplay: "98489 99917",
    phoneTel: "+919848999917",
    maps: "https://maps.app.goo.gl/xb7M9q8hheeouzup8",
  },
] as const;

export const hours = [
  { days: "Monday to Saturday", time: "10:00 am – 1:00 pm" },
  { days: "Monday to Saturday", time: "6:00 pm – 8:30 pm" },
  { days: "Sunday", time: "Closed" },
] as const;

export const doctor = {
  name: "Dr. S. Madhuri",
  role: "Chief Dermatologist and Founder",
  qualifications: "MBBS, MD (DVL), DNB (DVL), Fellowship in Dermatosurgery and Lasers",
  image: "/images/doctor/dr-s-madhuri-dermatologist.jpg",
  imageAlt:
    "Portrait of Dr. S. Madhuri, dermatologist and founder of AB Skin Clinic in Hyderabad.",
  specialties: ["Dermatology", "Cosmetology", "Trichology"],
  education: [
    "MBBS — ASRAM Medical College, Eluru, Andhra Pradesh",
    "MD, DVL — Guntur Medical College, Andhra Pradesh",
    "DNB, DVL",
    "Fellowship in Dermatosurgery and Lasers",
  ],
  experience: [
    "Chief Dermatologist and Founder of AB Skin Clinic",
    "Consultant at Apollo Hospital, Secunderabad, as listed by the clinic",
    "Former Assistant Professor at ASRAM Medical College",
    "Former Senior Resident at Siddhartha Medical College",
  ],
  publications: [
    "Clinico-epidemiological study of pediatric hair disorders, Indian Journal of Pediatric Dermatology, 2017, volume 18, issue 2, pages 100–103.",
    "Pattern of paediatric dermatoses in a tertiary care referral centre in Andhra Pradesh, International Journal of Science and Research, volume 5, issue 3, May 2016.",
    "Clinico-epidemiological study of geriatric dermatoses, Indian Journal of Applied Research, June 2019, volume 09, issue 06.",
  ],
  awards: [
    "Best publication at CUTICON AP 2016 for the paper on a clinico-epidemiological study of pediatric hair disorders.",
    "First prize for a paper presentation on pediatric hair disorders at Dermazone South 2015.",
    "Poster presentations at Dermacon 2016 and Dermazone 2015.",
  ],
} as const;
