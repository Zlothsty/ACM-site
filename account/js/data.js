/* All mock data for the app */
window.ACM_DATA = {
  user: {
    name: "Eto",
    level: 30,
    dateStr: "Dec 10th",
    xp: 50,
    avatarUrl: "/public/avatars/player.png"
  },
  items: [
    { id: "potion", name: "Potion", icon: "/public/icons/potion.png" },
    { id: "book", name: "Notebook", icon: "/public/icons/book.png" },
    { id: "key", name: "Key", icon: "/public/icons/key.png" },
    { id: "camera", name: "Camera", icon: "/public/icons/camera.png" },
    { id: "map", name: "Map", icon: "/public/icons/map.png" },
    { id: "badge", name: "Guild Pin", icon: "/public/icons/pin.png" },
    { id: "lantern", name: "Lantern", icon: "/public/icons/lantern.png" },
    { id: "shoes", name: "Shoes", icon: "/public/icons/shoes.png" },
    { id: "watch", name: "Watch", icon: "/public/icons/watch.png" },
    { id: "ring", name: "Ring", icon: "/public/icons/ring.png" }
  ],
  badges: [
    { id: "starter", name: "Starter", icon: "/public/icons/badge1.png" },
    { id: "silver", name: "Silver", icon: "/public/icons/badge2.png" }
  ],
  friends: [
    { id: "f1", name: "Beridoo", status: "online", avatar: "/public/avatars/a1.png" },
    { id: "f2", name: "Remnion", status: "offline", avatar: "/public/avatars/a2.png" }
  ],
  friendRequests: [
    { id: "r1", name: "Nova", avatar: "/public/avatars/a3.png" },
    { id: "r2", name: "Kai", avatar: "/public/avatars/a4.png" }
  ],
  events: [
    { id: "e1", date: "2025-08-05", title: "Doha Tech Fair", signedUp: true },
    { id: "e2", date: "2025-08-19", title: "Global Hackathon", signedUp: false },
    { id: "e3", date: "2025-08-21", title: "Cloud Meetup", signedUp: true },
    { id: "e4", date: "2025-08-21", title: "Evening Coffee", signedUp: true }
  ],
  savedPosts: [
    { id: "p1", title: "Technology Innovation", date: "5/10/25", body: "Lorem ipsum saw man horse house attend sign up bla bla zebra horse. More details about the innovation story and how it impacted the team." },
    { id: "p2", title: "Global Hackathon", date: "11/02/25", body: "We joined a global hackathon and built something neat. Highlights, learnings, and takeaways are summarized here." },
    { id: "p3", title: "Space Journey", date: "7/21/25", body: "A photo diary about a night sky and an unknown craft. Thoughts about creativity and curiosity." }
  ],
  pinAssets: [
    { id: "certificate", label: "Certificate", img: "/public/pins/certificate.png", w: 240, h: 160 },
    { id: "poster", label: "Poster", img: "/public/pins/poster.png", w: 160, h: 220 },
    { id: "photo", label: "Photo", img: "/public/pins/photo.png", w: 160, h: 220 },
    { id: "medal-gold", label: "Gold Medal", img: "/public/pins/medal-gold.png", w: 64, h: 64 },
    { id: "medal-silver", label: "Silver Medal", img: "/public/pins/medal-silver.png", w: 64, h: 64 },
    { id: "medal-bronze", label: "Bronze Medal", img: "/public/pins/medal-bronze.png", w: 64, h: 64 }
  ]
};
