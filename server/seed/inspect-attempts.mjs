import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI;
if (!uri) { console.log('INSPECT: no MONGODB_URI'); process.exit(0); }

await mongoose.connect(uri);
const db = mongoose.connection.db;
const col = db.collection('bankattempts');

const total = await col.countDocuments();
const users = await col.distinct('user');
console.log('INSPECT attempts total =', total);
console.log('INSPECT distinct users =', users.length);

const byUnit = await col.aggregate([
  { $group: { _id: { unit: '$unit', total: '$total' }, n: { $sum: 1 } } },
  { $sort: { '_id.unit': 1, '_id.total': 1 } },
]).toArray();
console.log('INSPECT byUnit =', JSON.stringify(byUnit));

const rows = await col.find({}, { projection: { unit: 1, lesson: 1, correct: 1, total: 1, percent: 1, createdAt: 1 } }).sort({ createdAt: 1 }).limit(50).toArray();
console.log('INSPECT rows =', JSON.stringify(rows.map((r) => ({ u: r.unit, l: r.lesson || '', c: r.correct, t: r.total, p: r.percent, at: r.createdAt }))));

const q = db.collection('bankquestions');
const counts = await q.aggregate([
  { $match: { grade: 'grade-1', term: 1, type: { $in: ['mcq', 'tf'] } } },
  { $group: { _id: '$unit', n: { $sum: 1 } } },
  { $sort: { _id: 1 } },
]).toArray();
console.log('INSPECT g1t1 objective per unit =', JSON.stringify(counts));

await mongoose.disconnect();
process.exit(0);
