import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { demoPosts } from "@/lib/demo-data";
import type { Metadata } from "next";

export function generateStaticParams() {
  return [...new Set(demoPosts.map((post) => post.place.slug))].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const name = slug.split("-").map((word) => word[0]?.toUpperCase() + word.slice(1)).join(" ");
  const count = demoPosts.filter((post) => post.place.slug === slug).length;
  return { title: `${name} — Loka`, description: `Live finds and questions for ${name}.`, robots: count < 3 ? "noindex" : "index, follow" };
}

export default async function PlacePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = demoPosts.filter((post) => post.place.slug === slug);
  const name = posts[0]?.place.name ?? slug.split("-").map((word) => word[0]?.toUpperCase() + word.slice(1)).join(" ");

  return (
    <main className="page">
      <header className="page-header">
        <Link className="back" href="/" aria-label="Back"><ArrowLeft size={18} /></Link>
        <h1>{name}</h1>
      </header>
      <div className="feed" style={{ marginTop: 12 }}>
        {posts.map((post) => (
          <Link className="card" key={post.id} href={`/post/${post.id}`} style={{ padding: 16 }}>
            <span style={{ color: "#6e7f7b", fontSize: 12 }}>{post.type === "find" ? "Find" : "Ask"} · {post.relativeTime}</span>
            <h2 style={{ fontFamily: "Georgia, serif", margin: "8px 0" }}>{post.caption}</h2>
          </Link>
        ))}
        {!posts.length && <div className="empty"><h2>No updates here yet</h2><p>Be the first to share a find or ask nearby.</p></div>}
      </div>
    </main>
  );
}
