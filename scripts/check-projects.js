import projects from "../src/data/projects.js";

async function fetchReadme(link) {
    const repo = new URL(link).pathname.slice(1); // "ägare/repo"

    const response = await fetch(`https://api.github.com/repos/${repo}/readme`, {
        headers: { Accept: "application/vnd.github.raw+json" },
    });
    if (!response.ok) throw new Error(`${repo}: GitHub answered ${response.status}`);

    return response.text();
}

for (const project of projects) {
    if (!project.link) continue;
    const readme = await fetchReadme(project.link);

    console.log(`\n=== ${project.title.sv}`);
    console.log(project.description.sv);
    console.log("--- README");
    console.log(readme.slice(0, 500));
}