import fs from "fs";

const dir = "C:/Users/kanik/Downloads/abskin-nextjs/content/services/";

function edit(file, pairs) {
  let t = fs.readFileSync(dir + file, "utf8");
  for (const [a, b] of pairs) {
    if (!t.includes(a)) {
      console.log("MISSING in", file, JSON.stringify(a).slice(0, 160));
      continue;
    }
    t = t.replace(a, b);
  }
  fs.writeFileSync(dir + file, t);
}

edit("laser-hair-reduction.md", [
  [" The area and the surrounding skin still change the plan.", ""],
  [" Those factors cannot be ranked from a photograph.", ""],
  [" Family pattern and age matter too.", ""],
  [" Photographs can compare density later.", ""],
  [" The person in the room still has to be matched to a sensible plan.", ""],
  [" A chin and a full back take different amounts of time.", ""],
  [
    "Say so before you travel if you have a rash, cold sore, or infection. Postponing is safer than treating broken skin.",
    "Postpone treatment if a rash, cold sore, or infection is active.",
  ],
]);

edit("laser-toning.md", [
  [
    "Hours are Monday to Saturday morning and evening, Sunday closed.",
    "Hours are Monday to Saturday, 10:00 am to 1:00 pm and 6:00 pm to 8:30 pm, Sunday closed.",
  ],
]);

edit("carbon-laser-peel.md", [
  [
    "why oiliness and dullness results vary.",
    "why oiliness and dullness results can vary so much.",
  ],
]);

edit("skin-lightening-laser.md", [
  [" It is also reasonable to seek advice before trying an unlabelled cream.", ""],
  [" Photographs in the same light make later comparisons fairer than memory.", ""],
  [
    "Preparation is mostly about calming the skin and telling the truth about sun and creams.\n\n",
    "",
  ],
  [
    " A quiet routine for a couple of weeks often tells the doctor more than a last-minute facial.",
    "",
  ],
  [" Session length depends on whether the plan is a full face or a few marks.", ""],
  [
    "People use different words for the same mirror complaint. A consultation translates those words into a diagnosis.\n\n",
    "",
  ],
  [
    "### Inflammation, hormones, and products\n\n",
    "### Inflammation, hormones, and products\n\nAcne, eczema, waxing, and harsh scrubs can leave pigment after the rash fades, especially on skin that tans easily. Hormonal change can drive melasma on the cheeks and upper lip. Steroid creams sold for fairness may thin the skin and cause rebound darkness. These are general patterns a dermatologist asks about. This page cannot assign them to you.\n\n",
  ],
  [
    "### Targeting extra melanin\n\n",
    "### Targeting extra melanin\n\nLasers discussed for excess pigment are absorbed by melanin. Short pulses can break colour into smaller fragments or influence how it is produced, depending on the device and the mark. Cooling protects the surface only when settings match the person. You may feel a snap, and a spot can look briefly darker before it looks lighter.\n\n",
  ],
  [
    "### Why the natural baseline remains\n\n",
    "### Why the natural baseline remains\n\nThe practical aim is less contrast with your own colour, not a new complexion. Surrounding skin contains melanin too, so treatment that is too strong can leave pale patches. Melanocytes remain and can darken again after sun or a hormonal change. Extra sessions do not cancel that limit.\n\n",
  ],
  [
    "phone 94949 46701.",
    "phone 94949 46701. Published hours are Monday to Saturday, 10:00 am to 1:00 pm and 6:00 pm to 8:30 pm, and Sunday is closed.",
  ],
]);

edit("pigmentation-reduction-laser.md", [
  [
    "seoDescription: Pigmentation reduction laser at AB Skin Clinic, Hyderabad: how patches are assessed, why melasma relapses, and what laser cannot promise.",
    "seoDescription: Pigmentation reduction laser at AB Skin Clinic, Hyderabad: how patches are assessed, why melasma relapses, and what laser treatment cannot promise.",
  ],
  [
    "Settings, eye shields, and follow-up for complications are clinical duties. If you are unsure which of the clinic’s pigment-related pages matches you, the examination is the sorting step. Reading three articles will not do that job.\n\n",
    "",
  ],
  ["A stable barrier and an accurate history matter more than a special diet.\n\n", ""],
  [
    " Makeup is usually fine once the surface is closed and comfortable, but a stinging new product should come off.",
    "",
  ],
  [
    " People who cannot avoid midday sun for their job need a plan that respects that, sometimes by delaying laser.",
    "",
  ],
  [
    " Moles are avoided unless a dermatologist has decided they are appropriate to treat, which is a separate clinical decision.",
    "",
  ],
  [
    " Adults with long outdoor exposure, a history of melasma in pregnancy, or lingering marks after acne commonly ask.",
    "",
  ],
  [
    "### Hormones, inflammation, and medicines\n\n",
    "### Hormones, inflammation, and medicines\n\nPregnancy, contraception, and other hormonal medicines are well-known melasma associations. Acne, eczema, waxing, or harsh cosmetics can leave pigment that outlasts the original spot. Colour in the dermis is harder to reach than colour in the epidermis. This page cannot tell you which layer you have.\n\n",
  ],
  [
    "### Light taken up by melanin\n\n",
    "### Light taken up by melanin\n\nWavelengths used for brown marks are absorbed by melanin when settings are disciplined. Very short pulses can fragment pigment so the body clears it gradually. Other low-energy approaches try to soften contrast without an open wound. You may feel a snap and see brief greying of a spot.\n\n",
  ],
  [
    "### Why one course is not a switch\n\n",
    "### Why one course is not a switch\n\nMelanocytes are not removed as a population, so they can make pigment again. Deep colour may lighten only partly. If the laser inflames the skin, new pigment can form and the patch darkens, which is a particular risk in melasma and in skin that marks easily. A sun spot on the hand is a different task from long-standing cheek melasma.\n\n",
  ],
  [
    "including time as a consultant at Apollo Hospital, Secunderabad.",
    "including time as a consultant at Apollo Hospital, Secunderabad. KPHB is at 1st floor, Triveni Towers, MIG-154, Road No. 1, Kukatpally Housing Board Colony, Hyderabad 500072, phone 94949 46701. Manikonda and Alkapuri is Second Floor, Sy No 140, BLOCK-A, Plot No 14, above HDFC Bank ATM, near Neknampur, Gandipet 500089, phone 98489 99917. Email abskinandneurocentre@gmail.com. Hours are Monday to Saturday, 10:00 am to 1:00 pm and 6:00 pm to 8:30 pm, and Sunday is closed.",
  ],
  [
    "Anyone who promises that laser closes the condition permanently is ignoring how these disorders behave.",
    "Anyone who promises that laser closes the condition permanently is ignoring how these disorders behave. Book a review if the colour returns in summer.",
  ],
]);

console.log("applied");
