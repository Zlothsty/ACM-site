// Easy-to-edit assets & data for Eventropolis
window.EVENTROPOLIS = {
  images: {
    // Replace these paths with your PNGs/JPGs. The UI falls back to emoji if images are missing.
    background: "public/bg.png",
    envelope: "public/icons/envelope.png",
    chest: "public/icons/chest.png",
    star: "public/icons/star.png",
    backpack: "public/icons/backpack.png",
    question: "public/icons/question.png",
    trophy: "public/icons/trophy.png",
    avatarA: "public/avatars/a.png",
    avatarB: "public/avatars/b.png"
  },

  // 12 columns × 8 rows board. Place tiles by col/row (1-based). type= envelope|chest|star|backpack|question
  tiles: [
    { id:"t1", type:"star", col:1, row:1 },
    { id:"t2", type:"envelope", col:3, row:1, badge:1, eventId:"e-mail-1" },
    { id:"t3", type:"chest", col:5, row:1 },
    { id:"t4", type:"question", col:7, row:1 },
    { id:"t5", type:"envelope", col:9, row:1, badge:1, eventId:"e-mail-2" },
    { id:"t6", type:"backpack", col:11, row:1 },

    { id:"t7", type:"envelope", col:1, row:3, badge:1, eventId:"e-mail-3" },
    { id:"t8", type:"chest", col:1, row:5 },
    { id:"t9", type:"star", col:1, row:7 },

    { id:"t10", type:"envelope", col:12, row:3, badge:1, eventId:"e-mail-4" },
    { id:"t11", type:"chest", col:12, row:5 },

    { id:"t12", type:"question", col:7, row:8 },
    { id:"t13", type:"envelope", col:9, row:8, badge:1, eventId:"e-mail-5" },
    { id:"t14", type:"backpack", col:11, row:8 },
    { id:"t15", type:"star", col:12, row:8 }
  ],

  // Leaderboard config
  title: "EVENTROPOLIS",
  leaderboard: [
    { place:1, name:"Eto", avatar:"public/avatars/a.png", score: 1200 },
    { place:2, name:"Remerson", avatar:"public/avatars/b.png", score: 980 },
    { place:3, name:"Aiden", avatar:"public/avatars/a.png", score: 820 },
    { place:4, name:"Nova", avatar:"public/avatars/b.png", score: 700 }
  ],

  // Map tile -> event details used by the sign-up modal
  events: {
    "e-mail-1": { title:"Robotics Meetup", body:"Sign up to attend this month's hands-on robotics workshop." },
    "e-mail-2": { title:"AI Colloquium", body:"Reserve a seat for the ACM AI Colloquium. Limited slots." },
    "e-mail-3": { title:"Hack Night", body:"Bring your laptop—we'll prototype and pizza." },
    "e-mail-4": { title:"Design Crit", body:"Peer feedback on your latest UI mockups." },
    "e-mail-5": { title:"Career Fair", body:"Instant registration for the fall tech career fair." }
  }
};
