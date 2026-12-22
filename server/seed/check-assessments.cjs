#!/usr/bin/env node
/**
 * check-assessments.js
 * Week-aware validator for the ministry weekly assessment seeds.
 *
 * Usage:
 *   node server/seed/check-assessments.js [dir]
 *
 * Default dir: server/seed/assessments/grade-1/term-1
 *
 * It checks every week-NN.assessment.json against the shape the site expects:
 *   - the file's week number matches its name and its official PDF URL
 *   - every question has a stable id, a section that exists in the file,
 *     the printed number the ministry used, and a known type
 *   - objective items (tf / mcq) have valid options and a correctIndex
 *     inside range
 *   - essay items have a model answer and a mark value
 *   - every officialRef points at a real section of that week's PDF and at
 *     the page that section is printed on (and never past the last page)
 *   - stats match the questions actually in the file
 *
 * Exit code 0 when clean, 1 when anything fails.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const DEFAULT_DIR = path.join(__dirname, 'assessments', 'grade-1', 'term-1');
const dir = process.argv[2] || DEFAULT_DIR;

const TYPES = new Set(['tf', 'mcq', 'essay']);
const KEY_BASIS = new Set(['textbook', 'general']);
const ID_RE = /^g1t1w(\d{2})-([a-z][a-z0-9-]*)-(e|tf|mcq)(\d+)$/;
const FILE_RE = /^week-(\d{2})\.assessment\.json$/;
// "اختبار (1) · س 1 · ص 2 من ملف الوزارة"
const REF_RE = /^(.+?) · (س|صح\/خطأ|اختيار) (\d+) · ص (\d+) من ملف الوزارة$/;
const REF_KIND = { essay: 'س', tf: 'صح/خطأ', mcq: 'اختيار' };

const problems = [];
const ids = new Map();

function fail(file, where, msg) {
  problems.push(`${file}${where ? ' ' + where : ''}: ${msg}`);
}

function isInt(n) {
  return typeof n === 'number' && Number.isInteger(n);
}

function nonEmptyString(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

let files;
try {
  files = fs.readdirSync(dir).filter((f) => FILE_RE.test(f)).sort();
} catch (e) {
  console.error(`cannot read ${dir}: ${e.message}`);
  process.exit(1);
}

if (files.length === 0) {
  console.error(`no week-NN.assessment.json files found in ${dir}`);
  process.exit(1);
}

const totals = { files: 0, questions: 0, tf: 0, mcq: 0, essay: 0, marks: 0 };

for (const file of files) {
  const full = path.join(dir, file);
  const fileWeek = Number(FILE_RE.exec(file)[1]);

  let doc;
  try {
    doc = JSON.parse(fs.readFileSync(full, 'utf8'));
  } catch (e) {
    fail(file, '', `invalid JSON (${e.message})`);
    continue;
  }

  if (doc.week !== fileWeek) {
    fail(file, '', `week field is ${doc.week} but the file name says ${fileWeek}`);
  }
  if (!nonEmptyString(doc.grade)) fail(file, '', 'missing grade');
  if (!isInt(doc.term)) fail(file, '', 'missing term');

  // official source: week number and PDF name must agree
  const src = doc.officialSource || {};
  if (!src.url) {
    fail(file, '', 'officialSource.url missing');
  } else {
    // the ministry names the files without zero padding: ..._W1.pdf ... _W15.pdf
    const expect = new RegExp(`_W0*${fileWeek}\\.pdf$`);
    if (!expect.test(src.url)) {
      fail(file, '', `officialSource.url does not end with _W${fileWeek}.pdf`);
    }
  }
  const pageCount = src.pageCount;
  if (!isInt(pageCount) || pageCount < 1) {
    fail(file, '', 'officialSource.pageCount missing or invalid');
  }

  // sections
  const sections = Array.isArray(doc.sections) ? doc.sections : [];
  if (sections.length === 0) fail(file, '', 'no sections');
  const sectionById = new Map();
  for (const s of sections) {
    if (!nonEmptyString(s.id)) {
      fail(file, '', 'section without id');
      continue;
    }
    if (sectionById.has(s.id)) fail(file, `section ${s.id}`, 'duplicate section id');
    sectionById.set(s.id, s);
    if (!nonEmptyString(s.title)) fail(file, `section ${s.id}`, 'missing title');
    if (!isInt(s.page) || s.page < 1) {
      fail(file, `section ${s.id}`, 'missing or invalid page');
    } else if (isInt(pageCount) && s.page > pageCount) {
      fail(file, `section ${s.id}`, `page ${s.page} is past the last page (${pageCount})`);
    }
  }

  const questions = Array.isArray(doc.questions) ? doc.questions : [];
  if (questions.length === 0) {
    fail(file, '', 'no questions');
    continue;
  }

  const counts = { tf: 0, mcq: 0, essay: 0 };
  let marks = 0;

  questions.forEach((q, i) => {
    const where = `q${i + 1} (${q && q.id ? q.id : 'no id'})`;

    if (!q || typeof q !== 'object') {
      fail(file, where, 'question is not an object');
      return;
    }

    // stable id
    const m = ID_RE.exec(q.id || '');
    if (!m) {
      fail(file, where, 'id does not match g1t1wNN-sX-<type><n>');
    } else {
      const idWeek = Number(m[1]);
      if (idWeek !== fileWeek) fail(file, where, `id says week ${idWeek}, file is week ${fileWeek}`);
      const idType = m[3] === 'e' ? 'essay' : m[3];
      if (idType !== q.type) fail(file, where, `id type ${m[3]} does not match type ${q.type}`);
      if (ids.has(q.id)) {
        fail(file, where, `duplicate id (also in ${ids.get(q.id)})`);
      } else {
        ids.set(q.id, file);
      }
    }

    // section
    if (!sectionById.has(q.section)) {
      fail(file, where, `section "${q.section}" is not in this week's sections`);
    }

    // printed number
    if (!nonEmptyString(String(q.number === undefined ? '' : q.number))) {
      fail(file, where, 'missing printed number');
    } else if (!/^\d+$/.test(String(q.number))) {
      fail(file, where, `printed number "${q.number}" is not a number`);
    }

    // type
    if (!TYPES.has(q.type)) {
      fail(file, where, `unknown type "${q.type}"`);
      return;
    }
    counts[q.type] += 1;

    // answer key by type
    if (q.type === 'tf') {
      if (!Array.isArray(q.options) || q.options.length !== 2 ||
          q.options[0] !== 'صح' || q.options[1] !== 'خطأ') {
        fail(file, where, 'tf options must be ["صح","خطأ"]');
      }
      if (!isInt(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 1) {
        fail(file, where, 'tf correctIndex must be 0 or 1');
      }
      if (!nonEmptyString(q.explanation)) fail(file, where, 'missing explanation');
    } else if (q.type === 'mcq') {
      if (!Array.isArray(q.options) || q.options.length < 2) {
        fail(file, where, 'mcq needs an options array');
      } else {
        if (new Set(q.options).size !== q.options.length) {
          fail(file, where, 'duplicate mcq options');
        }
        if (q.options.some((o) => !nonEmptyString(o))) {
          fail(file, where, 'empty mcq option');
        }
        if (!isInt(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= q.options.length) {
          fail(file, where, `correctIndex ${q.correctIndex} is outside 0..${q.options.length - 1}`);
        }
      }
      if (!nonEmptyString(q.explanation)) fail(file, where, 'missing explanation');
    } else {
      if (!nonEmptyString(q.modelAnswer)) fail(file, where, 'essay without modelAnswer');
      if (!isInt(q.marks) || q.marks < 1) fail(file, where, 'essay without a positive marks value');
      else marks += q.marks;
    }

    if (!KEY_BASIS.has(q.keyBasis)) {
      fail(file, where, 'keyBasis must be "textbook" or "general"');
    }

    // officialRef must resolve to a real section and page of this week's PDF
    const ref = q.officialRef;
    const rm = typeof ref === 'string' ? REF_RE.exec(ref) : null;
    if (!rm) {
      fail(file, where, `officialRef "${ref}" does not look like "<section> · <kind> <n> · ص <page> من ملف الوزارة"`);
    } else {
      const [, refTitle, refKind, refNum, refPage] = rm;
      const sec = sectionById.get(q.section);
      if (sec && refTitle !== sec.title) {
        fail(file, where, `officialRef names section "${refTitle}" but the question sits in "${sec.title}"`);
      }
      if (refKind !== REF_KIND[q.type]) {
        fail(file, where, `officialRef kind "${refKind}" does not fit type ${q.type}`);
      }
      if (String(q.number) !== refNum) {
        fail(file, where, `officialRef number ${refNum} does not match printed number ${q.number}`);
      }
      const refPageNum = Number(refPage);
      if (sec && isInt(sec.page) && refPageNum !== sec.page) {
        fail(file, where, `officialRef page ${refPageNum} is not the section's page (${sec.page})`);
      }
      if (isInt(pageCount) && refPageNum > pageCount) {
        fail(file, where, `officialRef page ${refPageNum} is past the last page (${pageCount})`);
      }
    }
  });

  // stats
  const computed = {
    total: questions.length,
    tf: counts.tf,
    mcq: counts.mcq,
    essay: counts.essay,
    marks,
  };
  const stats = doc.stats || {};
  for (const k of Object.keys(computed)) {
    if (stats[k] !== computed[k]) {
      fail(file, '', `stats.${k} is ${stats[k]} but the file has ${computed[k]}`);
    }
  }

  totals.files += 1;
  totals.questions += computed.total;
  totals.tf += computed.tf;
  totals.mcq += computed.mcq;
  totals.essay += computed.essay;
  totals.marks += computed.marks;

  console.log(
    `${file}: week ${doc.week}, ${computed.total} questions ` +
    `(tf ${computed.tf}, mcq ${computed.mcq}, essay ${computed.essay}), ${computed.marks} marks`
  );
}

console.log(
  `\n${totals.files} weeks, ${totals.questions} questions ` +
  `(tf ${totals.tf}, mcq ${totals.mcq}, essay ${totals.essay}), ${totals.marks} marks`
);

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error(' - ' + p);
  process.exit(1);
}

console.log('OK');
