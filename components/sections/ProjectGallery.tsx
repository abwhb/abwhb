"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/doodles";
import { CATEGORIES, PROJECTS, type Project } from "@/content/projects";

const categories = ["All", ...CATEGORIES] as const;
const pageSize = 8;
const number = (i: number) => String(i + 1).padStart(2, "0");
const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
const tapes = ["yellow", "blue", "pink", "green"];

function Artwork({ project, detail = false }: { project: Project; detail?: boolean }) {
  const { id, title } = project;
  if (id === "reels") {
    return <span className="reel-fan">
      {["01", "02", "03"].map((frame) => <img key={frame} src={`/work/${frame}.jpg`} alt="" loading="lazy" />)}
    </span>;
  }
  if (id === "agents") return <Icon name="agent" className="agent-big" />;
  const src = project.previewSrc ?? (id === "whack" ? "/games/whack/intro.webp" : `/work/${id}${detail ? "-detail" : ""}.webp`);
  return <img key={src} src={src} alt={`${title} ${detail ? project.detail : "preview"}`} loading="lazy" decoding="async" />;
}

function ProjectLink({ project }: { project: Project }) {
  if (!project.href) return null;
  const external = !project.href.startsWith("/");
  return <a className="project-link" href={project.href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
    {project.action ?? "visit site"} <span aria-hidden="true">{external ? "↗" : "→"}</span>
  </a>;
}

/** Browse the work as a numbered index or a sheet of prints. */
export function ProjectGallery({ notes }: { notes: Record<string, string> }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");
  const [grid, setGrid] = useState(false);
  const [index, setIndex] = useState(0);
  const [detail, setDetail] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const search = normalize(query);
  const result = PROJECTS.filter((item) =>
    (category === "All" || item.category === category) &&
    (!search || [item.title, item.note, item.keywords, item.category].some((part) => part && normalize(part).includes(search)))
  );
  const project = result[index];
  const start = Math.floor(index / pageSize) * pageSize;
  const visible = result.slice(start, start + pageSize);

  function select(i: number) {
    setIndex(i);
    setDetail(false);
  }

  function inspect(i: number) {
    select(i);
    dialog.current?.showModal();
  }

  function turnPage(offset: number) {
    select(start + offset * pageSize);
    const top = gallery.current?.getBoundingClientRect().top;
    if (top !== undefined && top < 0) gallery.current?.scrollIntoView({ block: "start" });
  }

  function step(offset: number) {
    select((index + result.length + offset) % result.length);
  }

  return (
    <div className="portfolio" ref={gallery}>
      <div className="project-tools">
        <div className="project-filters" role="group" aria-label="Project category">
          {categories.map((name) => (
            <button type="button" key={name} aria-pressed={category === name}
              onClick={() => { setCategory(name); select(0); }}>{name.toLowerCase()}</button>
          ))}
        </div>
        <label className="project-search">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15 15q4 3 7 7M17 9C16-1 1 1 2 10s16 9 15-1Z" /></svg>
          <input type="search" placeholder="find a project" aria-label="Find a project" value={query}
            onChange={(event) => { setQuery(event.target.value); select(0); }} />
        </label>
        <button type="button" className="project-switch" onClick={() => setGrid(!grid)}
          aria-label={grid ? "Show project index" : "Show project grid"} title={grid ? "Show index" : "Show grid"}>
          <svg aria-hidden="true" viewBox="0 0 26 24">
            <path d={grid ? "M3 4h1m5 0 14-1M3 12h1m5 0h14M3 20h1m5 0 14-.5" : "M3 3l8-1v8H3zM16 2l7 1v7h-7zM3 14h8v8l-8-1zM16 14l7-.5v8l-7 .5z"} />
          </svg>
        </button>
      </div>
      {project ? (
        <>
          <div className={grid ? "project-grid" : "project-spread"}>
            <ol className="project-list" start={start + 1} aria-label="Projects">
              {visible.map((item, i) => {
                const n = start + i;
                return (
                  <li key={item.id}>
                    <button type="button" className={grid ? "polaroid" : "project-line"}
                      aria-label={`Preview ${item.title}`} aria-haspopup="dialog" aria-current={n === index && !grid ? "true" : undefined}
                      onPointerEnter={(event) => { if (!grid && event.pointerType === "mouse" && !dialog.current?.open) select(n); }}
                      onFocus={(event) => { if (!grid && event.currentTarget.matches(":focus-visible")) select(n); }}
                      onClick={() => inspect(n)}>
                      {grid && <span className={`tape tape-${tapes[i % tapes.length]}`} />}
                      {grid && <span className="project-art"><Artwork project={item} /></span>}
                      <span className="project-name"><small>{number(n)}</small>{item.title}</span>
                      {!grid && <span className="project-pointer" aria-hidden="true">→</span>}
                    </button>
                  </li>
                );
              })}
            </ol>
            {!grid && (
              <div className="project-print polaroid">
                <span className={`tape tape-${tapes[index % tapes.length]}`} />
                <button type="button" className="project-art" onClick={(event) => {
                    inspect(index);
                    if (project.detail && event.detail && window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) setDetail(true);
                  }} aria-label={`Enlarge ${project.title}`} aria-haspopup="dialog">
                  <Artwork project={project} />
                  {project.detail && <img className="project-flip" alt="" loading="lazy" src={`/work/${project.id}-detail.webp`} />}
                  <span className="project-zoom" aria-hidden="true">⤢</span>
                </button>
                <div className="project-caption">
                  <h3 className="marker-sm">{project.title}</h3>
                  <ProjectLink project={project} />
                </div>
                <p>{project.note}</p>
              </div>
            )}
          </div>
          <div className="project-pages">
            <button type="button" disabled={!start} onClick={() => turnPage(-1)} aria-label="Previous page">← prev</button>
            <span role="status">{number(start)}–{number(start + visible.length - 1)} of {result.length}</span>
            <button type="button" disabled={start + pageSize >= result.length} onClick={() => turnPage(1)} aria-label="Next page">next →</button>
          </div>
          <dialog ref={dialog} className="project-dialog" aria-labelledby="preview-title"
            onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") step(-1);
              if (event.key === "ArrowRight") step(1);
            }}>
            <div className="project-sheet">
              <div className="project-caption">
                <h3 id="preview-title" className="marker-sm">{project.title}</h3>
                <button className="project-close" type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>×</button>
              </div>
              <div className="project-art"><Artwork project={project} detail={detail} /></div>
              <p>{project.note}</p>
              <div className="project-actions">
                {project.detail && <button type="button" aria-pressed={detail} onClick={() => setDetail(!detail)}>
                  {detail ? "← back to cover" : `see ${project.detail} →`}
                </button>}
                <ProjectLink project={project} />
                {notes[project.id] && <a className="project-link" href={notes[project.id]}
                  aria-label={`Read more about ${project.title}`}>{notes[project.id].startsWith("/case-studies/") ? "case study" : "read note"} →</a>}
              </div>
              <div className="project-pages">
                <button type="button" disabled={result.length < 2} onClick={() => step(-1)} aria-label="Previous project">← prev</button>
                <span role="status">{number(index)} of {result.length}</span>
                <button type="button" disabled={result.length < 2} onClick={() => step(1)} aria-label="Next project">next →</button>
              </div>
            </div>
          </dialog>
        </>
      ) : (
        <div className="project-empty">
          <img src="/work/companion.svg" alt="" width="96" height="75" />
          <p role="status">I couldn’t find that one{category !== "All" && ` in ${category.toLowerCase()}`}.</p>
          <button type="button" onClick={() => { setCategory("All"); setQuery(""); select(0); }}>show all projects →</button>
        </div>
      )}
    </div>
  );
}
