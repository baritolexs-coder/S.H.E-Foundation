export type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "number" | "textarea" | "select" | "checks" | "consent" | "url"; options?: string[]; required?: boolean; help?: string; hidden?: boolean };
export type FormDef = { prefix: string; title: string; submit: string; done: string; steps: { title: string; fields: Field[] }[] };

const PEOPLE: Field[] = [
  { name: "name", label: "Full name", required: true },
  { name: "email", label: "Email address", type: "email", required: true },
  { name: "phone", label: "Phone or WhatsApp number", type: "tel", required: true },
];
const consent = (label: string): Field => ({ name: "consent", label, type: "consent", required: true });

export const FORMS: Record<string, FormDef> = {
  volunteer: { prefix: "VOL", title: "Volunteer application", submit: "Send my application", done: "Thank you for raising your hand. Our team will read your application.",
    steps: [
      { title: "About you", fields: [...PEOPLE, { name: "age", label: "Age bracket", type: "select", required: true, options: ["18–24", "25–34", "35–44", "45 and above"], help: "Under 18? Please ask a parent or guardian to contact us for you instead of filling this in." }, { name: "country", label: "Country", required: true }, { name: "city", label: "State or city", required: true }] },
      { title: "Your strengths", fields: [{ name: "background", label: "Education or professional background", type: "textarea", required: true }, { name: "skills", label: "Skills", type: "textarea", required: true }, { name: "interests", label: "Areas of interest", type: "checks", required: true, options: ["SHE LEARNS", "HERCARE", "SHE SPEAKS", "SHE THRIVES", "SHE LEADS", "Media and design", "Fundraising", "Administration"] }] },
      { title: "Your time", fields: [{ name: "arrangement", label: "How would you like to volunteer?", type: "select", required: true, options: ["Remote", "In person", "Both"] }, { name: "availability", label: "Availability", required: true, help: "For example: weekends, four hours a week" }, { name: "experience", label: "Previous volunteering", type: "textarea" }] },
      { title: "Why you", fields: [{ name: "motivation", label: "Why do you want to join?", type: "textarea", required: true }, { name: "extra", label: "Anything else we should know?", type: "textarea" }, consent("I agree to the volunteer code of conduct in the Safeguarding Policy and to the Privacy Policy.")] },
    ] },
  partner: { prefix: "PAR", title: "Partnership enquiry", submit: "Send enquiry", done: "Thank you. We will review your enquiry and get back to you.",
    steps: [
      { title: "Your organisation", fields: [{ name: "kind", label: "I am a", type: "select", required: true, options: ["Corporate organisation", "NGO or foundation", "Educational institution", "Healthcare organisation", "Individual professional", "Grantmaker", "Media organisation", "Other"] }, { name: "organisation", label: "Organisation name", required: true }, { name: "website", label: "Website", type: "url" }, ...PEOPLE] },
      { title: "The partnership", fields: [{ name: "wants", label: "I would like to", type: "checks", required: true, options: ["Sponsor a project", "Fund an initiative", "Provide resources", "Collaborate on an outreach", "Discuss a long-term partnership"] }, { name: "proposal", label: "What do you have in mind?", type: "textarea", required: true }, { name: "resources", label: "Resources you can offer", type: "textarea" }, { name: "extra", label: "Anything else", type: "textarea" }, consent("I agree to the Privacy Policy.")] },
    ] },
  propose: { prefix: "PRJ", title: "Propose a project", submit: "Send proposal", done: "Thank you for thinking of your community. We will study the proposal. Sending one does not guarantee we can take it on.",
    steps: [
      { title: "You", fields: PEOPLE },
      { title: "The community", fields: [{ name: "project", label: "Project name", required: true }, { name: "location", label: "Proposed location", required: true }, { name: "community", label: "Community", required: true }, { name: "beneficiaries", label: "Who would benefit?", required: true }, { name: "problem", label: "What problem are you addressing?", type: "textarea", required: true }] },
      { title: "The plan", fields: [{ name: "solution", label: "Proposed solution", type: "textarea", required: true }, { name: "activities", label: "Activities", type: "textarea", required: true }, { name: "budget", label: "Estimated budget (₦)", type: "number" }, { name: "resources", label: "Resources needed", type: "textarea" }, { name: "partners", label: "Possible collaborators", type: "textarea" }, { name: "documents", label: "Link to supporting documents", type: "url", help: "A Google Drive or similar link. Please leave out anything that identifies a child or a survivor." }, consent("I agree to the Privacy Policy.")] },
    ] },
  donate: { prefix: "GIV", title: "Pledge your support", submit: "Send my pledge", done: "Thank you. Nothing has been charged. We will contact you about how to give.",
    steps: [{ title: "Your gift", fields: [{ name: "frequency", label: "How often?", type: "select", required: true, options: ["One time", "Monthly"] }, { name: "amount", label: "Amount (₦)", type: "number", required: true }, { name: "gift", label: "Gift chosen", hidden: true }, { name: "campaign", label: "Where should it go?", type: "select", required: true, options: ["Where it is needed most", "HERCARE", "SHE LEARNS", "SHE SPEAKS", "SHE THRIVES", "SHE LEADS"] }, ...PEOPLE.slice(0, 2), { name: "anonymous", label: "Keep my name off any public list", type: "checks", options: ["Give anonymously"] }, consent("I agree to the Privacy Policy and to be contacted about this pledge.")] }] },
  rsvp: { prefix: "EVT", title: "Outreach sign-up", submit: "Count me in", done: "You are on the list. We will send you the details.",
    steps: [{ title: "Join", fields: [{ name: "event", label: "Outreach", required: true, hidden: true }, ...PEOPLE, consent("I am 18 or older and agree to the Privacy Policy and to be contacted about this outreach.")] }] },
  contact: { prefix: "MSG", title: "Send a message", submit: "Send message", done: "Your message has reached us.",
    steps: [{ title: "Message", fields: [...PEOPLE.slice(0, 2), { name: "subject", label: "Subject", required: true }, { name: "message", label: "Message", type: "textarea", required: true, help: "Please do not include sensitive personal or medical details here." }, consent("I agree to the Privacy Policy.")] }] },
  newsletter: { prefix: "NEW", title: "Newsletter", submit: "Subscribe", done: "You are on the list.",
    steps: [{ title: "Subscribe", fields: [{ name: "email", label: "Email address", type: "email", required: true }, consent("Email me S.H.E news. I can unsubscribe at any time.")] }] },
};

export function check(f: Field, v: unknown): string {
  const s = Array.isArray(v) ? v.join(", ") : String(v ?? "").trim();
  if (f.required && !s) return f.type === "consent" ? "Please tick this box to continue." : "Please fill this in.";
  if (!s) return "";
  if (s.length > 3000) return "Please keep this under 3,000 characters.";
  if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return "That email address does not look right.";
  if (f.type === "tel" && !/^\+?[\d\s()-]{7,20}$/.test(s)) return "That phone number does not look right.";
  if (f.type === "number" && !(Number(s) > 0)) return "Enter a number above zero.";
  if (f.type === "url" && !/^https?:\/\/\S+\.\S+$/.test(s)) return "Start the link with https://";
  if (f.type === "select" && !f.options!.includes(s)) return "Choose one of the options.";
  return "";
}
