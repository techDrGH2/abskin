const fs = require("fs");

const edits = {
  "content/services/wart-removal.md": [
    [" Recurrence is discussed openly, because virus can remain in nearby skin.", ""],
    [" Shared razors and pumice stones move virus from one site to another on the same person.", ""],
    [" Type, site, trauma, and immune status are the practical factors.", ""],
    [" Paring a plantar lesion can show the pattern underneath and ease a little pressure.", ""],
    [" Several visits are common.", ""],
    [" If immunity is reduced or warts are extensive, the dermatologist may look for an underlying issue before repeating destructive sessions.", ""],
    [" All of these approaches rely on your immune system to deal with virus in the surrounding skin.", ""],
    [" Spacing, wound care, and a pause in shaving over facial warts influence the outcome.", ""],
    [" Cryotherapy feels sharply cold for seconds.", ""],
    [" Cover communal floors if you were told to do so.", ""],
    [" Remove nail polish for a finger wart, and wear footwear you can walk in if the sole will be treated.", ""],
    [" Do not share files, razors, or towels while warts are present.", ""],
    [" The face and lower legs mark easily.", ""],
    [" A single filiform wart is a shorter procedure than a mosaic of plantar warts.", ""],
    [" Use clinic reading as a primer, then bring the lesions themselves so the plan rests on examination.", ""],
    ["Wart removal is a listed skin service at AB Skin Clinic, founded by ", "AB Skin Clinic was founded by "],
  ],
  "content/services/prp-for-hair.md": [
    [" Leaving with a diagnosis and a non-procedural plan is still a useful visit.", ""],
    [" Traction, chemical straightening, and hair pulling damage hair by another route.", ""],
    [" Adding plasma to an infected scalp or to active scarring disease does not treat the cause.", ""],
    [" Medicines and procedures answer different parts of the problem.", ""],
    [", with reviews spaced so density can be judged calmly", ""],
    [" Declining a procedure is a successful outcome when the diagnosis points elsewhere.", ""],
    [" The intent is to support those follicles.", ""],
    [" Any thickening, if it happens, takes months and is not guaranteed.", ""],
    [" You go home with advice on washing, exercise, and products.", ""],
    [" Tie hair so the partition can be seen, and skip fibres or spray that hide the skin.", ""],
    [" Do not judge the result in the first fortnight.", ""],
    [" The dermatologist will say when a photograph is meaningful.", ""],
    [" The larger limitation is efficacy.", ""],
    [" Duration, family pattern, and how miniaturised the follicles look on dermoscopy shape the talk.", ""],
    [" Social-media timelines are a poor guide to your own scalp.", ""],
    [" Bring a one-year history, old photos of your partition, current products, and any diagnosis already given elsewhere.", ""],
    [" Hair plans remain individual.", ""],
    [" A sudden shed after stress or illness may need the trigger addressed, or simply time, rather than injections.", ""],
    [" Scalp psoriasis, seborrhoeic dermatitis, and fungal infection increase shed and have to be recognised.", ""],
    [" Smoking, tight hairstyles, and untreated scalp inflammation work against any hair plan.", ""],
    [" Blood results matter when they show a problem that should be treated first.", ""],
    [" Professional guidance covers sterile preparation of your own blood and a plan for medicines when they are indicated.", ""],
  ],
  "content/services/gfc-for-hair.md": [
    [" Some people arrive after reading about GFC and want to know whether it matches their diagnosis.", ""],
    [" An honest decision not to proceed still leaves room for medicines, treatment of a deficiency, or observation.", ""],
    [" so density drops weeks to months later", ""],
    [" Family history influences pattern loss and does not choose the procedure.", ""],
    [" GFC does not neutralise a tight hairstyle, an untreated thyroid disorder, or a scarring process.", ""],
    [" A pull test helps when shedding is the complaint.", ""],
    [" GFC is a related growth-factor preparation, not a different diagnosis.", ""],
    [" If assessment later suggests that a surgical conversation is relevant, it happens on its own medical merits.", ""],
    [" Many visits end with a non-procedural plan, which matches evidence that does not support GFC for every person who notices hair in a comb.", " Many visits end without a procedure."],
    [" Handling of the sample is a clinical decision. ", ""],
    [" Any benefit would involve hairs that already exist and would follow the hair cycle.", ""],
    [" Some people describe improved density; others do not.", ""],
    [" AB Skin Clinic treats the evidence as mixed and judges your scalp on its own features.", ""],
    [" Pause sprays, fibres, and thick oils that hide the skin.", ""],
    [" Avoid a chemical service or a tight new hairstyle in the same week as injections.", ""],
    [" Bruising on the forehead is possible.", ""],
    [" Shedding from a separate telogen effluvium can confuse the mirror at week two.", ""],
    [" A looser hairstyle helps while redness settles.", ""],
    [" The larger limit is biological.", ""],
    [" Diagnosis, how long follicles have been miniaturising, and whether follicles remain all dominate the result.", ""],
    [" It does not replace a medicine your dermatologist considers appropriate for pattern loss.", ""],
    [" If density improves, the underlying condition still needs maintenance.", ""],
    [" Social-media timelines are not a clinical endpoint.", ""],
    [" Fair judgement also needs consistent photographs and a stable medical plan.", ""],
    [" The answer depends on your scalp, your history, and a shared decision after examination.", ""],
    [", which is when growth-factor treatment is usually considered, without a promised result", ""],
    [" You also benefit if you do not yet have a diagnosis.", ""],
    [" Ask for a hair-loss assessment when you call.", ""],
  ],
};

for (const [file, pairs] of Object.entries(edits)) {
  let text = fs.readFileSync(file, "utf8");
  for (const [oldS, newS] of pairs) {
    if (!text.includes(oldS)) console.log("MISSING", file, oldS.slice(0, 90));
    else text = text.replace(oldS, newS);
  }
  text = text.replace(/ +/g, " ").replace(/ \n/g, "\n");
  fs.writeFileSync(file, text);
}
console.log("done");
