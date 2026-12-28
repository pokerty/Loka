import { Suspense } from "react";
import Composer from "./composer";

type NewPostPageProps = {
  searchParams: Promise<{ type?: string }>;
};

export default function NewPostPage({ searchParams }: NewPostPageProps) {
  return (
    <Suspense fallback={<main className="page">Loading composer…</main>}>
      <NewPostComposer searchParams={searchParams} />
    </Suspense>
  );
}

async function NewPostComposer({ searchParams }: NewPostPageProps) {
  const { type } = await searchParams;
  return <Composer initialType={type === "ask" ? "ask" : "find"} />;
}
