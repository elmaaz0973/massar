// ترحيل فهارس بنك الأسئلة: الفرادة تبقى على (المرحلة + الترم + qid) بدل qid لوحده
import 'dotenv/config';
import mongoose from 'mongoose';
import BankQuestion from '../src/models/BankQuestion.js';

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const col = BankQuestion.collection;
  const before = await col.indexes();
  console.log('قبل: ' + JSON.stringify(before.map((i) => ({ name: i.name, key: i.key, unique: !!i.unique }))));

  for (const idx of before) {
    const keys = Object.keys(idx.key || {});
    const onlyQid = keys.length === 1 && keys[0] === 'qid';
    if (onlyQid && idx.unique) {
      await col.dropIndex(idx.name);
      console.log('اتحذف الفهرس القديم: ' + idx.name);
    }
  }
  await BankQuestion.syncIndexes();
  const after = await col.indexes();
  console.log('بعد: ' + JSON.stringify(after.map((i) => ({ name: i.name, key: i.key, unique: !!i.unique }))));
  const compound = after.find((i) => i.unique && Object.keys(i.key).join(',') === 'grade,term,qid');
  console.log(compound ? '✓ فهرس الفرادة المركّب موجود' : '✗ فهرس الفرادة المركّب مش موجود');
  await mongoose.disconnect();
}
run().catch((e) => { console.error(e); process.exit(1); });
