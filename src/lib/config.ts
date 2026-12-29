// Suggest and report links use the form when it is set, else an email. Both empty: the links are hidden.
export const SUGGEST_FORM_URL: string = "https://docs.google.com/forms/d/e/1FAIpQLSdmm3L2qSa_54JUXVIA7qRxjiRvXUDmey_bYzLjRbJ2B35aDQ/viewform";
export const CONTACT_EMAIL: string = "";
export const SITE_URL = "https://alreadyyours.vercel.app";
export const PORTFOLIO_URL = "https://bayroncruz.vercel.app";

export const REPO_URL = "https://github.com/ettubayron-prog/already-yours";

export const isRealUrl = (u: string): boolean => u.startsWith("https://");

// entry.825795380 is the form's "Which perk is this about?" question.
export const suggestHref = (form: string, email: string, subject: string, about?: string): string => {
  if (isRealUrl(form)) return about ? `${form}?usp=pp_url&entry.825795380=${encodeURIComponent(about)}` : form;
  return email ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : "";
};
