import { useState } from "react";

const COLORS = {
  bg: "#0a0a0f",
  surface: "#13131a",
  card: "#1a1a24",
  border: "#2a2a3a",
  accent: "#ff4785",
  accentDark: "#c93068",
  accentGlow: "#ff478520",
  gold: "#f5c842",
  text: "#f0f0f8",
  muted: "#7070a0",
  online: "#2dd4a0",
};

const creators = [
  { id: 1, name: "آریا رستمی", handle: "@aria_art", avatar: "AR", price: 99000, subs: 12400, posts: 234, bio: "عکاس و طراح گرافیک | محتوای انحصاری هر روز", verified: true, online: true, cover: "#1a0a2e", categories: ["هنر", "عکاسی"] },
  { id: 2, name: "نیلوفر حسینی", handle: "@nilufar", avatar: "NH", price: 150000, subs: 8900, posts: 189, bio: "یوگا | سبک زندگی | تناسب اندام", verified: true, online: false, cover: "#0a1a2e", categories: ["ورزش", "سلامت"] },
  { id: 3, name: "کوروش علی‌پور", handle: "@kourosh_music", avatar: "KA", price: 75000, subs: 23100, posts: 412, bio: "موزیسین | آهنگساز | درس‌های آنلاین موسیقی", verified: false, online: true, cover: "#1a2a0a", categories: ["موسیقی"] },
  { id: 4, name: "شادی محمدی", handle: "@shadi_chef", avatar: "SM", price: 50000, subs: 18600, posts: 567, bio: "سرآشپز | دستورپخت‌های مخفی | آموزش آشپزی", verified: true, online: false, cover: "#2a1a0a", categories: ["آشپزی"] },
];

const posts = [
  { id: 1, creatorId: 1, creator: "آریا رستمی", handle: "@aria_art", avatar: "AR", time: "۲ ساعت پیش", locked: false, likes: 847, comments: 43, type: "image", content: "سری جدید عکس‌های شهری - نور طلایی غروب تهران ✨", emoji: "🌆" },
  { id: 2, creatorId: 2, creator: "نیلوفر حسینی", handle: "@nilufar", avatar: "NH", time: "۵ ساعت پیش", locked: true, likes: 1203, comments: 89, type: "video", content: "ویدیوی کامل تمرین مورنینگ یوگا - ۴۵ دقیقه", emoji: "🧘" },
  { id: 3, creatorId: 3, creator: "کوروش علی‌پور", handle: "@kourosh_music", avatar: "KA", time: "دیروز", locked: false, likes: 2341, comments: 156, type: "audio", content: "اولین پیش‌نمایش آلبوم جدیدم! نظرتون چیه؟ 🎵", emoji: "🎶" },
  { id: 4, creatorId: 1, creator: "آریا رستمی", handle: "@aria_art", avatar: "AR", time: "۳ روز پیش", locked: true, likes: 654, comments: 28, type: "image", content: "آموزش کامل ادیت عکس با فتوشاپ - ۱۲ تکنیک پیشرفته", emoji: "🎨" },
  { id: 5, creatorId: 4, creator: "شادی محمدی", handle: "@shadi_chef", avatar: "SM", time: "۴ روز پیش", locked: false, likes: 3201, comments: 234, type: "image", content: "دستورپخت کیک شکلاتی ۵ لایه‌ای - ویژه مناسبت‌ها 🎂", emoji: "🍰" },
];

const messages = [
  { id: 1, from: "آریا رستمی", avatar: "AR", text: "سلام! از حمایتت ممنونم 🙏", time: "الان", read: false },
  { id: 2, from: "نیلوفر حسینی", avatar: "NH", text: "ویدیوی جدید آپلود شد!", time: "۱۰ دقیقه", read: true },
  { id: 3, from: "کوروش علی‌پور", avatar: "KA", text: "پیش‌نمایش آلبوم جدید 🎸", time: "۱ ساعت", read: true },
];

const notifications = [
  { id: 1, text: "آریا یک پست جدید آپلود کرد", time: "۵ دقیقه پیش", icon: "📸" },
  { id: 2, text: "اشتراک شما با نیلوفر تمدید شد", time: "۲ ساعت پیش", icon: "✅" },
  { id: 3, text: "کوروش یک زندگی استریم شروع کرد!", time: "دیروز", icon: "🔴" },
];

function Avatar({ initials, size = 40, color = COLORS.accent }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: `linear-gradient(135deg, ${color}, ${color}88)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: size * 0.32, color: "#fff", flexShrink: 0, border: `2px solid ${color}44` }}>
      {initials}
    </div>
  );
}

function OnlineDot({ online }) {
  if (!online) return null;
  return <div style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS.online, border: `2px solid ${COLORS.surface}`, position: "absolute", bottom: 0, right: 0 }} />;
}

function Badge({ text, color = COLORS.accent }) {
  return (
    <span style={{ background: `${color}22`, color, fontSize: 11, padding: "2px 8px", borderRadius: 20, fontWeight: 600, border: `1px solid ${color}44` }}>{text}</span>
  );
}

function FeedPost({ post, onLike, liked }) {
  const [likedLocal, setLiked] = useState(liked);
  const [count, setCount] = useState(post.likes);

  const handleLike = () => {
    setLiked(!likedLocal);
    setCount(c => likedLocal ? c - 1 : c + 1);
  };

  return (
    <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 16, overflow: "hidden", marginBottom: 16 }}>
      <div style={{ padding: "16px 16px 12px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ position: "relative" }}>
          <Avatar initials={post.avatar} size={44} />
          <OnlineDot online={post.id % 2 === 1} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontWeight: 700, color: COLORS.text, fontSize: 15 }}>{post.creator}</span>
            {post.creatorId === 1 && <span style={{ color: COLORS.gold, fontSize: 14 }}>✓</span>}
          </div>
          <div style={{ color: COLORS.muted, fontSize: 13 }}>{post.handle} · {post.time}</div>
        </div>
        <button style={{ background: "none", border: "none", color: COLORS.muted, cursor: "pointer", fontSize: 18 }}>···</button>
      </div>

      {post.locked ? (
        <div style={{ margin: "0 16px", background: `linear-gradient(135deg, ${COLORS.bg}, #1a0a20)`, borderRadius: 12, padding: "40px 20px", textAlign: "center", border: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>{post.emoji}</div>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🔒</div>
          <div style={{ color: COLORS.muted, fontSize: 14, marginBottom: 16 }}>این محتوا قفل است</div>
          <button style={{ background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentDark})`, border: "none", borderRadius: 24, padding: "10px 28px", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>
            اشتراک بگیر
          </button>
        </div>
      ) : (
        <div style={{ margin: "0 16px", background: `linear-gradient(135deg, ${COLORS.bg}88, ${COLORS.card})`, borderRadius: 12, padding: "40px 20px", textAlign: "center", border: `1px solid ${COLORS.border}44` }}>
          <div style={{ fontSize: 64, marginBottom: 8 }}>{post.emoji}</div>
          <Badge text={post.type === "image" ? "📸 عکس" : post.type === "video" ? "🎬 ویدیو" : "🎵 صدا"} />
        </div>
      )}

      <div style={{ padding: "12px 16px" }}>
        <p style={{ color: COLORS.text, fontSize: 14, lineHeight: 1.6, margin: "0 0 12px" }}>{post.content}</p>
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <button onClick={handleLike} style={{ background: "none", border: "none", color: likedLocal ? COLORS.accent : COLORS.muted, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: likedLocal ? 700 : 400 }}>
            {likedLocal ? "❤️" : "🤍"} {count.toLocaleString("fa")}
          </button>
          <button style={{ background: "none", border: "none", color: COLORS.muted, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 14 }}>
            💬 {post.comments.toLocaleString("fa")}
          </button>
          <button style={{ background: "none", border: "none", color: COLORS.muted, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 14 }}>
            🔗 اشتراک‌گذاری
          </button>
        </div>
      </div>
    </div>
  );
}

function CreatorCard({ creator, onSubscribe, subscribed }) {
  const [sub, setSub] = useState(subscribed);
  return (
    <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 16, overflow: "hidden" }}>
      <div style={{ height: 80, background: creator.cover, position: "relative" }}>
        <div style={{ position: "absolute", bottom: -24, left: 16 }}>
          <div style={{ position: "relative" }}>
            <Avatar initials={creator.avatar} size={48} />
            <OnlineDot online={creator.online} />
          </div>
        </div>
        {creator.verified && (
          <div style={{ position: "absolute", top: 8, right: 8, background: COLORS.accent, borderRadius: 20, padding: "2px 10px", fontSize: 12, color: "#fff", fontWeight: 700 }}>✓ تأیید شده</div>
        )}
      </div>
      <div style={{ padding: "28px 16px 16px" }}>
        <div style={{ fontWeight: 700, color: COLORS.text, fontSize: 15 }}>{creator.name}</div>
        <div style={{ color: COLORS.muted, fontSize: 13, marginBottom: 6 }}>{creator.handle}</div>
        <p style={{ color: COLORS.muted, fontSize: 13, lineHeight: 1.5, margin: "0 0 10px" }}>{creator.bio}</p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
          {creator.categories.map(c => <Badge key={c} text={c} color={COLORS.accent} />)}
        </div>
        <div style={{ display: "flex", gap: 16, marginBottom: 14 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 700, color: COLORS.text, fontSize: 16 }}>{(creator.subs / 1000).toFixed(1)}K</div>
            <div style={{ color: COLORS.muted, fontSize: 12 }}>مشترک</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 700, color: COLORS.text, fontSize: 16 }}>{creator.posts}</div>
            <div style={{ color: COLORS.muted, fontSize: 12 }}>پست</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 700, color: COLORS.gold, fontSize: 16 }}>{creator.price.toLocaleString("fa")} ت</div>
            <div style={{ color: COLORS.muted, fontSize: 12 }}>ماهیانه</div>
          </div>
        </div>
        <button
          onClick={() => setSub(!sub)}
          style={{ width: "100%", padding: "10px", borderRadius: 12, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 14, background: sub ? COLORS.border : `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentDark})`, color: sub ? COLORS.muted : "#fff", transition: "all 0.2s" }}
        >
          {sub ? "✓ مشترک هستید" : "اشتراک بگیر"}
        </button>
      </div>
    </div>
  );
}

function Sidebar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "feed", icon: "🏠", label: "فید" },
    { id: "explore", icon: "🔍", label: "کاوش" },
    { id: "messages", icon: "💬", label: "پیام‌ها", badge: 1 },
    { id: "notifications", icon: "🔔", label: "اعلان‌ها", badge: 3 },
    { id: "profile", icon: "👤", label: "پروفایل" },
  ];

  return (
    <div style={{ width: 200, background: COLORS.surface, borderRight: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", padding: "20px 12px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 8px 24px", borderBottom: `1px solid ${COLORS.border}`, marginBottom: 16 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>⭐</div>
        <span style={{ fontWeight: 800, fontSize: 17, color: COLORS.text }}>FanSpace</span>
      </div>
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => setActiveTab(tab.id)}
          style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 12px", borderRadius: 12, border: "none", cursor: "pointer", background: activeTab === tab.id ? `${COLORS.accent}22` : "none", color: activeTab === tab.id ? COLORS.accent : COLORS.muted, fontWeight: activeTab === tab.id ? 700 : 400, fontSize: 14, textAlign: "right", width: "100%", marginBottom: 4, position: "relative", transition: "all 0.15s" }}>
          <span style={{ fontSize: 18 }}>{tab.icon}</span>
          <span>{tab.label}</span>
          {tab.badge && (
            <span style={{ marginRight: "auto", background: COLORS.accent, color: "#fff", borderRadius: 20, padding: "1px 7px", fontSize: 11, fontWeight: 800 }}>{tab.badge}</span>
          )}
        </button>
      ))}
      <div style={{ marginTop: "auto", padding: "16px 8px 0", borderTop: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar initials="شم" size={36} color="#6a4fa0" />
          <div>
            <div style={{ color: COLORS.text, fontSize: 13, fontWeight: 600 }}>شما</div>
            <div style={{ color: COLORS.muted, fontSize: 11 }}>@user_me</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("feed");
  const [searchQ, setSearchQ] = useState("");
  const [subscribed, setSubscribed] = useState({ 1: true });
  const [msgInput, setMsgInput] = useState("");
  const [selectedChat, setSelectedChat] = useState(null);
  const [chatHistory, setChatHistory] = useState({
    0: [{ from: "آریا رستمی", text: "سلام! از حمایتت ممنونم 🙏", me: false }]
  });

  const sendMsg = () => {
    if (!msgInput.trim() || selectedChat === null) return;
    setChatHistory(prev => ({
      ...prev,
      [selectedChat]: [...(prev[selectedChat] || []), { from: "شما", text: msgInput, me: true }]
    }));
    setMsgInput("");
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: COLORS.bg, fontFamily: "Vazirmatn, Tahoma, Arial", direction: "rtl", color: COLORS.text, overflow: "hidden" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        {activeTab === "feed" && (
          <div style={{ maxWidth: 640, margin: "0 auto", width: "100%", padding: "24px 16px" }}>
            <h2 style={{ color: COLORS.text, margin: "0 0 20px", fontSize: 20, fontWeight: 800 }}>فید شما</h2>
            {posts.filter(p => subscribed[p.creatorId] || !p.locked).map(post => (
              <FeedPost key={post.id} post={post} liked={false} />
            ))}
          </div>
        )}

        {activeTab === "explore" && (
          <div style={{ maxWidth: 880, margin: "0 auto", width: "100%", padding: "24px 16px" }}>
            <h2 style={{ color: COLORS.text, margin: "0 0 16px", fontSize: 20, fontWeight: 800 }}>کاوش خالقان</h2>
            <input
              value={searchQ} onChange={e => setSearchQ(e.target.value)}
              placeholder="جستجوی خالق محتوا..."
              style={{ width: "100%", padding: "12px 16px", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, color: COLORS.text, fontSize: 14, marginBottom: 20, boxSizing: "border-box", outline: "none" }}
            />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
              {creators.filter(c => !searchQ || c.name.includes(searchQ) || c.bio.includes(searchQ)).map(creator => (
                <CreatorCard key={creator.id} creator={creator} subscribed={!!subscribed[creator.id]} onSubscribe={() => setSubscribed(s => ({ ...s, [creator.id]: !s[creator.id] }))} />
              ))}
            </div>
          </div>
        )}

        {activeTab === "messages" && (
          <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
            <div style={{ width: 280, borderLeft: `1px solid ${COLORS.border}`, overflowY: "auto" }}>
              <div style={{ padding: "20px 16px 12px", fontWeight: 800, fontSize: 16, color: COLORS.text, borderBottom: `1px solid ${COLORS.border}` }}>پیام‌ها</div>
              {messages.map((msg, i) => (
                <div key={msg.id} onClick={() => setSelectedChat(i)}
                  style={{ padding: "14px 16px", display: "flex", gap: 12, cursor: "pointer", background: selectedChat === i ? `${COLORS.accent}15` : "none", borderBottom: `1px solid ${COLORS.border}44` }}>
                  <Avatar initials={msg.avatar} size={44} />
                  <div style={{ flex: 1, overflow: "hidden" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontWeight: 700, fontSize: 14, color: COLORS.text }}>{msg.from}</span>
                      <span style={{ fontSize: 12, color: COLORS.muted }}>{msg.time}</span>
                    </div>
                    <div style={{ color: COLORS.muted, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{msg.text}</div>
                  </div>
                  {!msg.read && <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.accent, alignSelf: "center", flexShrink: 0 }} />}
                </div>
              ))}
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              {selectedChat !== null ? (
                <>
                  <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 12 }}>
                    <Avatar initials={messages[selectedChat].avatar} size={40} />
                    <div>
                      <div style={{ fontWeight: 700, color: COLORS.text }}>{messages[selectedChat].from}</div>
                      <div style={{ fontSize: 12, color: COLORS.online }}>● آنلاین</div>
                    </div>
                  </div>
                  <div style={{ flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                    {(chatHistory[selectedChat] || []).map((m, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: m.me ? "flex-start" : "flex-end" }}>
                        <div style={{ background: m.me ? COLORS.card : `${COLORS.accent}cc`, padding: "10px 14px", borderRadius: 14, maxWidth: "70%", fontSize: 14, color: COLORS.text, border: m.me ? `1px solid ${COLORS.border}` : "none" }}>
                          {m.text}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ padding: "12px 16px", borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 10 }}>
                    <input
                      value={msgInput} onChange={e => setMsgInput(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && sendMsg()}
                      placeholder="پیام بنویسید..."
                      style={{ flex: 1, padding: "10px 14px", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 24, color: COLORS.text, fontSize: 14, outline: "none" }}
                    />
                    <button onClick={sendMsg} style={{ background: COLORS.accent, border: "none", borderRadius: 24, padding: "10px 20px", color: "#fff", fontWeight: 700, cursor: "pointer" }}>ارسال</button>
                  </div>
                </>
              ) : (
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.muted, fontSize: 15 }}>یک مکالمه انتخاب کنید</div>
              )}
            </div>
          </div>
        )}

        {activeTab === "notifications" && (
          <div style={{ maxWidth: 600, margin: "0 auto", width: "100%", padding: "24px 16px" }}>
            <h2 style={{ color: COLORS.text, margin: "0 0 20px", fontSize: 20, fontWeight: 800 }}>اعلان‌ها</h2>
            {notifications.map(n => (
              <div key={n.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "14px 16px", marginBottom: 10, display: "flex", gap: 14, alignItems: "center" }}>
                <span style={{ fontSize: 28 }}>{n.icon}</span>
                <div>
                  <div style={{ color: COLORS.text, fontSize: 14 }}>{n.text}</div>
                  <div style={{ color: COLORS.muted, fontSize: 12, marginTop: 2 }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "profile" && (
          <div style={{ maxWidth: 720, margin: "0 auto", width: "100%", padding: "0 16px 32px" }}>
            <div style={{ height: 160, background: `linear-gradient(135deg, #2a0a3a, #0a1a3a)`, borderRadius: "0 0 20px 20px", marginBottom: 60, position: "relative" }}>
              <div style={{ position: "absolute", bottom: -44, right: 24 }}>
                <div style={{ position: "relative" }}>
                  <Avatar initials="شم" size={88} color="#6a4fa0" />
                </div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", padding: "0 24px", marginBottom: 12 }}>
              <button style={{ background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 24, padding: "8px 20px", color: COLORS.text, cursor: "pointer", fontSize: 14 }}>ویرایش پروفایل</button>
            </div>
            <div style={{ padding: "0 24px" }}>
              <div style={{ fontWeight: 800, fontSize: 20, color: COLORS.text }}>نام کاربری من</div>
              <div style={{ color: COLORS.muted, fontSize: 14, marginBottom: 12 }}>@user_me</div>
              <p style={{ color: COLORS.muted, fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>کاربر FanSpace | حامی خالقان محتوای ایرانی 🇮🇷</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
                {[["اشتراک‌ها", Object.keys(subscribed).length], ["پسندیده‌ها", "۱٬۲۴۷"], ["دیدگاه‌ها", "۸۹"]].map(([label, val]) => (
                  <div key={label} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "16px", textAlign: "center" }}>
                    <div style={{ fontWeight: 800, fontSize: 22, color: COLORS.accent }}>{val}</div>
                    <div style={{ color: COLORS.muted, fontSize: 13 }}>{label}</div>
                  </div>
                ))}
              </div>
              <h3 style={{ color: COLORS.text, fontSize: 16, fontWeight: 700, marginBottom: 12 }}>اشتراک‌های فعال</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {creators.filter(c => subscribed[c.id]).map(c => (
                  <div key={c.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14 }}>
                    <Avatar initials={c.avatar} size={44} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, color: COLORS.text }}>{c.name}</div>
                      <div style={{ color: COLORS.muted, fontSize: 13 }}>{c.handle}</div>
                    </div>
                    <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 14 }}>{c.price.toLocaleString("fa")} ت/ماه</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
