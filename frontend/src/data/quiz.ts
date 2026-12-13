export type QuizQuestion = {
  question: string;
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
};

export const QUIZ: QuizQuestion[] = [
  {
    question:
      "It was the silent witness to every turning point of the town's history, from its inauguration in 1892 up to the infamous Bataan Death March.",
    choices: ["Train station of San Fernando", "San Fernando old train", "Old train station", "San Fernando Train Station"],
    answer: 3,
  },
  {
    question: "He was the one who designed the San Fernando Train Station.",
    choices: ["Tomas Fernandez Arguelez", "Tomas Fernandez Arguellez", "Fernandez Tomas Arguellez", "Arguellez Tomas Fernandez"],
    answer: 1,
  },
  {
    question: "When was the San Fernando Train Station opened?",
    choices: ["February 23, 1892", "February 23, 1893", "February 23, 1982", "February 23, 1928"],
    answer: 0,
  },
  {
    question: "In 1892, San Fernando Train Station was entitled as one of the revenues in Manila. What was its rank?",
    choices: ["First rank", "Second rank", "Third rank", "None of the above"],
    answer: 1,
  },
  {
    question: "When did Dr. Jose Rizal stop in San Fernando to recruit members for La Liga Filipina?",
    choices: ["June 27, 1892", "June 27, 1893", "June 27, 1829", "None of the above"],
    answer: 0,
  },
  {
    question: "He is one of the Ten Outstanding Young Persons of the World in 2006, an award-winning sculptor.",
    choices: ["Juan Sajid Imaw", "Juan Sajid Imao", "Juan Sajid Imo", "Juan Sanid Imao"],
    answer: 1,
  },
  {
    question:
      "This was mentioned in Rizal's Reminiscences and Travels and was written in full detail in the book of Rafaelita Hilario Soriano entitled…",
    choices: ["Shaft of Light", "Shaft of the Light", "Light of Shaft", "None of the above"],
    answer: 0,
  },
  {
    question: "The first train that goes to Pampanga from Quezon City.",
    choices: ["MRT4", "MRT1", "MRT2", "MRT3"],
    answer: 3,
  },
  {
    question: "San Fernando Train Station was operated by…",
    choices: ["National Raylways Philippine", "National Railways Philippine", "Philippine National Rayway", "Philippine National Railways"],
    answer: 3,
  },
];
