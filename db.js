// db.js - infinity2 - مفاتيح خاصة بينا
async function saveCoinsToDB(){
  await dbSet("infinity2_coins", coins);
  console.log("تم حفظ العملات infinity2");
}

async function loadCoinsFromDB(){
  const saved = await dbGet("infinity2_coins");
  if(saved && saved.length > 0){
    coins = saved;
  }
  return coins;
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
