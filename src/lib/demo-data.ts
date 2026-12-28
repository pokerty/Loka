export type Post = {
  id: string;
  type: "find" | "ask";
  caption: string;
  author: string;
  place: { name: string; slug: string };
  relativeTime: string;
  freshness: "fresh" | "old";
  photoUrl?: string;
  fireCount: number;
  freshCount: number;
  goneCount: number;
  status: "open" | "answered";
  replyCount: number;
};

export const demoPosts: Post[] = [
  { id: "kopi-toast", type: "find", caption: "$2 kopi + kaya toast", author: "mango-42", place: { name: "Ya Kun Kaya Toast", slug: "ya-kun-kaya-toast" }, relativeTime: "8 min ago", freshness: "fresh", photoUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80", fireCount: 24, freshCount: 18, goneCount: 1, status: "open", replyCount: 0 },
  { id: "chicken-rice", type: "find", caption: "Chicken rice is $6.50 today", author: "green-wave", place: { name: "Tiong Bahru Market", slug: "tiong-bahru-market" }, relativeTime: "23 min ago", freshness: "fresh", photoUrl: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=300&q=80", fireCount: 12, freshCount: 9, goneCount: 0, status: "open", replyCount: 0 },
  { id: "ramen-queue", type: "find", caption: "Queue is only 10 mins right now", author: "night-bus", place: { name: "Ichiran Ramen", slug: "ichiran-ramen" }, relativeTime: "1 hr ago", freshness: "old", photoUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=300&q=80", fireCount: 31, freshCount: 14, goneCount: 4, status: "open", replyCount: 0 },
  { id: "lunch-crowd", type: "ask", caption: "How crowded is the lunch queue at 12:30?", author: "quiet-fan", place: { name: "Chinatown Complex", slug: "chinatown-complex" }, relativeTime: "14 min ago", freshness: "fresh", fireCount: 0, freshCount: 0, goneCount: 0, status: "open", replyCount: 3 },
  { id: "egg-tarts", type: "ask", caption: "Anyone know if egg tarts are sold out yet?", author: "sea-shell", place: { name: "Tiong Bahru Bakery", slug: "tiong-bahru-bakery" }, relativeTime: "2 hrs ago", freshness: "old", fireCount: 0, freshCount: 0, goneCount: 0, status: "answered", replyCount: 5 },
];
