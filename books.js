// Every book on the page, in the order it appears.
// To add one, copy an entry, change the details and put its images in img/.
// "photo" is the square picture in the grid. "inside" holds the images shown when a
// book is opened: [file, width, height] with an optional caption at the end.
const BOOKS = [
  {
    id: "tremendously-silly-munsch",
    title: "5 Tremendously Silly Munsch Stories",
    by: "Robert Munsch, Michael Martchenko",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/tremendously-silly-munsch.jpg",
    inside: [["img/inside/tremendously-silly-munsch-1.jpg", 900, 900]]
  },
  {
    id: "age-16",
    title: "Age 16",
    by: "Rosena Fung",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/age-16.jpg",
    inside: [["img/inside/age-16-1.jpg", 293, 440]]
  },
  {
    id: "fighting-words",
    title: "Fighting Words",
    by: "Leonarda Carranza, Erika Medina",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/fighting-words.jpg",
    inside: [["img/inside/fighting-words-1.jpg", 900, 900]]
  },
  {
    id: "danica-de-la-torre-certified-sleuth",
    title: "Danica De La Torre: Certified Sleuth",
    by: "Mikaela Lucido, Joanna Cacao",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/danica-de-la-torre-certified-sleuth.jpg",
    inside: [["img/inside/danica-de-la-torre-certified-sleuth-1.jpg", 900, 1186]]
  },
  {
    id: "under-all-the-lights",
    title: "Under All the Lights",
    by: "Maya Ameyaw, Otesanya",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/under-all-the-lights.jpg",
    inside: [["img/inside/under-all-the-lights-1.jpg", 300, 450]]
  },
  {
    id: "the-words-we-share",
    title: "The Words We Share",
    by: "Jack Wong",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/the-words-we-share.jpg",
    inside: [["img/inside/the-words-we-share-1.jpg", 900, 1164]]
  },
  {
    id: "soul-machine",
    title: "Soul Machine",
    by: "Jordana Globerman",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/soul-machine.jpg",
    inside: [["img/inside/soul-machine-1.jpg", 362, 450]]
  },
  {
    id: "so-loud",
    title: "So Loud!",
    by: "Sahar Golshan, Shiva Delsooz",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/so-loud.jpg",
    inside: [["img/inside/so-loud-1.jpg", 900, 1137]]
  },
  {
    id: "salma-joins-the-team",
    title: "Salma Joins the Team",
    by: "Danny Ramadan, Anna Bron",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/salma-joins-the-team.jpg",
    inside: [["img/inside/salma-joins-the-team-1.jpg", 373, 450]]
  },
  {
    id: "sarah-ponakey-series",
    title: "Sarah Ponakey Series",
    by: "Sita MacMillan, Azby Whitecalf",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/sarah-ponakey-series.jpg",
    inside: [["img/inside/sarah-ponakey-series-1.jpg", 363, 450]]
  },
  {
    id: "mehndi-boy",
    title: "Mehndi Boy",
    by: "Zain Bandali, Jani Balakumar",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/mehndi-boy.jpg",
    inside: [["img/inside/mehndi-boy-1.jpg", 366, 450]]
  },
  {
    id: "maya-plays-the-part",
    title: "Maya Plays the Part",
    by: "Calyssa Erb, Rebecca Brook",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/maya-plays-the-part.jpg",
    inside: [["img/inside/maya-plays-the-part-1.jpg", 900, 1309]]
  },
  {
    id: "ours-to-tell",
    title: "Ours to Tell: Reclaiming Indigenous Stories",
    by: "Eldon Yellowhorn, Kathy Lowinger",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/ours-to-tell.jpg",
    inside: [["img/inside/ours-to-tell-1.jpg", 355, 440]]
  },
  {
    id: "teddy-vs-the-slimy-evil",
    title: "Teddy vs. the Slimy Evil",
    by: "Braden Hallett",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/teddy-vs-the-slimy-evil.jpg",
    inside: [["img/inside/teddy-vs-the-slimy-evil-1.jpg", 303, 440]]
  },
  {
    id: "ra-ta-ma-cue",
    title: "Ra! Ta! Ma! Cue!",
    by: "Howie Shia",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/ra-ta-ma-cue.jpg",
    inside: [["img/inside/ra-ta-ma-cue-1.jpg", 900, 900]]
  },
  {
    id: "what-if-bedtime-didnt-exist",
    title: "What If Bedtime Didn't Exist?",
    by: "Francine Cunningham, Mathias Ball",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/what-if-bedtime-didnt-exist.jpg",
    inside: [["img/inside/what-if-bedtime-didnt-exist-1.jpg", 900, 790]]
  },
  {
    id: "when-the-air-sang",
    title: "When the Air Sang",
    by: "Laura Bontje, Sarah Whang",
    publisher: "Annick Press",
    credits: [["Role", "Art Direction"]],
    photo: "img/table/when-the-air-sang.jpg",
    inside: [["img/inside/when-the-air-sang-1.jpg", 900, 1005]]
  },
  {
    id: "how-i-survived",
    title: "How I Survived",
    by: "Serapio Ittusardjuat",
    publisher: "Inhabit Media",
    credits: [["Role", "Layout design, typesetting, storyboarding"], ["Illustrations", "Matthew K. Hoddy"]],
    photo: "img/table/how-i-survived.jpg",
    inside: [["img/covers/how-i-survived.jpg", 315, 450], ["img/inside/how-i-survived-1.jpg", 1187, 1600], ["img/inside/how-i-survived-2.jpg", 1600, 1076], ["img/inside/how-i-survived-3.jpg", 1600, 1076], ["img/inside/how-i-survived-4.jpg", 1044, 702], ["img/inside/how-i-survived-5.jpg", 1600, 1200], ["img/inside/how-i-survived-6.jpg", 1600, 1200], ["img/inside/how-i-survived-7.jpg", 1600, 1200]]
  },
  {
    id: "ahiahia-the-orphan",
    title: "Ahiahia the Orphan",
    by: "Levi Illuitok",
    publisher: "Inhabit Media",
    credits: [["Role", "Layout design, typesetting"], ["Illustrations", "Nate Wells"]],
    photo: "img/table/ahiahia-the-orphan.jpg",
    inside: [["img/inside/ahiahia-the-orphan-1.jpg", 309, 450], ["img/inside/ahiahia-the-orphan-2.jpg", 1008, 738], ["img/inside/ahiahia-the-orphan-3.jpg", 1008, 738], ["img/inside/ahiahia-the-orphan-4.jpg", 1008, 738], ["img/inside/ahiahia-the-orphan-5.jpg", 1008, 738]]
  },
  {
    id: "kaakuluk-series",
    title: "Kaakuluk Series",
    by: "Various Contributors",
    publisher: "Inhabit Media",
    credits: [["Role", "Layout design, typesetting, storyboarding, art direction"]],
    photo: "img/table/kaakuluk-series.jpg",
    inside: [["img/inside/kaakuluk-series-1.jpg", 1067, 1600], ["img/inside/kaakuluk-series-2.jpg", 1067, 1600], ["img/inside/kaakuluk-series-3.jpg", 1067, 1600], ["img/inside/kaakuluk-series-4.jpg", 1067, 1600], ["img/inside/kaakuluk-series-5.jpg", 1600, 1200], ["img/inside/kaakuluk-series-6.jpg", 1067, 1600], ["img/inside/kaakuluk-series-7.jpg", 1067, 1600], ["img/inside/kaakuluk-series-8.jpg", 1067, 1600]]
  },
  {
    id: "frankenstein",
    title: "Frankenstein",
    by: "Mary Shelley",
    publisher: "Poniard Press",
    credits: [["Role", "Cover design, layout design, typesetting, illustration, art direction"]],
    photo: "img/table/frankenstein.jpg",
    inside: [["img/inside/frankenstein-1.jpg", 1159, 1600], ["img/inside/frankenstein-2.jpg", 1000, 690], ["img/inside/frankenstein-3.jpg", 1000, 690], ["img/inside/frankenstein-4.jpg", 1000, 690], ["img/inside/frankenstein-5.jpg", 1000, 690]]
  },
  {
    id: "the-velveteen-rabbit",
    title: "The Velveteen Rabbit",
    by: "Margery Williams",
    publisher: "Poniard Press",
    credits: [["Role", "Cover design, layout design, typesetting, illustration, art direction"]],
    photo: "img/table/the-velveteen-rabbit.jpg",
    inside: [["img/inside/the-velveteen-rabbit-1.jpg", 1159, 1600], ["img/inside/the-velveteen-rabbit-2.jpg", 1000, 675], ["img/inside/the-velveteen-rabbit-3.jpg", 1000, 675], ["img/inside/the-velveteen-rabbit-4.jpg", 1000, 675], ["img/inside/the-velveteen-rabbit-5.jpg", 1000, 675]]
  },
  {
    id: "the-jungle-book",
    title: "The Jungle Book",
    by: "Rudyard Kipling",
    publisher: "Poniard Press",
    credits: [["Role", "Cover design, layout design, typesetting, art direction"]],
    photo: "img/table/the-jungle-book.jpg",
    inside: [["img/inside/the-jungle-book-1.jpg", 1159, 1600, "Painting by the inimitable James Jebusa Shannon."]]
  },
  {
    id: "turn-of-the-screw",
    title: "Turn of the Screw",
    by: "Henry James",
    publisher: "Poniard Press",
    credits: [["Role", "Cover design, layout design, typesetting, art direction"], ["Illustration", "George du Maurier"]],
    photo: "img/table/turn-of-the-screw.jpg",
    inside: [["img/inside/turn-of-the-screw-1.jpg", 1159, 1600]]
  },
  {
    id: "the-moonstone",
    title: "The Moonstone",
    by: "Wilkie Collins",
    publisher: "Poniard Press",
    credits: [["Role", "Cover design, layout design, typesetting, illustration, art direction"]],
    photo: "img/table/the-moonstone.jpg",
    inside: [["img/inside/the-moonstone-1.jpg", 1159, 1600]]
  },
  {
    id: "alice-b-toklas",
    title: "Alice B. Toklas",
    by: "Gertrude Stein",
    publisher: "Poniard Press",
    credits: [["Role", "Cover design, layout design, typesetting, illustration, art direction"]],
    photo: "img/table/alice-b-toklas.jpg",
    inside: [["img/inside/alice-b-toklas-1.jpg", 1159, 1600, "Illustration traced from a photograph by Carl Van Vechten."]]
  },
  {
    id: "love-letters",
    title: "Love Letters",
    by: "Peter Abelard and Héloïse",
    publisher: "Poniard Press",
    credits: [["Role", "Cover design, layout design, typesetting, art direction"]],
    photo: "img/table/love-letters.jpg",
    inside: [["img/inside/love-letters-1.jpg", 1159, 1600], ["img/inside/love-letters-2.jpg", 1000, 690], ["img/inside/love-letters-3.jpg", 1000, 690], ["img/inside/love-letters-4.jpg", 1000, 690], ["img/inside/love-letters-5.jpg", 1000, 690]]
  },
  {
    id: "for-whom-the-bell-tolls",
    title: "For Whom the Bell Tolls",
    by: "Ernest Hemingway",
    publisher: "Poniard Press",
    credits: [["Role", "Cover design, layout design, typesetting, art direction"]],
    photo: "img/table/for-whom-the-bell-tolls.jpg",
    inside: [["img/inside/for-whom-the-bell-tolls-1.jpg", 1159, 1600], ["img/inside/for-whom-the-bell-tolls-2.jpg", 1000, 690], ["img/inside/for-whom-the-bell-tolls-3.jpg", 1000, 690], ["img/inside/for-whom-the-bell-tolls-4.jpg", 1000, 690], ["img/inside/for-whom-the-bell-tolls-5.jpg", 1000, 690]]
  },
  {
    id: "b12-years-a-slave",
    title: "12 Years a Slave",
    by: "Solomon Northup",
    publisher: "Poniard Press",
    credits: [["Role", "Cover design, layout design, typesetting, art direction"]],
    photo: "img/table/b12-years-a-slave.jpg",
    inside: [["img/inside/b12-years-a-slave-1.jpg", 724, 1000], ["img/inside/b12-years-a-slave-2.jpg", 1000, 690], ["img/inside/b12-years-a-slave-3.jpg", 1000, 690], ["img/inside/b12-years-a-slave-4.jpg", 1000, 690], ["img/inside/b12-years-a-slave-5.jpg", 1000, 690]]
  },
  {
    id: "canadianity",
    title: "Canadianity",
    by: "Jeremy Taggart, Jonathan Torrens",
    publisher: "HarperCollins Canada",
    credits: [["Role", "Layout design, typesetting"], ["Illustrations", "Jud Haynes"]],
    photo: "img/table/canadianity.jpg",
    inside: [["img/covers/canadianity.jpg", 300, 450], ["img/inside/canadianity-1.jpg", 1000, 750, "We wanted the design to be distinctly Canadian."], ["img/inside/canadianity-2.jpg", 1000, 750], ["img/inside/canadianity-3.jpg", 1000, 750], ["img/inside/canadianity-4.jpg", 1000, 750], ["img/inside/canadianity-5.jpg", 1000, 750]]
  },
  {
    id: "well-all-be-burnt-in-our-beds",
    title: "We'll All Be Burnt in Our Beds",
    by: "Joel Thomas Hynes",
    publisher: "HarperCollins Canada",
    credits: [["Role", "Layout design, typesetting"]],
    photo: "img/table/well-all-be-burnt-in-our-beds.jpg",
    inside: [["img/covers/well-all-be-burnt-in-our-beds.jpg", 287, 450], ["img/inside/well-all-be-burnt-in-our-beds-1.jpg", 1000, 773, "Simple and punchy."], ["img/inside/well-all-be-burnt-in-our-beds-2.jpg", 1000, 773, "Really simple."], ["img/inside/well-all-be-burnt-in-our-beds-3.jpg", 1000, 773], ["img/inside/well-all-be-burnt-in-our-beds-4.jpg", 1000, 773], ["img/inside/well-all-be-burnt-in-our-beds-5.jpg", 1000, 773]]
  },
  {
    id: "me-and-me",
    title: "Me and Me",
    by: "Alice Kuipers",
    publisher: "HarperCollins Canada",
    credits: [["Role", "Layout design, typesetting"]],
    photo: "img/table/me-and-me.jpg",
    inside: [["img/covers/me-and-me.jpg", 291, 450], ["img/inside/me-and-me-1.jpg", 1000, 773, "A YA book about converging timelines."], ["img/inside/me-and-me-2.jpg", 1000, 773, "We wanted to set the text messages apart; we originally had them in speech bubbles."]]
  },
  {
    id: "the-hard-way-out",
    title: "The Hard Way Out",
    by: "Dave Atwell, with Jerry Langton",
    publisher: "HarperCollins Canada",
    credits: [["Role", "Layout design, typesetting"]],
    photo: "img/table/the-hard-way-out.jpg",
    inside: [["img/covers/the-hard-way-out.jpg", 298, 450], ["img/inside/the-hard-way-out-1.jpg", 1000, 750, "About an ex–Hells Angel."], ["img/inside/the-hard-way-out-2.jpg", 1000, 750], ["img/inside/the-hard-way-out-3.jpg", 1000, 750]]
  },
  {
    id: "calling-the-shots",
    title: "Calling the Shots",
    by: "Kelly Hrudey, with Kirstie McLellan Day",
    publisher: "HarperCollins Canada",
    credits: [["Role", "Layout design, typesetting"]],
    photo: "img/table/calling-the-shots.jpg",
    inside: [["img/covers/calling-the-shots.jpg", 296, 450], ["img/inside/calling-the-shots-1.jpg", 1000, 750, "Simple and bold."], ["img/inside/calling-the-shots-2.jpg", 1000, 750]]
  },
  {
    id: "against-all-odds",
    title: "Against All Odds",
    by: "P.J. Naworynski",
    publisher: "HarperCollins Canada",
    credits: [["Role", "Layout design, typesetting"]],
    photo: "img/table/against-all-odds.jpg",
    inside: [["img/covers/against-all-odds.jpg", 299, 450], ["img/inside/against-all-odds-1.jpg", 1000, 750, "A beaut."], ["img/inside/against-all-odds-2.jpg", 1000, 750], ["img/inside/against-all-odds-3.jpg", 1000, 750], ["img/inside/against-all-odds-4.jpg", 1000, 750], ["img/inside/against-all-odds-5.jpg", 1000, 750]]
  },
  {
    id: "i-bificus",
    title: "I, Bificus",
    by: "Bif Naked",
    publisher: "HarperCollins Canada",
    credits: [["Role", "Layout design, typesetting"]],
    photo: "img/table/i-bificus.jpg",
    inside: [["img/covers/i-bificus.jpg", 300, 450], ["img/inside/i-bificus-1.jpg", 1000, 750, "Punk-rock sensibility."], ["img/inside/i-bificus-2.jpg", 1000, 750, "Kinda a DIY look."], ["img/inside/i-bificus-3.jpg", 1000, 750, "I really wanted to use Arial."], ["img/inside/i-bificus-4.jpg", 1000, 750], ["img/inside/i-bificus-5.jpg", 1000, 750]]
  },
  {
    id: "ceo-of-everything",
    title: "CEO of Everything",
    by: "Gail Vaz-Oxlade, Victoria Ryce",
    publisher: "HarperCollins Canada",
    credits: [["Role", "Layout design, typesetting"]],
    photo: "img/table/ceo-of-everything.jpg",
    inside: [["img/covers/ceo-of-everything.jpg", 290, 450], ["img/inside/ceo-of-everything-1.jpg", 1000, 773, "Designing on spec to match a series."], ["img/inside/ceo-of-everything-2.jpg", 1000, 773]]
  },
  {
    id: "truth-lies",
    title: "Truth & Lies",
    by: "Mark Bowden, Tracey Thomson",
    publisher: "HarperCollins Canada",
    credits: [["Role", "Layout design, typesetting"]],
    photo: "img/table/truth-lies.jpg",
    inside: [["img/covers/truth-lies.jpg", 300, 450], ["img/inside/truth-lies-1.jpg", 1000, 750, "Lengthy sidebars and long lists."], ["img/inside/truth-lies-2.jpg", 1000, 750], ["img/inside/truth-lies-3.jpg", 1000, 750]]
  },
  {
    id: "art-comic",
    title: "Art Comic",
    by: "Matthew Thurber",
    publisher: "Drawn & Quarterly",
    credits: [["Role", "Layout design, colouring, art direction"], ["Additional Colouring", "MJ Robinson"]],
    photo: "img/table/art-comic.jpg",
    inside: [["img/inside/art-comic-1.jpg", 1347, 1600], ["img/inside/art-comic-2.jpg", 1350, 1600], ["img/inside/art-comic-3.jpg", 1350, 1600], ["img/inside/art-comic-4.jpg", 1350, 1600], ["img/inside/art-comic-5.jpg", 1350, 1600], ["img/inside/art-comic-6.jpg", 1350, 1600]]
  },
  {
    id: "red-colored-elegy",
    title: "Red Colored Elegy",
    by: "Seiichi Hayashi",
    publisher: "Drawn & Quarterly",
    credits: [["Role", "Layout design"]],
    photo: "img/table/red-colored-elegy.jpg",
    inside: [["img/covers/red-colored-elegy.jpg", 331, 450], ["img/inside/red-colored-elegy-1.jpg", 1176, 1600], ["img/inside/red-colored-elegy-2.jpg", 1176, 1600], ["img/inside/red-colored-elegy-3.jpg", 1176, 1600], ["img/inside/red-colored-elegy-4.jpg", 1176, 1600], ["img/inside/red-colored-elegy-5.jpg", 1176, 1600]]
  },
  {
    id: "love-that-bunch",
    title: "Love that Bunch",
    by: "Aline Kominsky-Crumb",
    publisher: "Drawn & Quarterly",
    credits: [["Role", "Layout design, \"jacket\" design"], ["Cover Design/Illustration", "Aline Kominsky Crumb, R. Crumb"]],
    photo: "img/table/love-that-bunch.jpg",
    inside: [["img/inside/love-that-bunch-1.jpg", 1281, 1600], ["img/inside/love-that-bunch-2.jpg", 1200, 1600], ["img/inside/love-that-bunch-3.jpg", 1200, 1600], ["img/inside/love-that-bunch-4.jpg", 1200, 1600], ["img/inside/love-that-bunch-5.jpg", 1200, 1600], ["img/inside/love-that-bunch-6.jpg", 1200, 1600]]
  },
  {
    id: "it-dont-come-easy",
    title: "It Don't Come Easy",
    by: "Philippe Dupuy, Charles Berberian",
    publisher: "Drawn & Quarterly",
    credits: [["Role", "Cover Design, layout design"], ["Art Direction", "Tom Devlin"], ["Cover Illustration", "Dupuy & Berberian"]],
    photo: "img/table/it-dont-come-easy.jpg",
    inside: [["img/inside/it-dont-come-easy-1.jpg", 561, 750], ["img/inside/it-dont-come-easy-2.jpg", 563, 750], ["img/inside/it-dont-come-easy-3.jpg", 563, 750], ["img/inside/it-dont-come-easy-4.jpg", 563, 750], ["img/inside/it-dont-come-easy-5.jpg", 563, 750]]
  },
  {
    id: "escape-from-syria",
    title: "Escape from Syria",
    by: "Samya Kullab, Jackie Roche, Mike Freiheit",
    publisher: "Firefly Books",
    credits: [["Role", "Layout design, typesetting"], ["Illustration", "Jackie Roche"], ["Colours", "Mike Freiheit"]],
    photo: "img/table/escape-from-syria.jpg",
    inside: [["img/covers/escape-from-syria.jpg", 360, 450], ["img/inside/escape-from-syria-1.jpg", 900, 560], ["img/inside/escape-from-syria-2.jpg", 1000, 621], ["img/inside/escape-from-syria-3.jpg", 1000, 621]]
  },
  {
    id: "egon-schiele",
    title: "Egon Schiele",
    by: "Xavier Coste",
    publisher: "Firefly Books",
    credits: [["Role", "Layout design, typesetting, lettering (font)"]],
    photo: "img/table/egon-schiele.jpg",
    inside: [["img/covers/egon-schiele.jpg", 328, 450], ["img/inside/egon-schiele-1.jpg", 724, 500], ["img/inside/egon-schiele-2.jpg", 1000, 691], ["img/inside/egon-schiele-3.jpg", 1000, 691]]
  },
  {
    id: "robert-capa",
    title: "Robert Capa",
    by: "Florent Silloray",
    publisher: "Firefly Books",
    credits: [["Role", "Layout design, typesetting, lettering (font)"]],
    photo: "img/table/robert-capa.jpg",
    inside: [["img/covers/robert-capa.jpg", 328, 450], ["img/inside/robert-capa-1.jpg", 1000, 691], ["img/inside/robert-capa-2.jpg", 1000, 691]]
  },
  {
    id: "the-raftsmen",
    title: "The Raftsmen",
    by: "Ryan Barnett",
    publisher: "Firefly Books",
    credits: [["Role", "Lettering (font)"]],
    photo: "img/table/the-raftsmen.jpg",
    inside: [["img/covers/the-raftsmen.jpg", 353, 450], ["img/inside/the-raftsmen-1.jpg", 1000, 643], ["img/inside/the-raftsmen-2.jpg", 1000, 643]]
  }
];
