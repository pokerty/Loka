import Link from "next/link";
import { ArrowLeft, Flame, Check } from "lucide-react";
import { demoPosts } from "@/lib/demo-data";

export function generateStaticParams() {
  return demoPosts.map((post) => ({ id: post.id }));
}

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = demoPosts.find((item) => item.id === id) ?? demoPosts[0];

  return (
    <main className="page">
      <header className="page-header">
        <Link className="back" href="/" aria-label="Back"><ArrowLeft size={18} /></Link>
        <h1>{post.type === "find" ? "Find" : "Ask nearby"}</h1>
      </header>

      {post.photoUrl && <img className="detail-photo" src={post.photoUrl} alt="" />}
      <h1 className="detail-caption">{post.caption}</h1>
      <Link className="detail-place" href={`/place/${post.place.slug}`}>{post.place.name}</Link>
      <p className="detail-meta">@{post.author} · {post.relativeTime}</p>
      {post.type === "find" && (
        <>
          <p className="spot"><Check size={12} /> Taken on the spot</p>
          <div className="reactions" style={{ position: "static", marginTop: 18 }}>
            <button><Flame size={15} fill="currentColor" /> {post.fireCount}</button>
            <span className="still-label">Still there?</span>
            <button>Yes · {post.freshCount}</button>
            <button>Gone · {post.goneCount}</button>
          </div>
        </>
      )}

      {post.type === "ask" && (
        <section style={{ marginTop: 30 }}>
          <h2 style={{ fontFamily: "Georgia, serif" }}>Replies</h2>
          <div className="reply"><strong>@mint-bun</strong><p>It&apos;s about a 15-minute wait near the entrance.</p></div>
          <div className="reply"><strong>@city-rider</strong><p>Much quieter now. Around 5 minutes.</p></div>
        </section>
      )}

      <button style={{ border: 0, background: "none", color: "#9a3d31", marginTop: 30, padding: 0 }}>Report post</button>
    </main>
  );
}
