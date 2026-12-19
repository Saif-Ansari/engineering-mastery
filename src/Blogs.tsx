import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";

// Original sources checked 2026-12-19. Each question is a reading prompt.
const categories = [
  {
    name: "Microfrontends and architecture",
    articles: [
      {
        title: "Server-side rendering micro-frontends – the architecture",
        source: "AWS Compute Blog",
        question:
          "AWS assembles HTML from independently owned services. What should the page show if one fragment arrives late?",
        url: "https://aws.amazon.com/blogs/compute/server-side-rendering-micro-frontends-the-architecture/",
      },
      {
        title: "Building the Future of Our Desktop Apps",
        source: "Spotify",
        question:
          "Spotify moved away from a separate iframe for each page. What made sharing the web player worth giving up that isolation?",
        url: "https://engineering.atspotify.com/2021/04/building-the-future-of-our-desktop-apps",
      },
      {
        title: "How Vercel adopted microfrontends",
        source: "Vercel",
        question:
          "Why did Vercel split by route instead of by widget, and what did that choice cost users navigating between apps?",
        url: "https://vercel.com/blog/how-vercel-adopted-microfrontends",
      },
      {
        title: "Tech stack rebuild for a new Facebook.com",
        source: "Meta",
        question:
          "How did Facebook keep styles next to components while reducing homepage CSS by 80%?",
        url: "https://engineering.fb.com/2020/05/08/web/facebook-redesign/",
      },
    ],
  },
  {
    name: "Rendering and performance",
    articles: [
      {
        title: "Crafting a high-performance TV user interface using React",
        source: "Netflix",
        question:
          "How did limited memory and processing power on older TVs change the way Netflix measured and optimized rendering?",
        url: "https://netflixtechblog.com/crafting-a-high-performance-tv-user-interface-using-react-3350e5a6ad3b",
      },
      {
        title:
          "How QuintoAndar reduced INP by 80%, increasing conversions by 36%",
        source: "QuintoAndar · web.dev",
        question:
          "How did the team isolate a four-second delay in property search and decide which work could wait until after the next paint?",
        url: "https://web.dev/case-studies/quintoandar-inp",
      },
      {
        title: "The uphill climb of making diff lines performant",
        source: "GitHub",
        question:
          "When a pull request has thousands of lines, which reusable React components become too expensive to render per line?",
        url: "https://github.blog/engineering/architecture-optimization/the-uphill-climb-of-making-diff-lines-performant/",
      },
      {
        title: "WebAssembly cut Figma’s load time by 3x",
        source: "Figma",
        question:
          "When Figma switched from asm.js to WebAssembly, how much of the speedup came from downloading less versus compiling faster?",
        url: "https://www.figma.com/blog/webassembly-cut-figmas-load-time-by-3x/",
      },
    ],
  },
  {
    name: "Real-time state and collaboration",
    articles: [
      {
        title: "How Figma’s multiplayer technology works",
        source: "Figma",
        question:
          "What happens when two designers change different properties of a shape? What if both change its color?",
        url: "https://www.figma.com/blog/how-figmas-multiplayer-technology-works/",
      },
      {
        title: "When a rewrite isn’t: rebuilding Slack on the desktop",
        source: "Slack",
        question:
          "Why did Slack give each workspace its own Redux store, and how did that help one window serve several workspaces?",
        url: "https://slack.engineering/rebuilding-slack-on-the-desktop/",
      },
    ],
  },
  {
    name: "Scaling and incident response",
    articles: [
      {
        title: "How Discord Stores Trillions of Messages",
        source: "Discord",
        question:
          "How did Discord move messages to a new database while people kept chatting?",
        url: "https://discord.com/blog/how-discord-stores-trillions-of-messages",
      },
      {
        title: "Details of the Cloudflare outage on July 2, 2019",
        source: "Cloudflare",
        question:
          "How did one rule affect so many sites, and how could a staged rollout limit the damage?",
        url: "https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/",
      },
    ],
  },
];

export function Blogs() {
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const groups = categories
    .filter(({ name }) => !category || name === category)
    .map(({ name, articles }) => ({
      name,
      articles: articles.filter(({ title, source, question }) =>
        [name, title, source, question].join(" ").toLowerCase().includes(term),
      ),
    }))
    .filter(({ articles }) => articles.length);
  const count = groups.reduce((sum, group) => sum + group.articles.length, 0);

  return (
    <>
      <h1>Engineering Blogs</h1>
      <p className="coverage">
        Explore architecture decisions and production incidents. Each article
        opens on the original site in a new tab.
      </p>
      <search className="blogFilters">
        <div>
          <label htmlFor="article-search">Search articles</label>
          <div className="search">
            <Search aria-hidden="true" />
            <input
              id="article-search"
              type="search"
              placeholder="Title, company or topic"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
        <div>
          <label htmlFor="article-category">Category</label>
          <select
            id="article-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map(({ name }) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
      </search>
      <div className="blogResults">
        <p role="status">
          {count
            ? `${count} ${count === 1 ? "article" : "articles"}`
            : "No matching articles"}
        </p>
        {(category || query) && (
          <button
            type="button"
            onClick={() => {
              setCategory("");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {groups.map(({ name, articles }) => (
        <section key={name} className="blogGroup">
          <h2>{name}</h2>
          {articles.map(({ title, source, question, url }) => (
            <a
              className="row"
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <small>{source}</small>
                {title}
                <em>{question}</em>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </section>
      ))}
    </>
  );
}
