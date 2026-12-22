import mongoose from 'mongoose';

// تقييم أسبوعي (ملف الوزارة): الأسئلة والأبواب زي ما هي في الملف
const questionSchema = new mongoose.Schema(
  {
    qid: { type: String, required: true },
    number: { type: String, default: '' },
    section: { type: String, required: true },
    type: { type: String, enum: ['tf', 'mcq', 'essay'], required: true },
    unit: { type: Number, default: null },
    lesson: { type: String, default: '' },
    level: { type: String, default: '' },
    prompt: { type: String, required: true },
    options: { type: [String], default: [] },
    correctIndex: { type: Number, default: null },
    explanation: { type: String, default: '' },
    marks: { type: Number, default: 0 },
    modelAnswer: { type: String, default: '' },
    officialRef: { type: String, default: '' },
  },
  { _id: false }
);

const sectionSchema = new mongoose.Schema(
  { id: String, title: String, page: Number, instructions: { tf: String, mcq: String } },
  { _id: false }
);

const schema = new mongoose.Schema(
  {
    grade: { type: String, required: true },
    term: { type: Number, required: true },
    week: { type: Number, required: true },
    title: { type: String, required: true },
    kind: { type: String, default: '' },
    reviewStatus: { type: String, default: '' },
    note: { type: String, default: '' },
    sections: { type: [sectionSchema], default: [] },
    questions: { type: [questionSchema], default: [] },
    stats: { total: Number, tf: Number, mcq: Number, essay: Number, marks: Number },
    officialSource: { type: mongoose.Schema.Types.Mixed, default: {} },
    textbook: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

// ترم + أسبوع واحد بس لكل صف: ده المفتاح اللي الاستيراد بيعتمد عليه
schema.index({ grade: 1, term: 1, week: 1 }, { unique: true });

export default mongoose.model('Assessment', schema);
