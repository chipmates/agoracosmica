// Harriet Tubman's words as Sarah H. Bradford recorded them: Scenes in the Life of Harriet Tubman (1869) and Harriet, the Moses of Her People (the file names no printing year).
// Generated from the research sources: regenerate it, never edit it by hand. Plain ESM, not
// TypeScript: the Node sitemap script imports the registry, which imports this.

/** The page's own path. Its crawl status follows the registry's flag. */
export const TUBMAN_PATH = '/figures/harriet-tubman/quotes';

/** Bradford's two books; each hash is of the file read. */
export const tubmanSources = {
  "scenes": {
    "title": "Sarah H. Bradford, Scenes in the Life of Harriet Tubman (Auburn: W. J. Moses, Printer, 1869)",
    "short": "Scenes in the Life of Harriet Tubman, 1869",
    "gutenbergEbook": 57821,
    "url": "https://www.gutenberg.org/ebooks/57821",
    "sha256": "899f9765339bfa02bd5979dcaef08fe41cf6e07c754093a068c699eb3dfb5aca"
  },
  "moses": {
    "title": "Sarah H. Bradford, Harriet, the Moses of Her People (the file names no printing year)",
    "short": "Harriet, the Moses of Her People",
    "gutenbergEbook": 9999,
    "url": "https://www.gutenberg.org/ebooks/9999",
    "sha256": "d148fb35dd6ced2e25753d9cdbc5901906ffb06479de5aff085aa0843fee19bd"
  }
};

/** Her lines in the order of the books. `page` is the printed page (1869 only);
 *  `cut` marks the one line shown without the sentence before it. */
export const tubmanLines = [
  {
    "id": "prayed",
    "book": "scenes",
    "page": 14,
    "label": "praying for her master",
    "text": "\"An' so,\" said she, \"I prayed all night long for master, till the first of March; an' all the time he was bringing people to look at me, an' trying to sell me.",
    "cut": false
  },
  {
    "id": "looked-at-my-hands",
    "book": "scenes",
    "page": 19,
    "label": "crossing into freedom",
    "text": "\"When I found I had crossed dat line,\" she said, \"I looked at my hands to see if I was de same pusson. There was such a glory ober ebery ting; de sun came like gold through the trees, and ober the fields, and I felt like I was in Heaben.\"",
    "cut": false
  },
  {
    "id": "stranger-1869",
    "book": "scenes",
    "page": 20,
    "label": "a stranger in a strange land",
    "text": "\"So it was with me,\" she said. \"I had crossed the line. I was free; but there was no one to welcome me to the land of freedom. I was a stranger in a strange land; and my home, after all, was down in Maryland; because my father, my mother, my brothers, and sisters, and friends were there. But I was free, and they should be free. I would make a home in the North and bring them there, God helping me.",
    "cut": false
  },
  {
    "id": "liberty-1869",
    "book": "scenes",
    "page": 21,
    "label": "liberty or death, first version",
    "text": "\"I started with this idea in my head, 'Dere's two things I've got a right to, and dese are, Death or Liberty – one or tother I mean to have. No one will take me back alive; I shall fight for my liberty, and when de time has come for me to go, de Lord will let dem kill me.\"",
    "cut": false
  },
  {
    "id": "go-on-or-die",
    "book": "scenes",
    "page": 25,
    "label": "when members of her party could not go on or wanted to turn back",
    "text": "said Harriet; \"Go on or die;\"",
    "cut": true
  },
  {
    "id": "liberty-later",
    "book": "moses",
    "page": null,
    "label": "liberty or death, second version",
    "text": "\"For,\" said she, \"I had reasoned dis out in my mind; there was one of two things I had a right to, liberty, or death; if I could not have one, I would have de oder; for no man should take me alive; I should fight for my liberty as long as my strength lasted, and when de time came for me to go, de Lord would let dem take me.\"",
    "cut": false
  },
  {
    "id": "stranger-later",
    "book": "moses",
    "page": null,
    "label": "a stranger in a strange land, second version",
    "text": "\"So it was wid me,\" said Harriet, \"I had crossed de line of which I had so long been dreaming. I was free; but dere was no one to welcome me to de land of freedom, I was a stranger in a strange land, and my home after all was down in de old cabin quarter, wid de ole folks, and my brudders and sisters. But to dis solemn resolution I came; I was free, and dey should be free also; I would make a home for dem in de North, and de Lord helping me, I would bring dem all dere.",
    "cut": false
  },
  {
    "id": "six-troubles",
    "book": "moses",
    "page": null,
    "label": "her prayer in danger",
    "text": "\"Oh, Lord! You've been wid me in six troubles, don't desert me in the seventh!\"",
    "cut": false
  },
  {
    "id": "never-lost-a-passenger",
    "book": "moses",
    "page": null,
    "label": "at a suffrage meeting in Rochester",
    "text": "\"Yes, ladies,\" said Harriet, \"I was de conductor ob de Underground Railroad for eight years, an' I can say what mos' conductors can't say – I nebber run my train off de track an' I nebber los' a passenger.\"",
    "cut": false
  }
];
