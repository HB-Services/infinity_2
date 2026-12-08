// db.js - infinity2 - ربط فقط، ما نمسوش index-v2.html

// العملات
async function saveCoinsToDB(){
  await dbSet("infinity2_coins", coins);
}
async function loadCoinsFromDB(){
  const saved = await dbGet("infinity2_coins");
  if(saved && saved.length > 0){
    const all = [...coins];
    saved.forEach(function(c){
      if(!all.find(x => x.sym === c.sym)) all.push(c);
    });
    coins = all;
  }
  return coins;
}

// الرصيد
async function saveBalanceToDB(balance){
  await dbSet("infinity2_balance", balance);
}
async function loadBalanceFromDB(){
  return await dbGet("infinity2_balance");
}

// المستخدمين
async function saveUsersToDB(users){
  await dbSet("infinity2_users", users);
}
async function loadUsersFromDB(){
  return await dbGet("infinity2_users");
}

// الصفقات
async function saveSpotTradesToDB(trades){
  await dbSet("infinity2_spot_trades", trades);
}
async function saveFuturesTradesToDB(trades){
  await dbSet("infinity2_futures_trades", trades);
}

// الدعم - الاسم مبدل باش ما يمحيش دالة الزر
async function saveSupportToDB(messages){
  await dbSet("infinity2_support", messages);
}
async function loadSupportFromDB(){
  return await dbGet("infinity2_support");
}
async function sendSupportMessageToDB(user, text){
  let msgs = await loadSupportFromDB() || [];
  msgs.push({ user: user, text: text, date: new Date().toISOString() });
  await saveSupportToDB(msgs);
  return msgs;
}

// المجتمع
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
