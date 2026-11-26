import fs from "fs";
import path from "path";
import https from "https";

const root = process.cwd();
const files = [
  ["images/logo.png", "public/images/logo/ab-skin-clinic-logo.png"],
  ["images/footer-logo.png", "public/images/logo/ab-skin-clinic-footer-logo.png"],
  ["images/favicon1.png", "public/favicon.png"],
  ["images/content/doctor-page-photo.jpg", "public/images/doctor/dr-s-madhuri-dermatologist.jpg"],
  ["images/content/banner-callus.jpg", "public/images/doctor/dr-madhuri-consultation.jpg"],
  ["images/content/abskinclinicaboput.png", "public/images/clinic/clinic-skin-care.png"],
  ["images/content/skin1.png", "public/images/clinic/skin-treatments.png"],
  ["images/content/hair1.png", "public/images/clinic/hair-treatments.png"],
  ["images/content/laser1.png", "public/images/clinic/laser-treatments.png"],
  ["images/content/mechine1.png", "public/images/clinic/clinic-laser-device-1.png"],
  ["images/content/mechine2.png", "public/images/clinic/clinic-laser-device-2.png"],
  ["images/content/mechine3.png", "public/images/clinic/clinic-laser-device-3.png"],
  ["images/services/Acne Scar Treatment.webp", "public/images/services/acne-scar-treatment.webp"],
  ["images/services/Anti Aging Treatment.webp", "public/images/services/anti-aging-treatment.webp"],
  ["images/services/Botox & Fillers.webp", "public/images/services/botox-and-fillers.webp"],
  ["images/services/Carbon Laser Peel.webp", "public/images/services/carbon-laser-peel.webp"],
  ["images/services/Chemical Peels.webp", "public/images/services/chemical-peels.webp"],
  ["images/services/Freckle Removal.webp", "public/images/services/freckle-removal.webp"],
  ["images/services/GFC for Hair.webp", "public/images/services/gfc-for-hair.webp"],
  ["images/services/Laser Hair Reduction.webp", "public/images/services/laser-hair-reduction.webp"],
  ["images/services/Laser Toning.webp", "public/images/services/laser-toning.webp"],
  ["images/services/Mole Removal.webp", "public/images/services/mole-removal.webp"],
  ["images/services/Open Pores Treatment.webp", "public/images/services/open-pores-treatment.webp"],
  ["images/services/Pigmentation Reduction Laser.webp", "public/images/services/pigmentation-reduction-laser.webp"],
  ["images/services/PRP for Hair.webp", "public/images/services/prp-for-hair.webp"],
  ["images/services/Skin Lightening Laser.webp", "public/images/services/skin-lightening-laser.webp"],
  ["images/services/Stretch Marks Treatment.webp", "public/images/services/stretch-marks-treatment.webp"],
  ["images/services/Tattoo Removal.webp", "public/images/services/tattoo-removal.webp"],
  ["images/services/Wart Removal.webp", "public/images/services/wart-removal.webp"],
  ["images/WhatsApp Image 2024-12-27 at 11.45.43_1524e053.webp", "public/images/gallery/smooth-skin.webp"],
  ["images/WhatsApp Image 2024-12-27 at 11.45.43_c7312855.webp", "public/images/gallery/skin-clarity.webp"],
  ["images/WhatsApp Image 2024-12-27 at 11.46.58_4acd1a47.webp", "public/images/gallery/laser-treatment.webp"],
  ["images/WhatsApp Image 2024-12-27 at 11.49.13_9eda080a.webp", "public/images/gallery/gfc-hair-treatment.webp"],
  ["images/WhatsApp Image 2024-12-27 at 11.49.13_e940dc42.webp", "public/images/gallery/laser-wart-removal.webp"],
  ["images/WhatsApp Image 2024-12-27 at 11.49.14_15dfc863.webp", "public/images/gallery/vitiligo-care.webp"],
  ["images/WhatsApp Image 2024-12-27 at 11.49.15_f13c5367.webp", "public/images/gallery/painless-laser.webp"],
  ["images/WhatsApp Image 2024-12-27 at 11.55.48_4b20e844.jpg", "public/images/gallery/hair-loss-treatment.jpg"],
  ["images/WhatsApp Image 2024-12-27 at 11.55.49_55bb3cad.jpg", "public/images/gallery/plantar-wart.jpg"],
  ["images/blogss/adult-acne.png", "public/images/blogs/placeholder.png"],
];

const blogMap = {
  "1.png": "adult-acne.png",
  "2.png": "skin-barrier.png",
  "5.png": "social-media-skincare.png",
  "6.png": "anti-aging-compared.png",
  "summer-skin-care-hyderabad.png": "summer-skin-care.png",
  "melasma-pigmentation-treatment-hyderabad.png": "melasma-pigmentation.png",
  "laser-hair-reduction-hyderabad-guide.png": "laser-hair-reduction-guide.png",
  "prp-gfc-hair-fall-treatment-hyderabad.png": "prp-gfc-hair.png",
  "monsoon-skin-care-hyderabad.png": "monsoon-skin-care.png",
  "acne-scar-treatment-hyderabad-guide.png": "acne-scar-guide.png",
  "chemical-peels-for-glow-hyderabad.png": "chemical-peels-guide.png",
  "dark-circles-under-eye-treatment-hyderabad.png": "dark-circles.png",
  "open-pores-treatment-hyderabad-guide.png": "open-pores-guide.png",
  "stretch-marks-treatment-hyderabad-guide.png": "stretch-marks-guide.png",
  "carbon-laser-peel-hyderabad-guide.png": "carbon-laser-peel-guide.png",
  "bridal-skincare-plan-hyderabad.png": "bridal-skincare.png",
  "freckle-removal-hyderabad-guide.png": "freckle-removal-guide.png",
  "tattoo-removal-hyderabad-guide.png": "tattoo-removal-guide.png",
  "laser-toning-hyderabad-guide.png": "laser-toning-guide.png",
  "dandruff-scalp-care-hyderabad.png": "dandruff-scalp.png",
  "post-monsoon-fungal-infection-hyderabad.png": "fungal-infection.png",
  "festival-skincare-hyderabad.png": "festival-skincare.png",
  "mole-removal-hyderabad-guide.png": "mole-removal-guide.png",
  "wart-removal-hyderabad-guide.png": "wart-removal-guide.png",
};

for (const [src, dest] of Object.entries(blogMap)) {
  files.push([`images/blogss/${src}`, `public/images/blogs/${dest}`]);
}

function get(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          get(res.headers.location).then(resolve, reject);
          return;
        }
        if (res.statusCode !== 200) {
          reject(new Error(`${res.statusCode} ${url}`));
          res.resume();
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks)));
      })
      .on("error", reject);
  });
}

let ok = 0;
let fail = 0;
for (const [src, dest] of files) {
  if (src.includes("placeholder")) continue;
  const url = "https://abskinclinics.com/" + src.split("/").map(encodeURIComponent).join("/").replace(/%2F/g, "/");
  const abs = path.join(root, dest);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  try {
    const buf = await get(url);
    fs.writeFileSync(abs, buf);
    ok++;
    console.log("OK", dest, buf.length);
  } catch (err) {
    fail++;
    console.log("FAIL", dest, err.message);
  }
}
console.log({ ok, fail });
