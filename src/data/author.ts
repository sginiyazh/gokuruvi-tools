// The site's author and maintainer, shown on guides and the About page.
export const author = {
  name: "Sathish Ramalingam",
  initials: "SR",
  role: "Linux & VMware infrastructure engineer",
  experience: "15+ years",
  bio: "Sathish has more than 15 years of hands-on experience running Red Hat Enterprise Linux and VMware vSphere infrastructure in production. He builds Gokuruvi Tools to share the commands, checklists and troubleshooting steps he uses every day.",
  linkedin: "https://www.linkedin.com/in/sathish-ramalingam-126b31134/",
  about: "/about/",
};

// schema.org Person, for the guides' structured data.
export const authorSchema = {
  "@type": "Person",
  name: author.name,
  jobTitle: author.role,
  url: "https://www.gokuruvi.com/about/",
  sameAs: [author.linkedin],
};
