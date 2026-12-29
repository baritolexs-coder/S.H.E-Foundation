// Every picture on the website. The team dashboard lists these so each one can be changed.
export const BUCKET = "site-photos";
const pillars = [["she-learns", "SHE LEARNS"], ["hercare", "HERCARE"], ["she-speaks", "SHE SPEAKS"], ["she-thrives", "SHE THRIVES"], ["she-leads", "SHE LEADS"]];
export const PHOTO_GROUPS: [string, [string, string][]][] = [
  ["Home page", [["home-support", "Support"], ["home-heal", "Heal"], ["home-empower", "Empower"], ["featured", "Next project"]]],
  ["Top of each page", [["about", "About us"], ["work", "Our work"], ["volunteer", "Volunteer"], ["membership", "Membership"], ["donate", "Donate"], ["partner", "Partner"], ["propose", "Propose a project"], ["stories", "Stories"]]],
  ["Five pillars (home cards and pillar pages)", pillars as [string, string][]],
  ["Pillar galleries", pillars.flatMap(([s, n]) => [1, 2, 3].map((i) => [`${s}-${i}`, `${n} ${i}`] as [string, string]))],
  ["Outreach gallery", [1, 2, 3, 4, 5, 6].map((i) => [`outreach-${i}`, `Outreach ${i}`] as [string, string])],
  ["Leadership", [["leader-1", "Founder"], ["leader-2", "Executive team"], ["leader-3", "Advisers"]]],
];
