// db.js - حفظ المنصة في Upstash
async function saveCoinsToDB(){
  await dbSet("infinity_coins", coins);
  console.log("تم حفظ العملات في Upstash");
}
async function loadCoinsFromDB(){
  const saved = await dbGet("infinity_coins");
  if(saved && saved.length > 0){
    coins = saved;
    console.log("تم تحميل العملات من Upstash:", coins.length);
  }
  return coins;
}
async function saveUsersToDB(users){
  await dbSet("infinity_users", users);
}
