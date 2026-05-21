export const ANIMAL_TYPE_VALUES = [
  "Dog",
  "Cat",
  "Bird",
  "Reptile",
  "Wildlife",
  "Cattle",
  "Other",
] as const;

export type AnimalType = (typeof ANIMAL_TYPE_VALUES)[number];

export const ANIMAL_TYPE_LABELS: Record<AnimalType, string> = {
  Dog: "Dog",
  Cat: "Cat",
  Bird: "Bird",
  Reptile: "Reptile (snake, lizard, turtle)",
  Wildlife: "Wildlife (monkey, deer, fox, etc.)",
  Cattle: "Cattle (cow, goat, horse)",
  Other: "Other",
};
