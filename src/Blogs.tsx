import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";

// Original sources checked 2026-12-19, additions on 2026-12-31. Each question is a reading prompt.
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
      {
        title: "Deconstructing the Monolith",
        source: "Shopify",
        question:
          "Shopify kept one codebase and enforced boundaries between components instead of moving to microservices. What did each choice cost?",
        url: "https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity",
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
      {
        title: "The data model behind Notion’s flexibility",
        source: "Notion",
        question:
          "In Notion, a block lists its children in one field and names its parent in another. Why is the parent used only for permissions?",
        url: "https://www.notion.com/blog/data-model-behind-notion",
      },
      {
        title: "Rewriting the heart of our sync engine",
        source: "Dropbox",
        question:
          "Dropbox rewrote its sync engine after years of smaller improvements. What had to be true before a rewrite was the right decision?",
        url: "https://dropbox.tech/infrastructure/rewriting-the-heart-of-our-sync-engine",
      },
    ],
  },
  {
    name: "Databases and backend systems",
    articles: [
      {
        title: "Designing robust and predictable APIs with idempotency",
        source: "Stripe",
        question:
          "A client sends a charge request and the connection drops before the response arrives. How does an idempotency key let it retry without charging twice?",
        url: "https://stripe.com/blog/idempotency",
      },
      {
        title: "Online migrations at scale",
        source: "Stripe",
        question:
          "Stripe moved hundreds of millions of subscription records in four steps while writes continued. Why does dual writing come before changing the read paths?",
        url: "https://stripe.com/blog/online-migrations",
      },
      {
        title: "Scaling your API with rate limiters",
        source: "Stripe",
        question:
          "Stripe runs four kinds of limiter. Which ones restrict a single user, and which ones keep part of the fleet free for critical requests?",
        url: "https://stripe.com/blog/rate-limiters",
      },
      {
        title: "Timeouts, retries, and backoff with jitter",
        source: "Amazon Builders’ Library",
        question:
          "A retry helps one client and can overload a server that is already struggling. How do backoff, jitter and a local token bucket limit that?",
        url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
      },
      {
        title:
          "Herding elephants: Lessons learned from sharding Postgres at Notion",
        source: "Notion",
        question:
          "Notion spread its data over 480 logical shards on 32 physical databases, partitioned by workspace ID. Why that key, and why more logical shards than machines?",
        url: "https://www.notion.com/blog/sharding-postgres-at-notion",
      },
      {
        title: "How Figma’s Databases Team Lived to Tell the Scale",
        source: "Figma",
        question:
          "Figma separated logical sharding in the application from physical sharding of the data. What could the team test before any data moved?",
        url: "https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/",
      },
      {
        title: "Partitioning GitHub’s relational databases to handle scale",
        source: "GitHub",
        question:
          "GitHub grouped tables into schema domains and enforced the boundaries with SQL linters before moving any data. How did that make the later split of its main cluster safe?",
        url: "https://github.blog/engineering/infrastructure/partitioning-githubs-relational-databases-scale/",
      },
      {
        title: "Scaling Slack’s Job Queue",
        source: "Slack",
        question:
          "Slack’s job queue once needed free Redis memory to take a job off the queue. How did placing Kafka in front of Redis remove that failure?",
        url: "https://slack.engineering/scaling-slacks-job-queue/",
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
      {
        title: "October 21 post-incident analysis",
        source: "GitHub",
        question:
          "A network break of 43 seconds led to more than 24 hours of degraded service. Why did GitHub put data integrity ahead of a faster recovery?",
        url: "https://github.blog/news-insights/company-news/oct21-post-incident-analysis/",
      },
      {
        title: "Postmortem of database outage of January 31",
        source: "GitLab",
        question:
          "GitLab lost production data after a data directory was removed on the primary database. Which backup procedures actually worked when they were needed?",
        url: "https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/",
      },
      {
        title: "More details about the October 4 outage",
        source: "Meta",
        question:
          "A maintenance command disconnected Facebook’s backbone network. Why did the DNS servers then withdraw themselves from the internet, and how did that slow the repair?",
        url: "https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/",
      },
      {
        title: "Slack’s Outage on January 4th 2021",
        source: "Slack",
        question:
          "During this outage, Slack’s dashboards and alerts became unavailable too. What does that suggest about where monitoring should run?",
        url: "https://slack.engineering/slacks-outage-on-january-4th-2021/",
      },
      {
        title: "Deploys at Slack",
        source: "Slack",
        question:
          "Slack sends each build to internal users, then to about 2% of traffic, then to everyone in steps. What do they check between steps, and when do they roll back before investigating?",
        url: "https://slack.engineering/deploys-at-slack/",
      },
    ],
  },
  {
    name: "Engineering practice and leadership",
    articles: [
      {
        title: "Choose Boring Technology",
        source: "Dan McKinley",
        question:
          "McKinley gives every company about three innovation tokens. Where would your team spend them, and where is it spending them without noticing?",
        url: "https://mcfunley.com/choose-boring-technology",
      },
      {
        title:
          "Write five, then synthesize: good engineering strategy is boring",
        source: "Will Larson",
        question:
          "Larson suggests writing five design documents and pulling out what they share. Which technical question has your team argued about more than once?",
        url: "https://lethain.com/good-engineering-strategy-is-boring/",
      },
      {
        title: "The Product-Minded Software Engineer",
        source: "The Pragmatic Engineer",
        question:
          "Orosz lists traits of engineers who want to know why a product is built. Which one would change how you handle edge cases?",
        url: "https://blog.pragmaticengineer.com/the-product-minded-engineer/",
      },
      {
        title: "Being Glue",
        source: "Tanya Reilly",
        question:
          "Reilly describes work that makes a team succeed and is often less promotable. Who does it on your team, and how is it recognized?",
        url: "https://noidea.dog/glue",
      },
      {
        title: "Get your work recognized: write a brag document",
        source: "Julia Evans",
        question:
          "Evans keeps a running list of what she did and what came of it. What from your last six months would you have forgotten without one?",
        url: "https://jvns.ca/blog/brag-documents/",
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
        Explore architecture decisions, production incidents and engineering
        practice. Each article opens on the original site in a new tab.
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
