export type Pillar = { slug: string; name: string; theme: string; line: string; about: string; goals: string[]; who: string; activities: string[]; join: string };

export const PILLARS: Pillar[] = [
  { slug: "she-learns", name: "SHE LEARNS", theme: "Education & Opportunities", line: "Open the next door.",
    about: "A girl cannot choose a path she has never heard of. SHE LEARNS puts information, mentors and practical skills within reach, from the classroom to a first career.",
    goals: ["Make scholarships and training easier to find", "Connect learners with women who have walked the road", "Build confidence with digital tools"],
    who: "Secondary school girls, university students and young women starting work.",
    activities: ["School visits and career days", "Scholarship information sessions", "Mentorship", "Digital literacy classes"], join: "Teach a session, mentor a student or share an opportunity." },
  { slug: "hercare", name: "HERCARE", theme: "Health & Wellbeing", line: "Care without shame.",
    about: "No girl should miss school or hide because of her period. HERCARE pairs supplies with honest, age-appropriate health education.",
    goals: ["Widen access to period products", "Share accurate health information", "Make room to talk about mental wellbeing"],
    who: "Girls, students and women in underserved communities.",
    activities: ["Period care drives", "Hygiene kits", "Reproductive health education with qualified people", "Wellbeing sessions"], join: "Donate supplies, support a kit drive or volunteer your health expertise." },
  { slug: "she-speaks", name: "SHE SPEAKS", theme: "Safety, Protection & Advocacy", line: "Her safety is not up for debate.",
    about: "SHE SPEAKS raises awareness of harassment and gender-based violence, teaches consent and helps people find qualified support.",
    goals: ["Help women recognise abuse and know their options", "Teach consent and online safety", "Point people to trained referral services"],
    who: "Young people, students, women and the adults around them.",
    activities: ["Awareness campaigns", "Consent and online safety sessions", "Anti-harassment advocacy", "Referral information"], join: "Partner as a referral service, legal professional or counsellor." },
  { slug: "she-thrives", name: "SHE THRIVES", theme: "Economic Empowerment", line: "Her own money, her own choices.",
    about: "Income gives a woman room to decide. SHE THRIVES builds business, money and work skills, and gives women-owned businesses a stage.",
    goals: ["Strengthen financial literacy", "Improve employability", "Help women-owned businesses be seen"],
    who: "Female entrepreneurs, job seekers and women learning a trade.",
    activities: ["Business training", "Financial literacy", "Vocational skills", "Women-owned business showcases"], join: "Sponsor a training, offer internships or buy from women." },
  { slug: "she-leads", name: "SHE LEADS", theme: "Leadership & Representation", line: "A seat, and a voice at it.",
    about: "Leadership is practised, not handed out. SHE LEADS gives young women a place to speak, organise and be taken seriously.",
    goals: ["Grow confidence and public speaking", "Create mentorship circles", "Widen women's representation"],
    who: "Students, young professionals and emerging community leaders.",
    activities: ["Leadership workshops", "Mentorship circles", "Public speaking practice", "Young women's forums"], join: "Speak, mentor or host a circle." },
];

export const INITIATIVES = [
  { name: "HerCare Outreach", pillar: "hercare", quarter: "Q2 2027", text: "Menstrual products, essential toiletries and accurate health education, with schools and health partners." },
  { name: "S.H.E Mentorship Circle", pillar: "she-leads", quarter: "Q2 2027", text: "Young women paired with professionals and entrepreneurs, online so distance is no barrier." },
  { name: "Project Her Future", pillar: "she-learns", quarter: "Q2 2027", text: "School and community sessions on confidence, careers, personal safety and opportunity." },
  { name: "Safe Spaces, Strong Voices", pillar: "she-speaks", quarter: "Q2 2027", text: "Campaigns on consent, harassment and online safety, supported by qualified referral partners." },
  { name: "The SHE Opportunity Project", pillar: "she-thrives", quarter: "Q3 2027", text: "Routes into internships, training, business resources, scholarships and networks." },
  { name: "S.H.E Global Summit", pillar: "she-leads", quarter: "Long term", text: "A future gathering of women, organisations and policymakers, built up through smaller forums first." },
];

export const ROADMAP = [
  { q: "Jan – Mar 2027", title: "Foundation", items: ["Governance and safeguarding policies", "Volunteer and partner sign-up", "First awareness campaign", "School and community conversations"] },
  { q: "Apr – Jun 2027", title: "Show up", items: ["First HerCare Outreach", "Mentorship Circle opens", "School education project", "First quarterly report"] },
  { q: "Jul – Sep 2027", title: "Reach further", items: ["SHE Opportunity Project", "NGO and institution partnerships", "Skills programme", "Virtual international conversation"] },
  { q: "Oct – Dec 2027", title: "Take stock", items: ["Annual forum", "Fundraising campaign", "Annual impact report", "2028 plan"] },
];

export const VALUES = [
  ["Dignity", "Every woman and girl is met with respect, whatever her story."],
  ["Honesty", "We report what we did, not what sounds impressive."],
  ["Safety", "Protecting people comes before publicity."],
  ["Inclusion", "Different backgrounds, communities and abilities belong here."],
  ["Ambition", "Start local, and build well enough to reach further."],
];

// Add real, verified entries here. While a list is empty the site says so.
export const STATS: { label: string; value: string }[] = [
  { label: "Women and girls reached", value: "" }, { label: "Community projects", value: "" },
  { label: "Active volunteers", value: "" }, { label: "Partners", value: "" },
];
export type Post = { title: string; category: string; date: string; summary: string; link?: string };
export const JOURNAL: Post[] = [];
export const OPPORTUNITIES: Post[] = [];
export const REPORTS: Post[] = [];
export const PROJECTS_DONE: Post[] = [{ title: "Our first outreach", category: "Outreach", date: "2026", summary: "The S.H.E team went out together for our first outreach programme. Support, Heal, Empower, on the field." }];
export const NEWS: Post[] = [];
