import { profile, results, jobs, skills, education, projects, answers } from "./profile";

const experience = jobs
  .map((j) => `### ${j.title}${j.company ? `, ${j.company}` : ""}\n${j.dates}\n\n${j.points.map((p) => `- ${p}`).join("\n")}`)
  .join("\n\n");

export const resumeMarkdown = `# ${profile.name}

${profile.title}
${profile.city}, ${profile.region}
${profile.available ? "Status: available for hire\n" : ""}
- Email: ${profile.email}
- LinkedIn: ${profile.linkedin}
- GitHub: ${profile.github}

${profile.summary}

## Experience

${experience}

## Skills

${skills.map((s) => `- ${s.area}: ${s.items.join(", ")}`).join("\n")}
- Languages: English and Spanish

## Education

${education.map((e) => `- ${e.degree}, ${e.school}, ${e.dates}`).join("\n")}
`;

export const llmsText = (site: URL) => `# ${profile.name}

> ${profile.title} in Miami, Florida. ${profile.available ? "Available for hire. " : ""}${profile.summary}

## Pages

- [Portfolio](${site.href}): results, experience, projects and a working CRM demo
- [Resume](${new URL("/resume/", site).href}): full work history
- [Resume in Markdown](${new URL("/resume.md", site).href}): the same resume as plain text

## Quick answers

${answers.map((a) => `- ${a.q} ${a.a}`).join("\n")}

## Results

${results.map((r) => `- ${r.figure}: ${r.text}`).join("\n")}

## Projects

${projects.map((p) => `- ${p.live || p.code ? `[${p.name}](${p.live ?? p.code})` : p.name}: ${p.text} Built with ${p.stack.join(", ")}.`).join("\n")}

## Contact

- Email: ${profile.email}
- [LinkedIn](${profile.linkedin})
- [GitHub](${profile.github})
`;
