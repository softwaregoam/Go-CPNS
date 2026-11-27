import { questions } from '../src/questions.js';

const sizes = { TWK: 30, TIU: 35, TKP: 45 };
const categories = Object.keys(sizes);
const errors = [];
const categoryCounts = Object.fromEntries(categories.map((category) => [
  category,
  questions.filter((question) => question.category === category).length,
]));
const sourceCounts = Object.fromEntries(['scan_adaptation', 'cpns2024_adaptation', 'supplement', 'toc_guided_supplement'].map((kind) => [
  kind,
  questions.filter((question) => question.source?.kind === kind).length,
]));

const ids = questions.map((question) => question.id);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) errors.push(`ID soal duplikat: ${[...new Set(duplicates)].join(', ')}`);

for (const question of questions) {
  if (!question.id || !question.question || !question.topic || !question.explanation) {
    errors.push(`${question.id || '(tanpa ID)'}: metadata pokok tidak lengkap`);
  }
  if (!Array.isArray(question.options) || question.options.length !== 5) {
    errors.push(`${question.id}: harus memiliki 5 pilihan jawaban`);
    continue;
  }
  if (question.category === 'TKP') {
    if (question.options.some((option) => !Number.isInteger(option.score) || option.score < 1 || option.score > 5)) {
      errors.push(`${question.id}: bobot TKP harus berupa bilangan bulat 1–5`);
    }
  } else if (!question.options.some((option) => option.label === question.answer)) {
    errors.push(`${question.id}: kunci jawaban tidak cocok dengan pilihan`);
  }
  if (question.source?.kind === 'scan_adaptation') {
    if (!question.source.pdfPage || !question.source.printedPage || !question.source.rationale || !question.source.sourceTopic) {
      errors.push(`${question.id}: metadata adaptasi AL FAIZ belum lengkap`);
    }
  }
  if (question.source?.kind === 'cpns2024_adaptation') {
    if (!question.source.pdfPage || !question.source.sourceName || !question.source.rationale || !question.source.sourceTopic) {
      errors.push(`${question.id}: metadata adaptasi dokumen CPNS 2024 belum lengkap`);
    }
  }
}

for (const category of categories) {
  if (!categoryCounts[category] || categoryCounts[category] % sizes[category] !== 0 && categoryCounts[category] < sizes[category]) {
    errors.push(`${category}: bank soal belum mencukupi kuota minimal ${sizes[category]}`);
  }
}

const tryoutCount = Math.min(...categories.map((category) => Math.floor(categoryCounts[category] / sizes[category])));
const seededShuffle = (items, seed) => {
  let state = seed >>> 0;
  const random = () => ((state = (state * 1664525 + 1013904223) >>> 0) / 4294967296);
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
};
const getPack = (packageNumber) => categories.flatMap((category, categoryIndex) => {
  const size = sizes[category];
  const all = questions.filter((question) => question.category === category);
  const adapted = seededShuffle(all.filter((question) => ['scan_adaptation', 'cpns2024_adaptation'].includes(question.source?.kind)), 20261127 + categoryIndex * 1777);
  const supplement = seededShuffle(all.filter((question) => !['scan_adaptation', 'cpns2024_adaptation'].includes(question.source?.kind)), 20261231 + categoryIndex * 1999);
  const adaptedPerPack = Math.min(size, Math.floor(adapted.length / tryoutCount) + (packageNumber <= adapted.length % tryoutCount ? 1 : 0));
  const adaptedStart = (packageNumber - 1) * Math.floor(adapted.length / tryoutCount) + Math.min(packageNumber - 1, adapted.length % tryoutCount);
  const supplementPerPack = size - adaptedPerPack;
  const supplementStart = (packageNumber - 1) * size - adaptedStart;
  return [...adapted.slice(adaptedStart, adaptedStart + adaptedPerPack), ...supplement.slice(supplementStart, supplementStart + supplementPerPack)];
});

const packs = Array.from({ length: tryoutCount }, (_, index) => getPack(index + 1));
for (const [index, pack] of packs.entries()) {
  if (pack.length !== 110) errors.push(`Tryout ${index + 1}: jumlah soal ${pack.length}, seharusnya 110`);
  for (const category of categories) {
    const count = pack.filter((question) => question.category === category).length;
    if (count !== sizes[category]) errors.push(`Tryout ${index + 1}: ${category} ${count}, seharusnya ${sizes[category]}`);
  }
}
for (let first = 0; first < packs.length; first += 1) {
  for (let second = first + 1; second < packs.length; second += 1) {
    const overlap = packs[first].filter((question) => packs[second].some((other) => other.id === question.id));
    if (overlap.length) errors.push(`Tryout ${first + 1} dan ${second + 1} tumpang tindih: ${overlap.map((question) => question.id).join(', ')}`);
  }
}

console.log(JSON.stringify({
  totalQuestions: questions.length,
  categoryCounts,
  sourceCounts,
  alFaizAdaptations: sourceCounts.scan_adaptation,
  additionalDocumentAdaptations: sourceCounts.cpns2024_adaptation,
  totalAdaptations: sourceCounts.scan_adaptation + sourceCounts.cpns2024_adaptation,
  supplements: sourceCounts.supplement + sourceCounts.toc_guided_supplement,
  tryoutCount,
  tryoutSizes: packs.map((pack) => pack.length),
  crossTryoutOverlap: false,
  validation: errors.length ? 'FAILED' : 'PASSED',
  errors,
}, null, 2));
if (errors.length) process.exit(1);
