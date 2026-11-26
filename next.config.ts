import type { NextConfig } from "next";
import path from "path";

const services = [
  "acne-scar-treatment",
  "anti-aging-treatment",
  "botox-and-fillers",
  "carbon-laser-peel",
  "chemical-peels",
  "freckle-removal",
  "gfc-for-hair",
  "laser-hair-reduction",
  "laser-toning",
  "mole-removal",
  "open-pores-treatment",
  "pigmentation-reduction-laser",
  "prp-for-hair",
  "skin-lightening-laser",
  "stretch-marks-treatment",
  "tattoo-removal",
  "wart-removal",
];

const blogs = [
  "adult-acne-treatment-hyderabad",
  "skin-barrier-damage",
  "summer-skin-care-hyderabad",
  "melasma-pigmentation-treatment-hyderabad",
  "laser-hair-reduction-hyderabad-guide",
  "prp-gfc-hair-fall-treatment-hyderabad",
  "social-media-skincare-trends",
  "botox-fillers-lasers-skin-boosters",
  "monsoon-skin-care-hyderabad",
  "acne-scar-treatment-hyderabad-guide",
  "chemical-peels-for-glow-hyderabad",
  "dark-circles-under-eye-treatment-hyderabad",
  "open-pores-treatment-hyderabad-guide",
  "stretch-marks-treatment-hyderabad-guide",
  "carbon-laser-peel-hyderabad-guide",
  "bridal-skincare-plan-hyderabad",
  "freckle-removal-hyderabad-guide",
  "tattoo-removal-hyderabad-guide",
  "laser-toning-hyderabad-guide",
  "dandruff-scalp-care-hyderabad",
  "post-monsoon-fungal-infection-hyderabad",
  "festival-skincare-hyderabad",
  "mole-removal-hyderabad-guide",
  "wart-removal-hyderabad-guide",
  "telehealth-in-dermatology",
  "medical-tourism-dermatology-india",
];

const redirects = [
  ["/", "/index.html"],
  ["/about", "/about.html"],
  ["/doctor", "/doctor-page"],
  ["/doctor", "/doctor-page.html"],
  ["/services", "/services.html"],
  ["/services", "/service-page.html"],
  ["/gallery", "/gallery-simple.html"],
  ["/testimonials", "/testimonials.html"],
  ["/blogs", "/blogs.html"],
  ["/contact", "/contact.html"],
  ["/privacy-policy", "/privacy-policy.html"],
  ["/terms-and-conditions", "/terms-conditions.html"],
  ["/medical-disclaimer", "/disclaimer.html"],
  ["/services/tattoo-removal", "/tatto-removal.html"],
  ["/services/tattoo-removal", "/tatto-removal"],
].map(([destination, source]) => ({ source, destination, permanent: true }));

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(process.cwd()),
  },
  async redirects() {
    return [
      ...redirects,
      ...services.flatMap((slug) => [
        { source: `/${slug}`, destination: `/services/${slug}`, permanent: true },
        { source: `/${slug}.html`, destination: `/services/${slug}`, permanent: true },
      ]),
      ...blogs.map((slug) => ({
        source: `/${slug}.html`,
        destination: `/blogs/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
