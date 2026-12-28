"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { MapPin, Search, Plus, Flame, Check } from "lucide-react";
import { demoPosts, type Post } from "@/lib/demo-data";

export default function Home() {
  const [tab, setTab] = useState<"find" | "ask">("find");
  const [search, setSearch] = useState("");
  const [showHero, setShowHero] = useState(false);
  const [posts, setPosts] = useState<Post[]>(demoPosts);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setShowHero(localStorage.getItem("loka_seen_intro") !== "yes");
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  const filtered = useMemo(() => {
    const needle = search.toLowerCase().trim();
    return posts.filter((post) => {
      if (post.type !== tab) return false;
      return !needle || `${post.caption} ${post.place.name}`.toLowerCase().includes(needle);
    });
  }, [posts, search, tab]);

  const react = (id: string, reaction: "fire" | "still_there" | "gone") => {
    setPosts((current) => current.map((post) => {
      if (post.id !== id) return post;
      if (reaction === "fire") return { ...post, fireCount: post.fireCount + 1 };
      return { ...post, freshCount: post.freshCount + (reaction === "still_there" ? 1 : 0),
        goneCount: post.goneCount + (reaction === "gone" ? 1 : 0) };
    }));
  };

  const dismissHero = () => {
    localStorage.setItem("loka_seen_intro", "yes");
    setShowHero(false);
  };

  return (
    <main className="shell">
      {showHero && (
        <section className="hero">
          <button className="hero-close" onClick={dismissHero} aria-label="Dismiss">×</button>
          <p className="eyebrow">LIVE FROM THE STREET</p>
          <h1>Know before<br />you go.</h1>
          <p>Real updates from real people, right where you are.</p>
          <button className="hero-button" onClick={dismissHero}>See what&apos;s nearby</button>
        </section>
      )}

      <header className="topbar">
        <Link className="brand" href="/">loka<span>.</span></Link>
        <div className="location"><MapPin size={15} /> Singapore</div>
      </header>

      <div className="toolbar">
        <div className="tabs" role="tablist">
          <button className={tab === "find" ? "active" : ""} onClick={() => setTab("find")}>Finds</button>
          <button className={tab === "ask" ? "active" : ""} onClick={() => setTab("ask")}>Ask nearby</button>
        </div>
      </div>

      <div className="search-row">
        <Search size={18} />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search places or deals" />
        <button aria-label="Open location"><MapPin size={17} /></button>
      </div>

      <section className="feed" aria-live="polite">
        {filtered.map((post) => (
          <article className="card" key={post.id}>
            {post.type === "find" ? (
              <FindCard post={post} onReact={react} />
            ) : (
              <AskCard post={post} />
            )}
          </article>
        ))}
        {!filtered.length && (
          <div className="empty"><h2>Nothing here yet</h2><p>Try another search or be the first to post.</p></div>
        )}
      </section>

      <Link className="fab" href={`/new?type=${tab}`} aria-label="Create post"><Plus size={27} /></Link>
    </main>
  );
}

function FindCard({ post, onReact }: { post: Post; onReact: (id: string, reaction: "fire" | "still_there" | "gone") => void }) {
  return (
    <article className="find-card">
      <div className="find-copy">
        <Link href={`/post/${post.id}`}><h2>{post.caption}</h2></Link>
        <div className="meta">
          <span className="handle">@{post.author}</span>
          <span>·</span>
          <span className={post.freshness === "fresh" ? "fresh" : "stale"}>{post.relativeTime}</span>
        </div>
        <Link href={`/place/${post.place.slug}`} className="place-name" onClick={(event) => event.stopPropagation()}>{post.place.name}</Link>
        <p className="spot"><Check size={12} /> Taken on the spot</p>
      </div>
      {post.photoUrl && <img src={post.photoUrl} alt="" className="find-photo" />}
      <div className="reactions" onClick={(event) => event.preventDefault()}>
        <button onClick={() => onReact(post.id, "fire")}><Flame size={15} fill="currentColor" /> {post.fireCount}</button>
        <span className="still-label">Still there?</span>
        <button onClick={() => onReact(post.id, "still_there")} aria-label="Still there">Yes · {post.freshCount}</button>
        <button onClick={() => onReact(post.id, "gone")} aria-label="Gone">Gone · {post.goneCount}</button>
      </div>
    </article>
  );
}

function AskCard({ post }: { post: Post }) {
  const unresolved = post.status === "open";
  return (
    <article className="ask-card">
      <div className="ask-head">
        <span className={`status ${post.status}`}>{post.status === "answered" ? "Answered" : unresolved ? "Open" : "Unresolved"}</span>
        <span>{post.replyCount} replies</span>
      </div>
      <Link href={`/post/${post.id}`}><h2>{post.caption}</h2></Link>
      <div className="meta"><Link href={`/place/${post.place.slug}`} onClick={(event) => event.stopPropagation()}>{post.place.name}</Link><span>·</span><span>{post.relativeTime}</span></div>
    </article>
  );
}
