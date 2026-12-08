// db.js - infinity2 - مفاتيح خاصة بينا
async function saveCoinsToDB(){
  await dbSet("infinity2_coins", coins);
  console.log("تم حفظ العملات infinity2");
}

async function loadCoinsFromDB(){
  const saved = await dbGet("infinity2_coins");
  if(saved && saved.length > 0){
    // دمج: العملات الأصلية + العملات المضافة من الادمن
    // باش ما يروح حتى واحد
    const all = [...coins];
    saved.forEach(function(c){
      const exists = all.find(x => x.sym === c.sym);
      if(!exists) all.push(c);
    });
    coins = all;
    console.log("تم دمج العملات:", coins.length);
  }
  return coins;
}

async function saveCoinsToDB(){
  // حفظ كل العملات، الأصلية + المضافة
  await dbSet("infinity2_coins", coins);
  console.log("تم حفظ كل العملات:", coins.length);
}

// حفظ الرصيد - هاذي هي اللي كانت ناقصة
async function saveBalanceToDB(balance){
  await dbSet("infinity2_balance", balance);
  console.log("تم حفظ الرصيد:", balance);
}

async function loadBalanceFromDB(){
  const bal = await dbGet("infinity2_balance");
  return bal;
}

async function saveUsersToDB(users){
  await dbSet("infinity2_users", users);
}
// حفظ المستخدمين
async function saveUsersToDB(users){
  await dbSet("infinity2_users", users);
}
async function loadUsersFromDB(){
  return await dbGet("infinity2_users");
}

// حفظ الصفقات - Spot
async function saveSpotTradesToDB(trades){
  await dbSet("infinity2_spot_trades", trades);
}
// حفظ الصفقات - Futures
async function saveFuturesTradesToDB(trades){
  await dbSet("infinity2_futures_trades", trades);
}
// حفظ كل الصفقات مع بعض
async function saveAllTradesToDB(){
  if(typeof spotTrades !== "undefined") await saveSpotTradesToDB(spotTrades);
  if(typeof futuresTrades !== "undefined") await saveFuturesTradesToDB(futuresTrades);
  if(typeof trades !== "undefined") await dbSet("infinity2_trades", trades);
}
// الدعم - Support
async function saveSupportToDB(messages){
  await dbSet("infinity2_support", messages);
}
async function loadSupportFromDB(){
  return await dbGet("infinity2_support");
}
async function sendSupportMessage(user, text){
  let msgs = await loadSupportFromDB() || [];
  msgs.push({ user: user, text: text, date: new Date().toISOString(), status: "new" });
  await saveSupportToDB(msgs);
  return msgs;
}
// المجتمع - Community
async function saveCommunityToDB(posts){
  await dbSet("infinity2_community", posts);
}
async function loadCommunityFromDB(){
  return await dbGet("infinity2_community") || [];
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
    p.comments.push({ user: user, text: comment, date: new Date().toISOString() });
    await saveCommunityToDB(posts);
  }
  return posts;
}
