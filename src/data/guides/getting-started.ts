import type { Guide } from "../guide.ts"
import { marketplaceAdd, pluginInstall } from "../plugins.ts"

/* AG38: from an empty Windows machine to a first agent task shipped with the workbench
   tools. Every Claude Code claim was checked against code.claude.com/docs on the
   reviewed date; the other tools' steps come from their own READMEs. */

export const GETTING_STARTED: Guide = {
  slug: "getting-started",
  title: "From an empty Windows machine to a shipped task",
  description:
    "Install Claude Code, roadkeep, FreeHarbor and commitclerk on Windows, give a new repository a roadmap, and let a coding agent plan, build, test and commit its first task.",
  eyebrow: "Getting started",
  card: { title: "From an empty machine", accent: "to a shipped task.", line: "Claude Code, roadkeep, FreeHarbor, commitclerk." },
  reviewed: "2026-11-30",
  sections: [
    {
      id: "what-you-get",
      title: "What you end up with",
      blocks: [
        {
          kind: "paragraph",
          runs: [
            "This guide is for a developer on Windows 10 or 11 with nothing installed. At the end, a coding agent picks the next line from a roadmap, implements it, runs the tests and commits it, and the roadmap and changelog stay in one checked format while it does. Each tool below has its own page; this one puts them in the order you need them.",
          ],
        },
        {
          kind: "products",
          items: [
            { id: "roadkeep", role: "Keeps the roadmap and changelog in a format a command enforces, so the agent files and ships work instead of hand-editing Markdown." },
            { id: "freeharbor", role: "Runs Docker on Windows without Docker Desktop, for any project that needs a database or a service." },
            { id: "commitclerk", role: "Writes the commit message from the staged diff, under the title you choose." },
            { id: "claude-tray", role: "Shows how much of your Claude Code rate limit is left, in the tray." },
          ],
        },
      ],
    },
    {
      id: "project-map",
      title: "How the projects fit together",
      blocks: [
        {
          kind: "paragraph",
          runs: [
            "Each project does one job in the same loop: plan the work, build it, test it, commit it, and watch what it cost. They are separate programs that do not call each other; the loop is how they are used together. This guide sets up the three marked “every project”, plus FreeHarbor for projects with containers; the rest join when a project needs them.",
          ],
        },
        {
          kind: "stages",
          stages: [
            {
              title: "Plan",
              text: "Decide what gets built and keep the backlog in a shape an agent can read without reading all of it.",
              items: [
                { id: "roadkeep", role: "Every project: files, orders and closes the work as checked roadmap lines." },
                { id: "claude-code-first", role: "The rules for a project where the agent writes the code and a person decides what gets built." },
              ],
            },
            {
              title: "Build",
              text: "The agent changes the code. These give it what a project needs beyond the editor.",
              items: [
                { id: "freeharbor", role: "Runs the containers a project's services need, and answers the agent's questions about them." },
                { id: "aduzi", role: "Opens SSH sessions, SFTP and port forwards to the machines the code runs on." },
                { id: "polyweave", role: "Makes 3D assets from a declaration of what each must satisfy, checking every render." },
                { id: "urdido", role: "Builds the product's narrated video from a declaration, and rebuilds it when the product changes." },
              ],
            },
            {
              title: "Test",
              text: "A check the agent can run and read, so a change is proven before it is shipped.",
              items: [{ id: "winwright", role: "Drives a Windows app from a test, and reports a check that could not run as its own verdict." }],
            },
            {
              title: "Commit",
              text: "One task, one commit, with a message that says what changed.",
              items: [{ id: "commitclerk", role: "Every project: writes the message from the staged diff, under the title you give it." }],
            },
            {
              title: "Observe",
              text: "What the work cost, where the time went, and whether anyone can find the result.",
              items: [
                { id: "claude-tray", role: "Every project: the rate-limit percentage, always in the tray." },
                { id: "claude-code-usage", role: "What a task costs and how far each plan carries you, measured from session transcripts." },
                { id: "claude-code-time-study", role: "Where the hours went on an AI-assisted project, from session records and git history." },
                { id: "askround", role: "Whether ChatGPT, Gemini, Claude and Perplexity name your product, and beside which rivals." },
              ],
            },
          ],
        },
        { kind: "paragraph", runs: ["Elsewhere in the catalogue, outside this loop:"] },
        {
          kind: "products",
          items: [
            { id: "mini-gpt", role: "A character-level GPT written from scratch in plain Java, for seeing what a language model does inside." },
            { id: "transmiti", role: "PlayStation Remote Play as a Windows app." },
            { id: "modelado", role: "An application: a photo becomes a 3D object or a relief, on your own PC." },
            { id: "revelei", role: "An application: upscale, restore and clean up photos, on your own PC." },
            { id: "piano", role: "An application: a piano Claude Code can write scores for, play and teach from." },
          ],
        },
      ],
    },
    {
      id: "install",
      title: "Install the toolchain",
      blocks: [
        {
          kind: "paragraph",
          runs: ["Open Windows Terminal or PowerShell. ", { code: "winget" }, " ships with Windows 11 and current Windows 10, and installs each tool without a browser."],
        },
        {
          kind: "steps",
          steps: [
            { title: "Git.", runs: ["Git for Windows, which also brings the Git Bash that Claude Code uses to run shell commands."], code: "winget install --id Git.Git -e" },
            { title: "Python.", runs: ["roadkeep needs Python 3.11 or later as ", { code: "python" }, ", and commitclerk runs on it too."], code: "winget install --id Python.Python.3.13 -e" },
            { title: "VS Code.", runs: ["The editor the Claude Code extension runs in. Skip it if you will only use the terminal."], code: "winget install --id Microsoft.VisualStudioCode -e" },
            { title: "Open a new terminal.", runs: ["A terminal opened before an install does not see the new ", { code: "PATH" }, ". Check that each tool answers:"], code: "git --version\npython --version" },
          ],
        },
      ],
    },
    {
      id: "claude-code",
      title: "Claude Code",
      blocks: [
        {
          kind: "steps",
          steps: [
            {
              title: "Install it.",
              runs: [
                "The native installer, from PowerShell, keeps itself up to date. ",
                { code: "winget install Anthropic.ClaudeCode" },
                " works too, but does not update itself: run ",
                { code: "winget upgrade Anthropic.ClaudeCode" },
                " now and then.",
              ],
              code: "irm https://claude.ai/install.ps1 | iex",
            },
            { title: "Check it from a new terminal.", runs: ["With Git for Windows installed, Claude Code runs its shell commands in Git Bash; without it, in PowerShell."], code: "claude --version" },
            {
              title: "Sign in.",
              runs: [
                "Run ",
                { code: "claude" },
                " in any folder and it asks you to log in on first use. A Claude Pro, Max, Team or Enterprise plan works, and so does a Claude Console account with API credits. ",
                { code: "/login" },
                " switches accounts later.",
              ],
              code: "claude",
            },
            {
              title: "Add the VS Code extension.",
              runs: [
                "Search the Extensions view (Ctrl+Shift+X) for Claude Code by Anthropic, or install it from the terminal. It opens Claude Code as a chat panel beside your code, with a history of past sessions.",
              ],
              code: "code --install-extension anthropic.claude-code",
            },
            { title: "Keep the usage in view.", runs: ["Optional: ", { product: "claude-tray" }, " puts the rate-limit percentage in the tray, so a long run of tasks does not stop by surprise."], code: "winget install alegauss.ClaudeCodeTray" },
          ],
        },
      ],
    },
    {
      id: "docker",
      title: "Docker, through FreeHarbor",
      blocks: [
        {
          kind: "paragraph",
          runs: [
            "Skip this section if your project needs no containers. ",
            { product: "freeharbor" },
            " installs the upstream Docker engine in a WSL2 distribution of its own, per user and with no administrator prompt; the WSL2 feature itself may still ask for elevation, and its preflight says so before anything downloads.",
          ],
        },
        {
          kind: "steps",
          steps: [
            { title: "Install.", runs: ["Download ", { text: "FreeHarbor-Setup.exe", href: "https://github.com/alegauss/freeharbor/releases/latest" }, " from the latest release and run it."] },
            { title: "Start the engine.", runs: ["Open FreeHarbor from the tray or the Start menu and press Start engine. On Windows 11 the tray icon starts in the overflow behind the chevron."] },
            { title: "Check it from a new terminal.", runs: [{ code: "docker" }, " resolves in terminals opened after the install."], code: "docker version" },
            {
              title: "Give the agent the read verbs.",
              runs: [
                "The installer leaves a skill in ",
                { code: "%LOCALAPPDATA%\\FreeHarbor\\agent\\" },
                " and copies it nowhere. Copy it where Claude Code finds skills, from Command Prompt. ",
                { code: "freeharbor read" },
                " never changes the engine, which is why it is safe to allow in the permissions step below.",
              ],
              code: 'mkdir "%USERPROFILE%\\.claude\\skills\\freeharbor"\ncopy "%LOCALAPPDATA%\\FreeHarbor\\agent\\SKILL.md" "%USERPROFILE%\\.claude\\skills\\freeharbor\\"',
            },
          ],
        },
      ],
    },
    {
      id: "repository",
      title: "A repository with a roadmap",
      blocks: [
        {
          kind: "steps",
          steps: [
            { title: "Tell git who you are.", runs: ["Once per machine. Every commit carries this name and address."], code: 'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"' },
            { title: "Create the repository.", runs: ["An empty folder under git. Any existing project works the same way."], code: "mkdir my-app\ncd my-app\ngit init" },
            { title: "Start Claude Code in it.", runs: ["From the terminal, or open the folder in VS Code and open the Claude Code panel. Every step from here is typed into that session."], code: "claude" },
            {
              title: "Add this site's plugin marketplace.",
              runs: ["One marketplace carries every plugin listed on ", { text: "the plugins page", href: "/plugins/" }, "."],
              code: marketplaceAdd,
            },
            {
              title: "Install roadkeep.",
              runs: [
                "The install opens a panel where you choose the scope. Choose the project scope, so the repository's ",
                { code: ".claude/settings.json" },
                " carries the plugin and every clone of it is set up. roadkeep needs Python 3.11 or later as ",
                { code: "python" },
                " and installs nothing else.",
              ],
              code: pluginInstall("roadkeep"),
            },
          ],
        },
        { kind: "paragraph", runs: ["Now ask for a roadmap. On a new project roadkeep writes ", { code: "roadkeep.toml" }, " and the empty files it governs under ", { code: "docs/" }, ", the roadmap and the changelog among them; on an existing one it measures your roadmap first and reports what its limits would refuse."] },
        { kind: "prompt", text: "Set up roadkeep in this repository with the prefix APP." },
        { kind: "paragraph", runs: ["Then file the first tasks in plain words. Each one becomes a line with a symptom, a reason and a design section, checked against the limits before it is written."] },
        { kind: "prompt", text: "Add a task to block A: the app has no command that prints its version.\nAdd a task to block A: there is no test suite, so nothing checks a change." },
        { kind: "paragraph", runs: [{ code: "/init" }, " is worth running once the repository has code: Claude reads it and writes a ", { code: "CLAUDE.md" }, " with the build and test commands it finds, which every later session loads."] },
      ],
    },
    {
      id: "permissions",
      title: "Fewer permission prompts",
      blocks: [
        {
          kind: "paragraph",
          runs: [
            "By default Claude Code asks before each file edit and each shell command. Press Shift+Tab in a session to cycle to accept-edits mode, where it creates and edits files in the working directory without asking. For commands, list the ones you trust in the project's ",
            { code: ".claude/settings.json" },
            ", which you commit; ",
            { code: ".claude/settings.local.json" },
            " holds the ones that are yours alone.",
          ],
        },
        {
          kind: "code",
          lang: "json",
          caption: "The commands this guide runs, allowed in .claude/settings.json. Adjust them to your project's test command.",
          code: '{\n  "permissions": {\n    "defaultMode": "acceptEdits",\n    "allow": [\n      "Bash(npm test *)",\n      "Bash(git status *)",\n      "Bash(git diff *)",\n      "Bash(freeharbor read *)"\n    ]\n  }\n}',
        },
        {
          kind: "note",
          tone: "warning",
          runs: [
            "Allow by verb, not by tool. A rule over ",
            { code: "docker" },
            " permits ",
            { code: "docker rm -f -v" },
            " as readily as ",
            { code: "docker ps" },
            ", which is why FreeHarbor's read verbs are a separate command. Leave commits and pushes to ask.",
          ],
        },
      ],
    },
    {
      id: "commits",
      title: "Commits through commitclerk",
      blocks: [
        { kind: "paragraph", runs: [{ product: "commitclerk" }, " reads the staged diff and asks an LLM for a Conventional Commits message, shows it and commits. Pass the title yourself with ", { code: "-m" }, " and it writes only the body."] },
        {
          kind: "steps",
          steps: [
            { title: "Install pipx and commitclerk.", runs: ["pipx installs a Python command in an environment of its own. Open a new terminal after ", { code: "ensurepath" }, "."], code: "python -m pip install --user pipx\npython -m pipx ensurepath\npipx install commitclerk" },
            { title: "Give it a key.", runs: [{ code: "OPENAI_API_KEY" }, " by default, or ", { code: "ANTHROPIC_API_KEY" }, " with ", { code: "--provider anthropic" }, ". ", { code: "setx" }, " keeps it for every new terminal."], code: 'setx OPENAI_API_KEY "sk-..."' },
            { title: "Try it.", runs: [{ code: "--dry-run" }, " prints the message and commits nothing."], code: "git add -A\nclerk --dry-run" },
          ],
        },
        { kind: "paragraph", runs: ["Then tell the agent, once, in ", { code: "CLAUDE.md" }, ", how this project commits:"] },
        { kind: "prompt", text: 'Add to CLAUDE.md: commit with clerk -m "<conventional title>", staging only the files of the task, one task per commit, and never push.' },
      ],
    },
    {
      id: "first-task",
      title: "The first task, end to end",
      blocks: [
        { kind: "paragraph", runs: ["Ask what is next. roadkeep's ", { code: "brief" }, " picks the lowest ready line, briefs its design and marks it in progress, so the agent does not read the whole roadmap to find it."] },
        { kind: "prompt", text: "What should I work on next? Take it, implement it, add a test, and run the tests." },
        { kind: "paragraph", runs: ["Read the diff it shows you. When the tests pass, close the line: ", { code: "ship" }, " moves it to the changelog with what now works, and deletes its design section, in one write."] },
        { kind: "prompt", text: "Ship it with roadkeep, then commit the code and the docs together." },
        {
          kind: "table",
          head: ["Stage", "Who does it", "What checks it"],
          rows: [
            ["Plan", { product: "roadkeep" }, "The line's limits, at the write"],
            ["Implement", "Claude Code", "Your review of the diff"],
            ["Test", "Your test runner", "A red test stops the ship"],
            ["Commit", { product: "commitclerk" }, "You approve the message"],
          ],
        },
      ],
    },
    {
      id: "many-tasks",
      title: "A run of tasks",
      blocks: [
        { kind: "paragraph", runs: ["Once one task has gone through cleanly, the same loop can run on its own. The commit per task is what keeps it reviewable: each one can be read, reverted or pushed by itself."] },
        { kind: "prompt", text: "Work through the roadmap one task at a time: take the next line, implement it, run the tests, ship it, commit it, then take the next. Do not batch commits. Stop when nothing is left or a test stays red." },
        { kind: "note", tone: "note", runs: ["Anything the agent notices along the way, a bug or a missing test, belongs on the roadmap as a new line rather than in the current diff. Ask for that in the same prompt and the backlog grows with what the work revealed."] },
      ],
    },
    {
      id: "parallel",
      title: "Parallel sessions",
      blocks: [
        {
          kind: "paragraph",
          runs: [
            "Two sessions can work at once. In VS Code, Open in New Tab (Ctrl+Shift+Esc) or Open in New Window starts another conversation with its own history. roadkeep marks a line as taken when a session picks it, so the second session is handed a different one.",
          ],
        },
        {
          kind: "paragraph",
          runs: ["Sessions in one folder still share one working tree. To keep their files apart, give each its own git worktree: ", { code: "--worktree" }, " creates one under ", { code: ".claude/worktrees/" }, " on a new branch and starts the session in it."],
        },
        { kind: "code", caption: "One terminal per session; add .claude/worktrees/ to .gitignore first.", code: "claude --worktree version-command\nclaude --worktree test-suite" },
        { kind: "paragraph", runs: ["Each worktree's commits land on its own branch, which you merge as you would any other. ", { text: "The Claude Code documentation", href: "https://code.claude.com/docs/en/worktrees" }, " covers copying ignored files such as ", { code: ".env" }, " into a new worktree."] },
      ],
    },
  ],
}
