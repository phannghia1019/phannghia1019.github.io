const themeToggle = document.querySelector(".theme-toggle");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (themeToggle) {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  }

  const syncThemeControl = () => {
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  };

  syncThemeControl();
  themeToggle.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-theme");
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    syncThemeControl();
  });
}

const repoGrid = document.querySelector("#repo-grid");
const repoStatus = document.querySelector("#repo-status");

if (repoGrid && repoStatus) {
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);

  const formatDate = (date) => new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));

  const renderRepositories = async () => {
    try {
      const response = await fetch("https://api.github.com/users/phannghia1019/repos?sort=pushed&direction=desc&per_page=100&type=owner", {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!response.ok) {
        throw new Error(`GitHub returned ${response.status}`);
      }

      const allRepos = await response.json();
      if (!Array.isArray(allRepos)) {
        throw new Error("GitHub returned an unexpected repository list");
      }

      const repos = allRepos
        .filter((repo) => !repo.fork && !repo.archived && repo.name !== "phannghia1019.github.io")
        .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
      const recentRepos = repos.slice(0, 6);
      const languages = repos.reduce((counts, repo) => {
        if (repo.language) counts[repo.language] = (counts[repo.language] || 0) + 1;
        return counts;
      }, {});
      const topLanguage = Object.entries(languages).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
      const latestPush = repos[0]?.pushed_at;

      document.querySelector("#repo-count").textContent = repos.length;
      document.querySelector("#top-language").textContent = topLanguage;
      document.querySelector("#latest-update").textContent = latestPush ? formatDate(latestPush) : "—";

      if (recentRepos.length === 0) {
        repoGrid.innerHTML = "<p class=\"repo-empty\">No public repositories to show just yet.</p>";
        repoStatus.textContent = "Showing public repositories from GitHub.";
        return;
      }

      repoGrid.innerHTML = recentRepos.map((repo) => {
        const name = escapeHtml(repo.name);
        const description = escapeHtml(repo.description || `${repo.language || "Open-source"} project — updated as the work evolves.`);
        const language = repo.language ? escapeHtml(repo.language) : "Project";
        const pushed = formatDate(repo.pushed_at);
        const url = escapeHtml(repo.html_url);
        return `<a class="repo-card" href="${url}" target="_blank" rel="noreferrer">
          <div class="repo-card-top"><span class="repo-language"><span class="language-dot"></span>${language}</span><span class="repo-stars">★ ${repo.stargazers_count}</span></div>
          <h3 class="repo-name">${name}</h3>
          <p class="repo-description">${description}</p>
          <div class="repo-card-meta"><span>PUSHED ${pushed.toUpperCase()}</span><span class="repo-arrow" aria-hidden="true">↗</span></div>
        </a>`;
      }).join("");
      repoStatus.textContent = `Showing ${recentRepos.length} of ${repos.length} public repositories, sorted by latest push.`;
    } catch (error) {
      console.error("Unable to load public GitHub repositories:", error);
      repoGrid.innerHTML = "<p class=\"repo-empty\">Couldn’t load live projects right now.</p>";
      repoStatus.innerHTML = 'You can still <a href="https://github.com/phannghia1019?tab=repositories" target="_blank" rel="noreferrer">browse all repositories on GitHub ↗</a>.';
    } finally {
      repoGrid.setAttribute("aria-busy", "false");
    }
  };

  renderRepositories();
}
