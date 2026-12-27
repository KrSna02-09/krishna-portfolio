/**
 * =========================================================================
 * PORTFOLIO_DATA
 * Edit this single object to customize your entire portfolio (Terminal,
 * Recruiter GUI, Project Modals, and Printable Resume).
 * =========================================================================
 */
const PORTFOLIO_DATA = {
  name: "Krishna Singh",
  headline: "Cloud & DevOps Engineer | Python & Automation",
  location: "Mumbai, India",
  availability: "Open to Cloud & DevOps, Python Automation & Junior QA roles",
  bio: "Detail-oriented Cloud & DevOps Engineer with a strong foundation in cloud administration, Python scripting, and automation. Passionate about building reliable infrastructure, hardening systems, and sharing practical DevOps knowledge through 'Learn DevOps'.",
  socials: {
    creatorHandle: "@devops_with_noob",
    email: "krishna02092004@gmail.com",
    github: "https://github.com/KrSna02-09",
    linkedin: "https://www.linkedin.com/in/krishna-singh-46a210258/",
    instagram: "https://instagram.com/devops_with_noob"
  },
  skills: {
    "QA & Testing": [
      "Manual Testing",
      "SDLC / STLC",
      "Test Case Design",
      "Jira",
      "REST API Testing (Postman, json-server)",
      "Playwright"
    ],
    "Programming & Data": [
      "Python",
      "SQL",
      "JSON",
      "REST APIs",
      "Git"
    ],
    "Linux, Cloud & Networking": [
      "Linux Administration (SSH, chmod, user management)",
      "AWS EC2",
      "OSI & TCP/IP",
      "CIDR Subnetting",
      "DNS",
      "HTTP/HTTPS",
      "NAT & Firewalls"
    ]
  },
  projects: [
    {
      id: "expense-tracker-cli",
      name: "expense-tracker-cli",
      title: "Python CLI Expense Tracker",
      type: "Python CLI Application",
      permissions: "drwxr-xr-x",
      size: "4.2K",
      date: "Nov 2026",
      summary: "Python CLI Expense Tracker featuring ID-based record updates, safe deletion with missing-ID handling, and category-level spending analytics.",
      highlights: [
        "Implemented clean CRUD workflows with unique ID tracking and structured JSON/file persistence.",
        "Built defensive error handling for missing IDs, invalid inputs, and edge-case deletions.",
        "Added category-level spending summaries and monthly analytics directly in the terminal."
      ],
      stack: ["Python", "CLI", "JSON", "Error Handling", "Git"],
      link: "https://github.com/KrSna02-09/expense-tracker-cli"
    },
    {
      id: "api-testing-suite",
      name: "api-testing-suite",
      title: "End-to-End REST API Testing Suite",
      type: "QA Automation Framework",
      permissions: "drwxr-xr-x",
      size: "6.8K",
      date: "Oct 2026",
      summary: "End-to-end REST API testing framework built with Postman collections and a local Node/json-server mock backend for automated status, schema, and edge-case validation.",
      highlights: [
        "Designed reusable Postman collections covering GET, POST, PUT, PATCH, and DELETE endpoints.",
        "Configured a local Node/json-server mock backend for deterministic, repeatable test runs.",
        "Automated HTTP status code assertions, JSON schema checks, and negative edge-case tests."
      ],
      stack: ["Postman", "REST APIs", "json-server", "JavaScript Tests", "QA"],
      link: "https://github.com/KrSna02-09/api-testing-suite"
    },
    {
      id: "web-ui-automation",
      name: "web-ui-automation",
      title: "Web UI Automation Framework",
      type: "Playwright & Selenium Suite",
      permissions: "drwxr-xr-x",
      size: "7.5K",
      date: "Nov 2026",
      summary: "Cross-browser Web UI automation framework using Playwright and Selenium with Page Object Model (POM) architecture for resilient regression testing.",
      highlights: [
        "Implemented Page Object Model (POM) for maintainable, reusable test scripts across login, search, and checkout flows.",
        "Configured headless execution, automatic screenshot capture on failure, and structured test reports.",
        "Reduced manual regression testing time by automating high-priority smoke and sanity test cases."
      ],
      stack: ["Playwright", "Selenium", "Python", "POM", "QA Automation"],
      link: "https://github.com/KrSna02-09/web-ui-automation"
    },
    {
      id: "aws-linux-infra-lab",
      name: "aws-linux-infra-lab",
      title: "AWS EC2 & Linux Administration Lab",
      type: "Cloud & Networking Lab",
      permissions: "drwxr-xr-x",
      size: "5.4K",
      date: "Sep 2026",
      summary: "Hands-on AWS EC2 Linux administration lab covering SSH key-based hardening, Linux user/permission management, CIDR subnet planning, and firewall rule configuration.",
      highlights: [
        "Provisioned and secured AWS EC2 Linux instances with SSH key-based authentication and hardened configs.",
        "Managed Linux users, groups, and granular file permissions (chmod/chown) following least-privilege principles.",
        "Planned CIDR subnets and configured inbound/outbound firewall & Security Group rules."
      ],
      stack: ["AWS EC2", "Linux", "SSH", "CIDR Subnetting", "Firewalls"],
      link: "https://github.com/KrSna02-09/aws-linux-infra-lab"
    },
    {
      id: "learn-devops",
      name: "learn-devops",
      title: "Learn DevOps — Technical Content Hub",
      type: "Creator & Technical Guides",
      permissions: "drwxr-xr-x",
      size: "8.1K",
      date: "Dec 2026",
      summary: "Technical content & visual explainer hub ('Learn DevOps') breaking down networking fundamentals, Linux commands, and QA-to-DevOps workflows for beginners.",
      highlights: [
        "Created visual cheat sheets for OSI/TCP-IP layers, DNS resolution, HTTP/HTTPS, and NAT.",
        "Published beginner-friendly Linux command guides and hands-on terminal exercises.",
        "Documented actionable roadmaps for QA engineers transitioning into DevOps & Cloud roles."
      ],
      stack: ["Technical Writing", "Linux", "Networking", "DevOps", "Community"],
      link: "https://instagram.com/devops_with_noob"
    }
  ]
};

// =========================================================================
// BLOG DATA & LOCALSTORAGE PERSISTENCE
// =========================================================================
const BLOG_STORAGE_KEY = "krishna_portfolio_blogs_v1";
const THEME_STORAGE_KEY = "krishna_portfolio_theme_v1";
const ADMIN_SESSION_KEY = "krishna_portfolio_admin_v1";
// Change this passcode to your own private secret before deploying
const ADMIN_PASSCODE = "krishna@2026";
const FENCE = String.fromCharCode(96).repeat(3);

let isAdmin = false;

const STARTER_BLOGS = [
  {
    id: "starter-1",
    slug: "cidr-subnetting-guide",
    title: "Understanding CIDR Subnetting (/24 to /28) Without Losing Your Mind",
    date: "2026-12-10",
    tags: ["Networking", "DevOps"],
    content: `When setting up AWS VPCs or Linux firewall rules, CIDR notation shows up everywhere. Here is the fastest mental model I use to calculate subnet sizes.

## The Magic Formula
An IPv4 address has **32 bits**. The number after the slash (e.g., \`/24\`) tells you how many bits are locked for the **network**. The remaining bits are for **hosts**:

${FENCE}text
Total IPs   = 2^(32 - prefix)
Usable IPs  = Total IPs - 2  (minus Network ID & Broadcast)
${FENCE}

## Quick Reference (/24 to /28)
- **/24** -> 256 total IPs (254 usable) — Subnet Mask \`255.255.255.0\`
- **/25** -> 128 total IPs (126 usable) — Subnet Mask \`255.255.255.128\`
- **/26** -> 64 total IPs (62 usable) — Subnet Mask \`255.255.255.192\`
- **/27** -> 32 total IPs (30 usable) — Subnet Mask \`255.255.255.224\`
- **/28** -> 16 total IPs (14 usable) — Subnet Mask \`255.255.255.240\`

## AWS Tip
Remember that AWS reserves **5 IP addresses** per subnet (not just 2), so a \`/28\` subnet in an AWS VPC gives you **11 usable IPs**.`
  },
  {
    id: "starter-2",
    slug: "mocking-apis-json-server",
    title: "Mocking REST APIs Locally with json-server & Postman",
    date: "2026-12-14",
    tags: ["QA", "API Testing"],
    content: `Waiting for backend endpoints to be ready shouldn't block QA from writing API test suites. Using **json-server**, you can spin up a full fake REST API in 30 seconds.

## 1. Create a Sample db.json
${FENCE}json
{
  "expenses": [
    { "id": 1, "category": "Cloud", "amount": 1200 },
    { "id": 2, "category": "Books", "amount": 450 }
  ]
}
${FENCE}

## 2. Start the Mock Server
${FENCE}bash
npx json-server --watch db.json --port 3000
${FENCE}

## 3. Validate in Postman
Now you can run full **CRUD** tests against \`http://localhost:3000/expenses\`:
- **GET /expenses** -> Assert \`200 OK\` and array length.
- **POST /expenses** -> Assert \`201 Created\` and verify schema.
- **DELETE /expenses/999** -> Assert \`404 Not Found\` for negative testing.`
  },
  {
    id: "starter-3",
    slug: "ec2-ssh-chmod-essentials",
    title: "Securing an AWS EC2 Linux Instance: SSH Keys & chmod Essentials",
    date: "2026-12-18",
    tags: ["AWS", "Linux"],
    content: `The first time you connect to a fresh AWS EC2 instance, SSH will reject your \`.pem\` key if the file permissions are too open. Here is my standard checklist.

## 1. Lock Down Your Private Key
SSH requires your private key to be readable **only by you** (\`400\`):

${FENCE}bash
chmod 400 my-ec2-key.pem
ssh -i "my-ec2-key.pem" ubuntu@<EC2-PUBLIC-IP>
${FENCE}

## 2. Create a Non-Root Admin User
Avoid running daily tasks as \`root\`. Create a dedicated user and grant \`sudo\` access:

${FENCE}bash
sudo adduser krishna
sudo usermod -aG sudo krishna
${FENCE}

## 3. Essential chmod Quick Sheet
- \`chmod 400\` -> Read-only by owner (ideal for SSH \`.pem\` keys).
- \`chmod 644\` -> Owner read/write, others read-only (standard config files).
- \`chmod 755\` -> Owner full access, others read/execute (scripts & directories).`
  }
];

let blogPosts = [];
let activeTagFilter = "All";
let currentReadingSlug = null;
let pendingDeleteId = null;

function loadBlogPosts() {
  try {
    const saved = localStorage.getItem(BLOG_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        blogPosts = parsed;
        return;
      }
    }
  } catch (err) {
    // Fallback to starter posts
  }
  blogPosts = [...STARTER_BLOGS];
  saveBlogsToStorage();
}

function saveBlogsToStorage() {
  try {
    localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(blogPosts));
  } catch (err) {
    // Ignore storage quota errors
  }
  updateBlogCountBadge();
  renderLatestBlogsInGUI();
}

function updateBlogCountBadge() {
  const badge = document.getElementById("nav-blog-count");
  if (badge) badge.textContent = blogPosts.length;
}

// =========================================================================
// STATE & DOM REFERENCES
// =========================================================================
const terminalOutput = document.getElementById("terminal-output");
const terminalInput = document.getElementById("terminal-input");
const terminalBody = document.getElementById("terminal-body");
const quickChipsContainer = document.getElementById("quick-chips");

let commandHistory = [];
let historyIndex = -1;
let isRunningTestSuite = false;

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "ls projects/",
  "cat skills.json",
  "./run-tests.sh",
  "ls blog/",
  "socials",
  "gui",
  "clear"
];

const ALL_COMMANDS = [
  "help",
  "whoami",
  "ls",
  "ls projects/",
  "ls blog/",
  "blog",
  "cat skills.json",
  "cat learn-devops.txt",
  "./run-tests.sh",
  "write",
  "nano blog",
  "sudo login",
  "logout",
  "socials",
  "contact",
  "gui",
  "theme",
  "theme light",
  "theme dark",
  "sudo rm -rf /",
  "clear"
];

// =========================================================================
// OWNER / ADMIN AUTHENTICATION (READ-ONLY FOR VISITORS)
// =========================================================================
function initAdminState() {
  try {
    isAdmin = sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
  } catch (err) {
    isAdmin = false;
  }
  updateAdminUI();
}

function updateAdminUI() {
  const adminControls = document.getElementById("blog-admin-controls");
  const authBtn = document.getElementById("btn-admin-auth");

  if (adminControls) {
    if (isAdmin) adminControls.classList.remove("hidden");
    else adminControls.classList.add("hidden");
  }

  if (authBtn) {
    if (isAdmin) {
      authBtn.innerHTML = `<span>🔓</span><span>Lock Admin</span>`;
      authBtn.className = "px-3.5 py-2.5 rounded-xl bg-emeraldNeon/15 hover:bg-emeraldNeon/25 text-emeraldNeon border border-emeraldNeon/30 font-mono text-xs transition-all flex items-center gap-1.5";
      authBtn.setAttribute("title", "Lock Owner Mode");
    } else {
      authBtn.innerHTML = `<span>🔒</span><span>Owner</span>`;
      authBtn.className = "px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 font-mono text-xs transition-all flex items-center gap-1.5";
      authBtn.setAttribute("title", "Owner Login to manage blog posts");
    }
  }

  // Refresh reader actions if a post is currently open
  if (currentReadingSlug) {
    const post = blogPosts.find(p => p.slug === currentReadingSlug);
    if (post) renderReaderActions(post);
  }
}

function handleAdminAuthClick() {
  if (isAdmin) {
    logoutAdmin();
  } else {
    openAdminLoginModal();
  }
}

function openAdminLoginModal() {
  const modal = document.getElementById("admin-login-modal");
  const input = document.getElementById("admin-passcode-input");
  const errEl = document.getElementById("admin-login-error");
  if (!modal) return;

  if (input) input.value = "";
  if (errEl) {
    errEl.textContent = "";
    errEl.classList.add("hidden");
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  setTimeout(() => { if (input) input.focus(); }, 60);
}

function handleAdminLogin(event) {
  event.preventDefault();
  const input = document.getElementById("admin-passcode-input");
  const errEl = document.getElementById("admin-login-error");
  if (!input) return;

  if (input.value === ADMIN_PASSCODE) {
    isAdmin = true;
    try {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
    } catch (err) {
      // Ignore storage errors
    }
    closeModal("admin-login-modal");
    updateAdminUI();
    renderBlogList();
  } else if (errEl) {
    errEl.textContent = "Access denied: Incorrect passcode.";
    errEl.classList.remove("hidden");
    input.value = "";
    input.focus();
  }
}

function logoutAdmin() {
  isAdmin = false;
  pendingDeleteId = null;
  try {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch (err) {
    // Ignore storage errors
  }
  updateAdminUI();
  renderBlogList();
}

// =========================================================================
// THEME ENGINE (DARK / LIGHT MODE)
// =========================================================================
function initTheme() {
  let saved = "dark";
  try {
    saved = localStorage.getItem(THEME_STORAGE_KEY) || "dark";
  } catch (err) {
    saved = "dark";
  }
  applyTheme(saved, false);
}

function applyTheme(theme, persist = true) {
  const html = document.documentElement;
  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");
  const toggleBtn = document.getElementById("btn-theme-toggle");

  if (theme === "light") {
    html.classList.remove("dark");
    html.classList.add("light");
    if (sunIcon) sunIcon.classList.add("hidden");
    if (moonIcon) moonIcon.classList.remove("hidden");
    if (toggleBtn) toggleBtn.setAttribute("title", "Switch to Dark Mode");
  } else {
    html.classList.remove("light");
    html.classList.add("dark");
    if (sunIcon) sunIcon.classList.remove("hidden");
    if (moonIcon) moonIcon.classList.add("hidden");
    if (toggleBtn) toggleBtn.setAttribute("title", "Switch to Light Mode");
  }

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (err) {
      // Ignore storage errors
    }
  }
}

function toggleTheme() {
  const isLight = document.documentElement.classList.contains("light");
  const nextTheme = isLight ? "dark" : "light";
  applyTheme(nextTheme, true);
  return nextTheme;
}

// =========================================================================
// INITIALIZATION
// =========================================================================
function init() {
  initTheme();
  initAdminState();
  document.getElementById("footer-year").textContent = new Date().getFullYear();
  loadBlogPosts();
  renderQuickChips();
  populateGUI();
  renderLatestBlogsInGUI();
  renderBlogList();
  populateResume();
  printWelcomeBanner();
  switchMode("terminal", false);
  setupTerminalEvents();
}

// =========================================================================
// MODE SWITCHING (TERMINAL <-> PORTFOLIO <-> BLOG)
// =========================================================================
function switchMode(mode, shouldFocus = true) {
  const termView = document.getElementById("view-terminal");
  const guiView = document.getElementById("view-gui");
  const blogView = document.getElementById("view-blog");

  const btnTerm = document.getElementById("btn-mode-terminal");
  const btnGui = document.getElementById("btn-mode-gui");
  const btnBlog = document.getElementById("btn-mode-blog");

  const inactiveClass = "px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 text-gray-400 hover:text-white";

  termView.classList.add("hidden");
  guiView.classList.add("hidden");
  blogView.classList.add("hidden");

  btnTerm.className = inactiveClass + " font-mono";
  btnGui.className = inactiveClass + " font-sans";
  btnBlog.className = inactiveClass + " font-sans";
  btnTerm.setAttribute("aria-selected", "false");
  btnGui.setAttribute("aria-selected", "false");
  btnBlog.setAttribute("aria-selected", "false");

  if (mode === "terminal") {
    termView.classList.remove("hidden");
    btnTerm.className = "px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-mono font-semibold transition-all flex items-center gap-1.5 bg-cyanNeon text-bg shadow";
    btnTerm.setAttribute("aria-selected", "true");
    if (shouldFocus) setTimeout(() => terminalInput.focus(), 50);
  } else if (mode === "gui") {
    guiView.classList.remove("hidden");
    btnGui.className = "px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-sans font-semibold transition-all flex items-center gap-1.5 bg-emeraldNeon text-bg shadow";
    btnGui.setAttribute("aria-selected", "true");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (mode === "blog") {
    blogView.classList.remove("hidden");
    btnBlog.className = "px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-sans font-semibold transition-all flex items-center gap-1.5 bg-cyanNeon text-bg shadow";
    btnBlog.setAttribute("aria-selected", "true");
    renderBlogList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// =========================================================================
// TERMINAL CORE ENGINE
// =========================================================================
function focusTerminalInput() {
  // Do not hijack focus if user is selecting text
  if (window.getSelection().toString().length === 0) {
    terminalInput.focus();
  }
}

function scrollToBottom() {
  terminalBody.scrollTop = terminalBody.scrollHeight;
}

function appendOutput(html) {
  const div = document.createElement("div");
  div.innerHTML = html;
  terminalOutput.appendChild(div);
  scrollToBottom();
}

function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function printWelcomeBanner() {
  const banner = `
    <div class="text-cyanNeon font-semibold leading-snug mb-1">
      ╔══════════════════════════════════════════════════════════════╗<br/>
      ║  KRISHNA SINGH // CLOUD &amp; DEVOPS ENGINEER PORTFOLIO v2.0     ║<br/>
      ╚══════════════════════════════════════════════════════════════╝
    </div>
    <div class="text-gray-300">
      Welcome! Type <span class="text-emeraldNeon font-semibold">'help'</span> to see available commands, or click any quick chip below.
    </div>
    <div class="text-gray-500 text-xs">
      Prefer a standard layout? Type <span class="text-cyanNeon">'gui'</span> or click <span class="text-white">Portfolio</span> in the top bar.
    </div>
  `;
  appendOutput(banner);
}

function renderQuickChips() {
  quickChipsContainer.innerHTML = QUICK_COMMANDS.map(cmd => `
    <button
      onclick="runCommand('${cmd}')"
      class="px-3 py-1.5 rounded-lg bg-bg hover:bg-white/10 border border-white/10 hover:border-cyanNeon/50 text-xs font-mono text-gray-300 hover:text-cyanNeon transition-all active:scale-95"
    >
      ${cmd}
    </button>
  `).join("");
}

function setupTerminalEvents() {
  terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const cmd = terminalInput.value.trim();
      terminalInput.value = "";
      if (cmd) {
        runCommand(cmd);
      } else {
        appendOutput(`<div class="flex items-center gap-2"><span class="text-emeraldNeon font-semibold">krishna@dev</span><span class="text-gray-500">:</span><span class="text-cyanNeon font-semibold">~</span><span class="text-gray-400">$</span></div>`);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        if (historyIndex === -1) historyIndex = commandHistory.length - 1;
        else if (historyIndex > 0) historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        if (historyIndex < commandHistory.length - 1) {
          historyIndex++;
          terminalInput.value = commandHistory[historyIndex];
        } else {
          historyIndex = -1;
          terminalInput.value = "";
        }
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      handleTabAutocomplete();
    }
  });
}

function handleTabAutocomplete() {
  const current = terminalInput.value.trimStart();
  if (!current) return;

  // Build dynamic candidate list including projects & blog slugs
  const projectCandidates = PORTFOLIO_DATA.projects.map(p => `cat projects/${p.name}`);
  const blogCatCandidates = blogPosts.map(b => `cat blog/${b.slug}`);
  const blogReadCandidates = blogPosts.map(b => `read ${b.slug}`);
  const candidates = [...ALL_COMMANDS, ...projectCandidates, ...blogCatCandidates, ...blogReadCandidates];
  const match = candidates.find(c => c.startsWith(current));
  if (match) {
    terminalInput.value = match;
  }
}

function runCommand(rawCmd) {
  if (isRunningTestSuite) return; // Prevent overlapping while test suite animates

  const cmd = rawCmd.trim();
  if (cmd) {
    commandHistory.push(cmd);
    historyIndex = -1;
  }

  // Echo the command line
  appendOutput(`
    <div class="flex items-center gap-2 pt-1">
      <span class="text-emeraldNeon font-semibold">krishna@dev</span>
      <span class="text-gray-500">:</span>
      <span class="text-cyanNeon font-semibold">~</span>
      <span class="text-gray-400">$</span>
      <span class="text-white">${escapeHTML(cmd)}</span>
    </div>
  `);

  const lower = cmd.toLowerCase();

  if (lower === "clear") {
    terminalOutput.innerHTML = "";
    return;
  }

  if (lower === "help") {
    cmdHelp();
  } else if (lower === "whoami") {
    cmdWhoami();
  } else if (lower === "ls") {
    cmdLsRoot();
  } else if (lower === "ls projects" || lower === "ls projects/") {
    cmdLsProjects();
  } else if (lower.startsWith("cat projects/")) {
    const projName = cmd.slice("cat projects/".length).trim().replace(/\/$/, "");
    cmdCatProject(projName);
  } else if (lower === "ls blog" || lower === "ls blog/" || lower === "blog") {
    cmdLsBlog();
  } else if (lower.startsWith("cat blog/")) {
    const slug = cmd.slice("cat blog/".length).trim().replace(/\.md$/, "");
    cmdReadBlog(slug);
  } else if (lower.startsWith("read ")) {
    const slug = cmd.slice("read ".length).trim().replace(/\.md$/, "");
    cmdReadBlog(slug);
  } else if (lower === "write" || lower === "nano blog") {
    if (!isAdmin) {
      appendOutput(`<div class="text-red-400">Permission denied: Only the portfolio owner can write posts. Run <span class="text-cyanNeon">'sudo login'</span> to authenticate.</div>`);
      return;
    }
    appendOutput(`<div class="text-emeraldNeon">Opening Blog Writer in nano-gui mode...</div>`);
    setTimeout(() => {
      switchMode("blog");
      openBlogEditor();
    }, 220);
  } else if (lower === "sudo login") {
    if (isAdmin) {
      appendOutput(`<div class="text-emeraldNeon">Already authenticated as Owner (Admin Mode unlocked).</div>`);
    } else {
      appendOutput(`<div class="text-cyanNeon">Opening Owner authentication prompt...</div>`);
      openAdminLoginModal();
    }
  } else if (lower === "logout") {
    logoutAdmin();
    appendOutput(`<div class="text-yellow-400">Owner session locked. Blog is now read-only.</div>`);
  } else if (lower === "cat skills.json") {
    cmdCatSkills();
  } else if (lower === "./run-tests.sh") {
    cmdRunTests();
  } else if (lower === "cat learn-devops.txt" || lower === "socials") {
    cmdSocials();
  } else if (lower === "contact") {
    cmdContact();
  } else if (lower === "gui") {
    appendOutput(`<div class="text-emeraldNeon">Switching to Portfolio (Recruiter View)...</div>`);
    setTimeout(() => switchMode("gui"), 220);
  } else if (lower === "theme") {
    const next = toggleTheme();
    appendOutput(`<div class="text-emeraldNeon">Theme switched to <span class="font-bold uppercase">${next}</span> mode.</div>`);
  } else if (lower === "theme light") {
    applyTheme("light", true);
    appendOutput(`<div class="text-emeraldNeon">Theme set to <span class="font-bold uppercase">LIGHT</span> mode.</div>`);
  } else if (lower === "theme dark") {
    applyTheme("dark", true);
    appendOutput(`<div class="text-emeraldNeon">Theme set to <span class="font-bold uppercase">DARK</span> mode.</div>`);
  } else if (lower === "sudo rm -rf /") {
    appendOutput(`<div class="text-yellow-400 font-semibold">Nice try! Permission denied — Krishna's portfolio is protected by strict chmod rules.</div>`);
  } else {
    appendOutput(`<div class="text-red-400">bash: ${escapeHTML(cmd)}: command not found. Type <span class="text-cyanNeon">'help'</span> to see available commands.</div>`);
  }
}

// --- Terminal Command Implementations ---

function cmdHelp() {
  const rows = [
    ["help", "List all available commands"],
    ["whoami", "Display Krishna's bio, focus & availability"],
    ["ls / ls projects/", "List directories and featured projects"],
    ["cat projects/<name>", "Print detailed specs for a specific project"],
    ["cat skills.json", "Display syntax-highlighted technical skills"],
    ["./run-tests.sh", "Run live automated QA & DevOps verification suite"],
    ["ls blog/ (or blog)", "List all blog posts & learning notes"],
    ["cat blog/<slug>", "Read a blog post right inside the terminal"],
    ["write (or nano blog)", "Open the Blog Editor to write a new post"],
    ["theme [light|dark]", "Toggle between Dark and Light mode"],
    ["gui", "Switch to Portfolio (Standard Recruiter View)"],
    ["clear", "Clear the terminal screen"]
  ];

  const html = `
    <div class="pl-2 space-y-1">
      <div class="text-gray-400 mb-1.5">Available commands:</div>
      ${rows.map(([c, d]) => `
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-1">
          <span class="sm:col-span-4 text-cyanNeon font-semibold">${escapeHTML(c)}</span>
          <span class="sm:col-span-8 text-gray-300">${escapeHTML(d)}</span>
        </div>
      `).join("")}
    </div>
  `;
  appendOutput(html);
}

function cmdLsRoot() {
  appendOutput(`
    <div class="pl-2 flex flex-wrap gap-x-6 gap-y-1">
      <button onclick="runCommand('ls projects/')" class="text-cyanNeon hover:underline font-semibold">projects/</button>
      <button onclick="runCommand('ls blog/')" class="text-cyanNeon hover:underline font-semibold">blog/</button>
      <button onclick="runCommand('cat skills.json')" class="text-gray-200 hover:text-emeraldNeon">skills.json</button>
      <button onclick="runCommand('./run-tests.sh')" class="text-emeraldNeon hover:underline">run-tests.sh*</button>
      <button onclick="runCommand('cat learn-devops.txt')" class="text-gray-200 hover:text-emeraldNeon">learn-devops.txt</button>
    </div>
  `);
}

function cmdLsBlog() {
  if (blogPosts.length === 0) {
    appendOutput(`<div class="pl-2 text-gray-400">No blog posts yet. Type <span class="text-emeraldNeon">'write'</span> to create your first post!</div>`);
    return;
  }

  const lines = blogPosts.map(post => `
    <div class="flex flex-wrap items-center gap-x-3 gap-y-0.5">
      <span class="text-gray-500">${escapeHTML(post.date)}</span>
      <span class="px-1.5 py-0.5 rounded bg-white/5 text-[11px] text-emeraldNeon">${escapeHTML(post.tags[0] || "Note")}</span>
      <button
        onclick="runCommand('cat blog/${post.slug}')"
        class="text-cyanNeon hover:text-emeraldNeon underline decoration-cyanNeon/40 font-semibold text-left"
      >${escapeHTML(post.slug)}</button>
      <span class="text-gray-400 text-xs hidden md:inline">— ${escapeHTML(post.title)}</span>
    </div>
  `).join("");

  appendOutput(`
    <div class="pl-2 space-y-1.5">
      <div class="text-gray-400 text-xs">total ${blogPosts.length} posts (click a slug to read, or type <span class="text-emeraldNeon">'write'</span> to add one)</div>
      ${lines}
    </div>
  `);
}

function cmdReadBlog(slug) {
  const post = blogPosts.find(b => b.slug.toLowerCase() === slug.toLowerCase());
  if (!post) {
    appendOutput(`<div class="text-red-400">cat: blog/${escapeHTML(slug)}: No such post. Run <span class="text-cyanNeon">'ls blog/'</span> to view available slugs.</div>`);
    return;
  }

  appendOutput(`
    <div class="pl-3 border-l-2 border-cyanNeon/60 space-y-2.5 my-1 max-w-3xl">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-white font-bold text-sm sm:text-base">${escapeHTML(post.title)}</div>
        <span class="text-xs text-gray-500">${escapeHTML(post.date)} • ${estimateReadTime(post.content)}</span>
      </div>
      <div class="text-xs text-gray-300 space-y-2 leading-relaxed">
        ${renderMarkdown(post.content)}
      </div>
      <div class="pt-2">
        <button
          onclick="openBlogInReader('${post.slug}')"
          class="px-3 py-1.5 rounded-lg bg-cyanNeon/15 hover:bg-cyanNeon/25 text-cyanNeon border border-cyanNeon/30 text-xs font-mono transition-all"
        >
          [Open in Blog Reader]
        </button>
      </div>
    </div>
  `);
}

function openBlogInReader(slug) {
  switchMode("blog");
  openBlogReader(slug);
}

function cmdWhoami() {
  const d = PORTFOLIO_DATA;
  appendOutput(`
    <div class="pl-2 border-l-2 border-cyanNeon/50 space-y-1.5 my-1">
      <div><span class="text-emeraldNeon font-bold text-base">${escapeHTML(d.name)}</span> <span class="text-gray-400">(${escapeHTML(d.location)})</span></div>
      <div class="text-cyanNeon">${escapeHTML(d.headline)}</div>
      <div class="text-gray-300 max-w-3xl">${escapeHTML(d.bio)}</div>
      <div class="text-xs text-emeraldNeon/90 pt-1">▸ Status: ${escapeHTML(d.availability)}</div>
    </div>
  `);
}

function cmdLsProjects() {
  const lines = PORTFOLIO_DATA.projects.map(p => `
    <div class="flex flex-wrap items-center gap-x-4 gap-y-0.5">
      <span class="text-gray-500">${p.permissions}</span>
      <span class="text-gray-500 w-10">${p.size}</span>
      <span class="text-gray-500 w-16">${p.date}</span>
      <button
        onclick="runCommand('cat projects/${p.name}')"
        class="text-cyanNeon hover:text-emeraldNeon underline decoration-cyanNeon/40 hover:decoration-emeraldNeon font-semibold transition-colors text-left"
      >${p.name}/</button>
      <span class="text-gray-400 text-xs hidden md:inline">— ${escapeHTML(p.type)}</span>
    </div>
  `).join("");

  appendOutput(`
    <div class="pl-2 space-y-1">
      <div class="text-gray-400 text-xs mb-1">total ${PORTFOLIO_DATA.projects.length} (click a directory to inspect)</div>
      ${lines}
    </div>
  `);
}

function cmdCatProject(projName) {
  const project = PORTFOLIO_DATA.projects.find(p => p.name.toLowerCase() === projName.toLowerCase());
  if (!project) {
    appendOutput(`<div class="text-red-400">cat: projects/${escapeHTML(projName)}: No such file or directory. Run <span class="text-cyanNeon">'ls projects/'</span> to view valid names.</div>`);
    return;
  }

  const highlightsHTML = project.highlights.map(h => `<div class="text-gray-300">  • ${escapeHTML(h)}</div>`).join("");
  const stackHTML = project.stack.map(s => `<span class="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-cyanNeon text-xs">${escapeHTML(s)}</span>`).join(" ");

  appendOutput(`
    <div class="pl-3 border-l-2 border-emeraldNeon/60 space-y-2 my-1">
      <div class="text-white font-bold text-sm sm:text-base">${escapeHTML(project.title)} <span class="text-xs font-normal text-gray-400">[${escapeHTML(project.type)}]</span></div>
      <div class="text-gray-300">${escapeHTML(project.summary)}</div>
      <div class="space-y-1 pt-0.5">${highlightsHTML}</div>
      <div class="flex flex-wrap gap-1.5 pt-1">${stackHTML}</div>
      <div class="pt-1">
        <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="text-emeraldNeon hover:underline text-xs">↗ ${escapeHTML(project.link)}</a>
      </div>
    </div>
  `);
}

function cmdCatSkills() {
  const jsonStr = JSON.stringify(PORTFOLIO_DATA.skills, null, 2);
  // Simple syntax highlighting for JSON
  const highlighted = escapeHTML(jsonStr)
    .replace(/&quot;([^&]+)&quot;:/g, '<span class="text-cyanNeon">&quot;$1&quot;</span>:')
    .replace(/: &quot;([^&]+)&quot;/g, ': <span class="text-emeraldNeon">&quot;$1&quot;</span>')
    .replace(/^(\s+)&quot;([^&]+)&quot;/gm, '$1<span class="text-emeraldNeon">&quot;$2&quot;</span>');

  appendOutput(`<pre class="pl-2 text-xs sm:text-sm overflow-x-auto text-gray-300 leading-relaxed">${highlighted}</pre>`);
}

function cmdRunTests() {
  isRunningTestSuite = true;
  const tests = [
    { name: "API_Testing_Postman", time: "98ms" },
    { name: "Python_Scripting", time: "76ms" },
    { name: "SQL_Validation", time: "64ms" },
    { name: "Linux_AWS_Setup", time: "115ms" },
    { name: "Playwright_Automation", time: "142ms" }
  ];

  appendOutput(`<div class="text-cyanNeon">Running Krishna's Engineering Verification Suite...</div>`);

  tests.forEach((t, idx) => {
    setTimeout(() => {
      appendOutput(`
        <div class="pl-2 flex items-center gap-2">
          <span class="text-emeraldNeon font-bold">✓</span>
          <span class="text-gray-200">${t.name}:</span>
          <span class="px-1.5 py-0.5 rounded bg-emeraldNeon/15 text-emeraldNeon font-bold text-xs">PASS</span>
          <span class="text-gray-500 text-xs">(${t.time})</span>
        </div>
      `);

      if (idx === tests.length - 1) {
        setTimeout(() => {
          appendOutput(`
            <div class="mt-2 pt-2 border-t border-white/10 text-emeraldNeon font-semibold">
              ✓ Test Suites: 1 passed, 1 total | Tests: ${tests.length} passed, 0 failed | Time: 0.49s
            </div>
          `);
          isRunningTestSuite = false;
          terminalInput.focus();
        }, 300);
      }
    }, (idx + 1) * 300);
  });
}

function cmdSocials() {
  const s = PORTFOLIO_DATA.socials;
  appendOutput(`
    <div class="pl-2 space-y-1.5">
      <div class="text-cyanNeon font-semibold">Creator Handle: ${escapeHTML(s.creatorHandle)}</div>
      <div class="text-gray-300 text-xs sm:text-sm">Sharing visual networking cheat sheets, Linux tips, and QA-to-DevOps guides.</div>
      <div class="space-y-1 pt-1">
        <div><span class="text-gray-400 w-24 inline-block">GitHub:</span> <a href="${s.github}" target="_blank" rel="noopener noreferrer" class="text-emeraldNeon hover:underline">${escapeHTML(s.github)}</a></div>
        <div><span class="text-gray-400 w-24 inline-block">LinkedIn:</span> <a href="${s.linkedin}" target="_blank" rel="noopener noreferrer" class="text-emeraldNeon hover:underline">${escapeHTML(s.linkedin)}</a></div>
        <div><span class="text-gray-400 w-24 inline-block">Instagram:</span> <a href="${s.instagram}" target="_blank" rel="noopener noreferrer" class="text-emeraldNeon hover:underline">${escapeHTML(s.instagram)}</a></div>
        <div><span class="text-gray-400 w-24 inline-block">Email:</span> <a href="mailto:${s.email}" class="text-cyanNeon hover:underline">${escapeHTML(s.email)}</a></div>
      </div>
    </div>
  `);
}

function cmdContact() {
  const s = PORTFOLIO_DATA.socials;
  appendOutput(`
    <div class="pl-2 space-y-2">
      <div class="text-gray-200">Reach out directly via email at <a href="mailto:${s.email}" class="text-cyanNeon hover:underline">${escapeHTML(s.email)}</a></div>
      <div>
        <button
          onclick="jumpToContactForm()"
          class="px-3 py-1.5 rounded-lg bg-emeraldNeon/15 hover:bg-emeraldNeon/25 text-emeraldNeon border border-emeraldNeon/30 text-xs font-mono transition-all"
        >
          ▸ Open Interactive Contact Form (GUI Mode)
        </button>
      </div>
    </div>
  `);
}

function jumpToContactForm() {
  switchMode("gui");
  setTimeout(() => {
    const el = document.getElementById("gui-contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, 100);
}

// =========================================================================
// STANDARD RECRUITER GUI POPULATION
// =========================================================================
function populateGUI() {
  document.getElementById("gui-name").textContent = PORTFOLIO_DATA.name;
  document.getElementById("gui-headline").textContent = PORTFOLIO_DATA.headline;
  document.getElementById("gui-bio").textContent = PORTFOLIO_DATA.bio;

  // Skills Grid
  const skillsGrid = document.getElementById("gui-skills-grid");
  skillsGrid.innerHTML = Object.entries(PORTFOLIO_DATA.skills).map(([category, items]) => `
    <div class="bg-panel border border-white/10 hover:border-cyanNeon/30 rounded-2xl p-6 transition-all space-y-4">
      <h3 class="text-base font-semibold text-white flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-cyanNeon"></span>
        ${escapeHTML(category)}
      </h3>
      <div class="flex flex-wrap gap-2">
        ${items.map(skill => `
          <span class="px-2.5 py-1 rounded-lg bg-bg border border-white/10 text-xs font-mono text-gray-300">
            ${escapeHTML(skill)}
          </span>
        `).join("")}
      </div>
    </div>
  `).join("");

  // Projects Grid
  const projectsGrid = document.getElementById("gui-projects-grid");
  projectsGrid.innerHTML = PORTFOLIO_DATA.projects.map(p => `
    <div class="bg-panel border border-white/10 hover:border-emeraldNeon/35 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all group">
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-mono text-cyanNeon">${escapeHTML(p.type)}</span>
          <span class="text-xs font-mono text-gray-500">${escapeHTML(p.date)}</span>
        </div>
        <h3 class="text-xl font-bold text-white group-hover:text-emeraldNeon transition-colors">${escapeHTML(p.title)}</h3>
        <p class="text-sm text-gray-300 leading-relaxed">${escapeHTML(p.summary)}</p>
        <ul class="space-y-1.5 pt-1">
          ${p.highlights.slice(0, 2).map(h => `
            <li class="text-xs text-gray-400 flex items-start gap-2">
              <span class="text-emeraldNeon mt-0.5">▹</span>
              <span>${escapeHTML(h)}</span>
            </li>
          `).join("")}
        </ul>
      </div>

      <div class="space-y-4 pt-2 border-t border-white/10">
        <div class="flex flex-wrap gap-1.5">
          ${p.stack.map(s => `
            <span class="px-2 py-0.5 rounded-md bg-bg border border-white/10 text-[11px] font-mono text-gray-300">
              ${escapeHTML(s)}
            </span>
          `).join("")}
        </div>
        <div class="flex items-center justify-between">
          <button
            onclick="openProjectModal('${p.id}')"
            class="text-xs font-mono text-cyanNeon hover:text-emeraldNeon font-semibold transition-colors"
          >
            View Details →
          </button>
          <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="text-xs font-mono text-gray-400 hover:text-white transition-colors">
            Source ↗
          </a>
        </div>
      </div>
    </div>
  `).join("");

  // Contact Links
  const s = PORTFOLIO_DATA.socials;
  document.getElementById("gui-contact-links").innerHTML = `
    <a href="mailto:${s.email}" class="flex items-center justify-between p-3 rounded-xl bg-bg border border-white/10 hover:border-cyanNeon/40 transition-all">
      <span class="text-gray-400">Email</span>
      <span class="text-cyanNeon truncate ml-2">${escapeHTML(s.email)}</span>
    </a>
    <a href="${s.github}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-3 rounded-xl bg-bg border border-white/10 hover:border-cyanNeon/40 transition-all">
      <span class="text-gray-400">GitHub</span>
      <span class="text-white">KrSna02-09 ↗</span>
    </a>
    <a href="${s.linkedin}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-3 rounded-xl bg-bg border border-white/10 hover:border-cyanNeon/40 transition-all">
      <span class="text-gray-400">LinkedIn</span>
      <span class="text-white">Krishna Singh ↗</span>
    </a>
    <a href="${s.instagram}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-3 rounded-xl bg-bg border border-white/10 hover:border-cyanNeon/40 transition-all">
      <span class="text-gray-400">Instagram</span>
      <span class="text-emeraldNeon">@devops_with_noob ↗</span>
    </a>
  `;
}

// =========================================================================
// MODALS (PROJECT DETAILS & PRINTABLE RESUME)
// =========================================================================
function openProjectModal(projectId) {
  const p = PORTFOLIO_DATA.projects.find(item => item.id === projectId);
  if (!p) return;

  document.getElementById("modal-proj-type").textContent = `${p.type} • ${p.date}`;
  document.getElementById("modal-proj-title").textContent = p.title;
  document.getElementById("modal-proj-desc").textContent = p.summary;
  document.getElementById("modal-proj-highlights").innerHTML = p.highlights.map(h => `
    <li class="flex items-start gap-2">
      <span class="text-emeraldNeon mt-0.5">✓</span>
      <span>${escapeHTML(h)}</span>
    </li>
  `).join("");
  document.getElementById("modal-proj-stack").innerHTML = p.stack.map(s => `
    <span class="px-2.5 py-1 rounded-lg bg-bg border border-white/10 text-xs font-mono text-cyanNeon">
      ${escapeHTML(s)}
    </span>
  `).join("");
  document.getElementById("modal-proj-link").href = p.link;

  const modal = document.getElementById("project-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function openResumeModal() {
  const modal = document.getElementById("resume-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function closeModalOnBackdrop(event, id) {
  if (event.target.id === id) {
    closeModal(id);
  }
}

function populateResume() {
  const d = PORTFOLIO_DATA;
  const nameEl = document.getElementById("res-name");
  const headlineEl = document.getElementById("res-headline");
  const metaEl = document.getElementById("res-meta");
  const bioEl = document.getElementById("res-bio");
  const skillsEl = document.getElementById("res-skills");
  const projectsEl = document.getElementById("res-projects");

  if (!nameEl || !headlineEl || !metaEl || !bioEl || !skillsEl || !projectsEl) return;

  nameEl.textContent = d.name;
  headlineEl.textContent = d.headline;
  metaEl.innerHTML = `
    <div>${escapeHTML(d.location)}</div>
    <div>${escapeHTML(d.socials.email)}</div>
    <div>${escapeHTML(d.socials.github.replace("https://", ""))}</div>
  `;
  bioEl.textContent = d.bio;

  skillsEl.innerHTML = Object.entries(d.skills).map(([cat, list]) => `
    <div class="print-dark-text">
      <span class="font-semibold text-white print-dark-text">${escapeHTML(cat)}:</span>
      <span class="text-gray-300 print-muted-text">${escapeHTML(list.join(", "))}</span>
    </div>
  `).join("");

  projectsEl.innerHTML = d.projects.map(p => `
    <div class="space-y-1">
      <div class="flex items-center justify-between">
        <span class="font-semibold text-white print-dark-text">${escapeHTML(p.title)}</span>
        <span class="text-xs font-mono text-gray-400 print-muted-text">${escapeHTML(p.date)}</span>
      </div>
      <p class="text-xs sm:text-sm text-gray-300 print-muted-text">${escapeHTML(p.summary)}</p>
      <div class="flex flex-wrap gap-1.5 pt-0.5">
        ${p.stack.map(s => `<span class="px-2 py-0.5 rounded bg-bg border border-white/10 text-[11px] font-mono text-cyanNeon print-badge">${escapeHTML(s)}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

// =========================================================================
// CONTACT FORM HANDLER
// =========================================================================
function handleContactSubmit(event) {
  event.preventDefault();
  const nameInput = document.getElementById("contact-name");
  const feedback = document.getElementById("contact-feedback");
  const form = document.getElementById("contact-form");

  if (feedback) {
    const sender = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "there";
    feedback.textContent = `✓ Message queued! Thanks for reaching out, ${sender}.`;
    feedback.classList.remove("hidden");
    setTimeout(() => feedback.classList.add("hidden"), 5000);
  }

  if (form) form.reset();
}

// =========================================================================
// BLOG / LEARNING LOG ENGINE
// =========================================================================
function estimateReadTime(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 180));
  return `${mins} min read`;
}

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60) || `post-${Date.now()}`;
}

function getPlainExcerpt(md) {
  return md
    .replace(new RegExp(FENCE + "[\\s\\S]*?" + FENCE, "g"), " ")
    .replace(/[#*`>-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Lightweight, safe Markdown-to-HTML renderer supporting:
 * # / ## headings, **bold**, `inline code`, fenced code blocks, and - bullet lists.
 */
function renderMarkdown(md) {
  const codeBlocks = [];
  // 1. Extract fenced code blocks first
  let text = md.replace(new RegExp(FENCE + "([a-zA-Z0-9_-]*)\\n([\\s\\S]*?)" + FENCE, "g"), (_, lang, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(`
      <pre class="bg-[#0b0f14] border border-white/10 rounded-xl p-4 overflow-x-auto my-3 text-xs sm:text-sm font-mono text-emeraldNeon leading-relaxed"><code>${escapeHTML(code.trimEnd())}</code></pre>
    `);
    return `@@CODEBLOCK_${idx}@@`;
  });

  // 2. Process line by line
  const lines = text.split("\n");
  let html = "";
  let inList = false;

  const formatInline = (str) => {
    return escapeHTML(str)
      .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
      .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-bg border border-white/10 text-cyanNeon font-mono text-xs">$1</code>');
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (line.startsWith("@@CODEBLOCK_")) {
      if (inList) { html += "</ul>"; inList = false; }
      const idx = parseInt(line.replace("@@CODEBLOCK_", "").replace("@@", ""), 10);
      html += codeBlocks[idx] || "";
    } else if (line.startsWith("## ")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h2 class="text-lg sm:text-xl font-bold text-white pt-3">${formatInline(line.slice(3))}</h2>`;
    } else if (line.startsWith("# ")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h1 class="text-xl sm:text-2xl font-bold text-white pt-3">${formatInline(line.slice(2))}</h1>`;
    } else if (line.startsWith("- ")) {
      if (!inList) { html += '<ul class="list-disc pl-5 space-y-1.5 text-gray-300">'; inList = true; }
      html += `<li>${formatInline(line.slice(2))}</li>`;
    } else if (line === "") {
      if (inList) { html += "</ul>"; inList = false; }
    } else {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<p class="text-gray-300 leading-relaxed">${formatInline(line)}</p>`;
    }
  }

  if (inList) html += "</ul>";
  return html;
}

function renderLatestBlogsInGUI() {
  const container = document.getElementById("gui-latest-blogs");
  if (!container) return;

  const latest = blogPosts.slice(0, 3);
  container.innerHTML = latest.map(post => `
    <button
      onclick="openBlogInReader('${post.slug}')"
      class="text-left bg-panel border border-white/10 hover:border-cyanNeon/40 rounded-2xl p-5 flex flex-col justify-between gap-3 transition-all group"
    >
      <div class="space-y-2">
        <div class="flex items-center justify-between text-[11px] font-mono text-gray-500">
          <span>${escapeHTML(post.date)}</span>
          <span>${estimateReadTime(post.content)}</span>
        </div>
        <h3 class="text-base font-bold text-white group-hover:text-cyanNeon transition-colors line-clamp-2">${escapeHTML(post.title)}</h3>
        <p class="text-xs text-gray-400 line-clamp-2">${escapeHTML(getPlainExcerpt(post.content))}</p>
      </div>
      <div class="flex flex-wrap gap-1.5 pt-1">
        ${post.tags.slice(0, 2).map(t => `<span class="px-2 py-0.5 rounded bg-bg border border-white/10 text-[10px] font-mono text-emeraldNeon">${escapeHTML(t)}</span>`).join("")}
      </div>
    </button>
  `).join("");
}

function renderBlogList() {
  const searchInput = document.getElementById("blog-search-input");
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

  // Collect dynamic tags
  const tagSet = new Set(["All"]);
  blogPosts.forEach(p => p.tags.forEach(t => tagSet.add(t)));
  if (!tagSet.has(activeTagFilter)) activeTagFilter = "All";

  const filterContainer = document.getElementById("blog-tag-filters");
  if (filterContainer) {
    filterContainer.innerHTML = Array.from(tagSet).map(tag => {
      const isActive = tag === activeTagFilter;
      return `
        <button
          onclick="setBlogTagFilter('${escapeHTML(tag)}')"
          class="px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
            isActive
              ? "bg-cyanNeon text-bg font-semibold"
              : "bg-panel border border-white/10 text-gray-400 hover:text-white hover:border-white/25"
          }"
        >
          ${escapeHTML(tag)}
        </button>
      `;
    }).join("");
  }

  // Filter posts
  const filtered = blogPosts.filter(post => {
    const matchesTag = activeTagFilter === "All" || post.tags.includes(activeTagFilter);
    const matchesQuery =
      !query ||
      post.title.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      post.tags.some(t => t.toLowerCase().includes(query));
    return matchesTag && matchesQuery;
  });

  const grid = document.getElementById("blog-cards-grid");
  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full bg-panel border border-white/10 rounded-2xl p-10 text-center space-y-2">
        <p class="text-gray-300 font-mono text-sm">No matching posts found.</p>
        ${isAdmin ? `<button onclick="openBlogEditor()" class="text-xs font-mono text-emeraldNeon hover:underline">+ Write a new post</button>` : ""}
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(post => `
    <article
      onclick="openBlogReader('${post.slug}')"
      class="cursor-pointer bg-panel border border-white/10 hover:border-cyanNeon/40 rounded-2xl p-6 flex flex-col justify-between gap-4 transition-all group"
    >
      <div class="space-y-3">
        <div class="flex items-center justify-between text-xs font-mono text-gray-500">
          <span>${escapeHTML(post.date)}</span>
          <span>${estimateReadTime(post.content)}</span>
        </div>
        <h2 class="text-lg font-bold text-white group-hover:text-cyanNeon transition-colors leading-snug">
          ${escapeHTML(post.title)}
        </h2>
        <p class="text-sm text-gray-400 line-clamp-2 leading-relaxed">
          ${escapeHTML(getPlainExcerpt(post.content))}
        </p>
      </div>
      <div class="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
        <div class="flex flex-wrap gap-1.5">
          ${post.tags.map(t => `<span class="px-2 py-0.5 rounded-md bg-bg border border-white/10 text-[11px] font-mono text-emeraldNeon">${escapeHTML(t)}</span>`).join("")}
        </div>
        <span class="text-xs font-mono text-cyanNeon shrink-0">Read →</span>
      </div>
    </article>
  `).join("");
}

function setBlogTagFilter(tag) {
  activeTagFilter = tag;
  renderBlogList();
}

function openBlogReader(slug) {
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) return;

  currentReadingSlug = slug;
  pendingDeleteId = null;

  document.getElementById("blog-list-view").classList.add("hidden");
  document.getElementById("blog-reader-view").classList.remove("hidden");

  document.getElementById("reader-title").textContent = post.title;
  document.getElementById("reader-meta").innerHTML = `
    <span>Published ${escapeHTML(post.date)}</span>
    <span>•</span>
    <span>${estimateReadTime(post.content)}</span>
    <span>•</span>
    <span class="text-cyanNeon">~/blog/${escapeHTML(post.slug)}</span>
  `;
  document.getElementById("reader-tags").innerHTML = post.tags.map(t => `
    <span class="px-2.5 py-1 rounded-lg bg-emeraldNeon/10 border border-emeraldNeon/25 text-xs font-mono text-emeraldNeon">${escapeHTML(t)}</span>
  `).join("");
  document.getElementById("reader-content").innerHTML = renderMarkdown(post.content);

  renderReaderActions(post);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderReaderActions(post) {
  const container = document.getElementById("reader-actions");
  if (!container) return;

  // Visitors can only download .md; Edit & Delete are strictly Owner-only
  if (!isAdmin) {
    container.innerHTML = `
      <button onclick="downloadPostMarkdown('${post.id}')" class="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-cyanNeon transition-all">
        Download .md
      </button>
    `;
    return;
  }

  const isConfirming = pendingDeleteId === post.id;
  container.innerHTML = `
    <button onclick="openBlogEditor('${post.id}')" class="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-gray-200 transition-all">
      Edit
    </button>
    <button onclick="downloadPostMarkdown('${post.id}')" class="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-cyanNeon transition-all">
      Download .md
    </button>
    ${
      isConfirming
        ? `<button onclick="confirmDeletePost('${post.id}')" class="px-3 py-1.5 rounded-lg bg-red-500 text-white text-xs font-mono font-semibold transition-all">Confirm Delete?</button>
           <button onclick="cancelDeletePost('${post.id}')" class="px-2.5 py-1.5 rounded-lg bg-white/5 text-gray-400 text-xs font-mono">Cancel</button>`
        : `<button onclick="requestDeletePost('${post.id}')" class="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-xs font-mono text-red-400 transition-all">Delete</button>`
    }
  `;
}

function requestDeletePost(id) {
  if (!isAdmin) { openAdminLoginModal(); return; }
  pendingDeleteId = id;
  const post = blogPosts.find(p => p.id === id);
  if (post) renderReaderActions(post);
}

function cancelDeletePost(id) {
  pendingDeleteId = null;
  const post = blogPosts.find(p => p.id === id);
  if (post) renderReaderActions(post);
}

function confirmDeletePost(id) {
  if (!isAdmin) { openAdminLoginModal(); return; }
  blogPosts = blogPosts.filter(p => p.id !== id);
  saveBlogsToStorage();
  closeBlogReader();
  renderBlogList();
}

function closeBlogReader() {
  currentReadingSlug = null;
  pendingDeleteId = null;
  document.getElementById("blog-reader-view").classList.add("hidden");
  document.getElementById("blog-list-view").classList.remove("hidden");
}

function openBlogEditor(postId = null) {
  if (!isAdmin) {
    openAdminLoginModal();
    return;
  }

  const modal = document.getElementById("blog-editor-modal");
  const titleHeading = document.getElementById("editor-modal-title");
  const submitBtn = document.getElementById("editor-submit-btn");

  const idInput = document.getElementById("editor-post-id");
  const titleInput = document.getElementById("editor-title");
  const tagsInput = document.getElementById("editor-tags");
  const contentInput = document.getElementById("editor-content");

  setEditorTab("write");

  if (postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (post) {
      titleHeading.textContent = "Edit Post";
      submitBtn.textContent = "Update Post";
      idInput.value = post.id;
      titleInput.value = post.title;
      tagsInput.value = post.tags.join(", ");
      contentInput.value = post.content;
    }
  } else {
    titleHeading.textContent = "Write New Post";
    submitBtn.textContent = "Publish Post";
    idInput.value = "";
    titleInput.value = "";
    tagsInput.value = "";
    contentInput.value = "";
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  setTimeout(() => titleInput.focus(), 60);
}

function setEditorTab(tab) {
  const writeBtn = document.getElementById("tab-editor-write");
  const previewBtn = document.getElementById("tab-editor-preview");
  const textarea = document.getElementById("editor-content");
  const previewBox = document.getElementById("editor-preview-box");
  const toolbar = document.getElementById("editor-toolbar");

  if (tab === "write") {
    writeBtn.className = "px-3 py-1 rounded-md text-xs font-mono font-semibold bg-cyanNeon text-bg";
    previewBtn.className = "px-3 py-1 rounded-md text-xs font-mono text-gray-400 hover:text-white";
    textarea.classList.remove("hidden");
    toolbar.classList.remove("hidden");
    previewBox.classList.add("hidden");
  } else {
    previewBtn.className = "px-3 py-1 rounded-md text-xs font-mono font-semibold bg-emeraldNeon text-bg";
    writeBtn.className = "px-3 py-1 rounded-md text-xs font-mono text-gray-400 hover:text-white";
    textarea.classList.add("hidden");
    toolbar.classList.add("hidden");
    previewBox.classList.remove("hidden");
    previewBox.innerHTML = textarea.value.trim()
      ? renderMarkdown(textarea.value)
      : '<p class="text-gray-500 font-mono text-xs">Nothing to preview yet...</p>';
  }
}

function insertMarkdown(type) {
  const ta = document.getElementById("editor-content");
  const start = ta.selectionStart;
  const end = ta.selectionEnd;
  const selected = ta.value.slice(start, end);
  let insertion = "";

  if (type === "h2") insertion = `\n## ${selected || "Section Heading"}\n`;
  else if (type === "bold") insertion = `**${selected || "bold text"}**`;
  else if (type === "code") insertion = `\`${selected || "command"}\``;
  else if (type === "codeblock") insertion = `\n${FENCE}bash\n${selected || "# your code here"}\n${FENCE}\n`;
  else if (type === "list") insertion = `\n- ${selected || "List item"}\n`;

  ta.value = ta.value.slice(0, start) + insertion + ta.value.slice(end);
  ta.focus();
  ta.selectionStart = ta.selectionEnd = start + insertion.length;
}

function saveBlogPost(event) {
  event.preventDefault();
  if (!isAdmin) {
    openAdminLoginModal();
    return;
  }
  const id = document.getElementById("editor-post-id").value;
  const title = document.getElementById("editor-title").value.trim();
  const tagsRaw = document.getElementById("editor-tags").value;
  const content = document.getElementById("editor-content").value.trim();

  if (!title || !content) return;

  const tags = tagsRaw
    .split(",")
    .map(t => t.trim())
    .filter(Boolean);
  if (tags.length === 0) tags.push("Notes");

  const today = new Date().toISOString().split("T")[0];

  if (id) {
    const idx = blogPosts.findIndex(p => p.id === id);
    if (idx !== -1) {
      blogPosts[idx] = {
        ...blogPosts[idx],
        title,
        tags,
        content
      };
      saveBlogsToStorage();
      closeModal("blog-editor-modal");
      if (currentReadingSlug === blogPosts[idx].slug) {
        openBlogReader(blogPosts[idx].slug);
      } else {
        renderBlogList();
      }
      return;
    }
  }

  // Create new post with unique slug
  let baseSlug = slugify(title);
  let slug = baseSlug;
  let counter = 2;
  while (blogPosts.some(p => p.slug === slug)) {
    slug = `${baseSlug}-${counter++}`;
  }

  const newPost = {
    id: `post-${Date.now()}`,
    slug,
    title,
    date: today,
    tags,
    content
  };

  blogPosts.unshift(newPost);
  saveBlogsToStorage();
  closeModal("blog-editor-modal");
  renderBlogList();
  openBlogReader(newPost.slug);
}

function downloadPostMarkdown(postId) {
  const post = blogPosts.find(p => p.id === postId);
  if (!post) return;
  const mdContent = `# ${post.title}\n\n> Date: ${post.date} | Tags: ${post.tags.join(", ")}\n\n${post.content}\n`;
  triggerFileDownload(`${post.slug}.md`, mdContent, "text/markdown");
}

function exportAllBlogsJSON() {
  if (!isAdmin) {
    openAdminLoginModal();
    return;
  }
  const json = JSON.stringify(blogPosts, null, 2);
  triggerFileDownload("krishna-learning-log-backup.json", json, "application/json");
}

function triggerFileDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Close modals on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal("project-modal");
    closeModal("resume-modal");
    closeModal("blog-editor-modal");
    closeModal("admin-login-modal");
  }
});

// Boot application on window load
window.onload = init;