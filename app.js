// Lists public, non-fork repositories from GitHub, newest first.
const USER = "rvskishore28";
const HIDDEN = new Set([USER.toLowerCase(), `${USER}.github.io`.toLowerCase()]);

function card(repo) {
  const li = document.createElement("li");
  li.className = "card";

  const link = document.createElement("a");
  link.href = repo.homepage || repo.html_url;
  link.textContent = repo.name;
  li.appendChild(link);

  const desc = document.createElement("p");
  desc.textContent = repo.description || "No description yet.";
  li.appendChild(desc);

  const meta = document.createElement("span");
  meta.className = "meta";
  const updated = new Date(repo.pushed_at).toLocaleDateString(undefined, { year: "numeric", month: "short" });
  meta.textContent = [repo.language, `Updated ${updated}`].filter(Boolean).join(" · ");
  li.appendChild(meta);

  return li;
}

function message(list, text) {
  const li = document.createElement("li");
  li.className = "card empty";
  li.textContent = text;
  list.replaceChildren(li);
}

async function loadProjects() {
  const list = document.getElementById("projects");
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=100`);
    if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
    const repos = (await res.json()).filter(
      (r) => !r.fork && !r.archived && !HIDDEN.has(r.name.toLowerCase())
    );
    if (repos.length === 0) {
      message(list, "New projects are on the way.");
      return;
    }
    list.replaceChildren(...repos.map(card));
  } catch {
    message(list, "Couldn't load projects right now — see my GitHub profile instead.");
  }
}

document.getElementById("year").textContent = String(new Date().getFullYear());
loadProjects();
