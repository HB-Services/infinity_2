// db.js - infinity2 - ربط فقط، ما نمسوش index-v2.html
// نسخة مقترحة مصححة، جهزها Muse في 2026-12-27 ولم تطبق على الأصل بعد.
// الإصلاحات: تحديث العملات الموجودة، الحفاظ على مصفوفة coins نفسها،
// توحيد مفتاح المجتمع مع الملف الرئيسي، ومفاتيح رصيد/صفقات لكل مستخدم عند تمرير لاحقته.

// العملات
async function saveCoinsToDB(){
  await dbSet("infinity2_coins", coins);
}
async function loadCoinsFromDB(){
  const saved = await dbGet("infinity2_coins");
  if(Array.isArray(saved) && saved.length > 0){
    saved.forEach(function(c){
      if(!c || !c.sym) return;
      const existing = coins.find(x => x.sym === c.sym);
      if(existing){
        if(typeof c.price === "number" && c.price > 0) existing.price = c.price;
        if(typeof c.chg === "number") existing.chg = c.chg;
        if(c.name) existing.name = c.name;
      } else {
        coins.push(c);
      }
    });
  }
  return coins;
}

// الرصيد - مرر لاحقة المستخدم (userKey) حتى لا يتشارك الجميع رصيدا واحدا
function _userDbKey(base, userKey){
  return userKey ? base + "_" + String(userKey) : base;
}
async function saveBalanceToDB(balance, userKey){
  await dbSet(_userDbKey("infinity2_balance", userKey), balance);
}
async function loadBalanceFromDB(userKey){
  return await dbGet(_userDbKey("infinity2_balance", userKey));
}

// المستخدمين
async function saveUsersToDB(users){
  await dbSet("infinity2_users", users);
}
async function loadUsersFromDB(){
  return await dbGet("infinity2_users");
}

// الصفقات - مرر لاحقة المستخدم (userKey) حتى لا تتشارك الصفقات بين الجميع
async function saveSpotTradesToDB(trades, userKey){
  await dbSet(_userDbKey("infinity2_spot_trades", userKey), trades);
}
async function saveFuturesTradesToDB(trades, userKey){
  await dbSet(_userDbKey("infinity2_futures_trades", userKey), trades);
}

// الدعم - الاسم مبدل باش ما يمحيش دالة الزر
async function saveSupportToDB(messages){
  await dbSet("infinity2_support", messages);
}
async function loadSupportFromDB(){
  const saved = await dbGet("infinity2_support");
  return Array.isArray(saved) ? saved : [];
}
async function sendSupportMessageToDB(user, text){
  let msgs = await loadSupportFromDB();
  msgs.push({ user: user, text: text, date: new Date().toISOString() });
  await saveSupportToDB(msgs);
  return msgs;
}

// المجتمع - نفس المفتاح المستعمل في الملف الرئيسي
async function saveCommunityToDB(posts){
  await dbSet("infinity2_community_posts", posts);
}
async function loadCommunityFromDB(){
  const saved = await dbGet("infinity2_community_posts");
  return Array.isArray(saved) ? saved : [];
}
async function addCommunityPost(user, text){
  let posts = await loadCommunityFromDB();
  posts.push({ id: Date.now(), user: user, text: text, comments: [], likes: 0, date: new Date().toISOString() });
  await saveCommunityToDB(posts);
  return posts;
}
async function addCommunityComment(postId, user, comment){
  let posts = await loadCommunityFromDB();
  let p = posts.find(x => x.id === postId);
  if(p){
    if(!Array.isArray(p.comments)) p.comments = [];
    p.comments.push({ user: user, text: comment, date: new Date().toISOString() });
    await saveCommunityToDB(posts);
  }
  return posts;
}
