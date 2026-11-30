/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { INITIAL_PACKAGES, INITIAL_QUESTIONS, INITIAL_SESSIONS, INITIAL_STIMULI } from '../data/seedData';
import { evaluateExamSession } from './examScoring';
import { mapQuestionToSheetSoal, mapSheetSoalToQuestion } from './sheetsSync';
import { StudentAnswerItem } from '../types';

test('TKA Matematika SD 2026 seed integrity: 30 paket 1 + 30 paket 4 questions with valid keys and existing images', () => {
  const mtkP1Questions = INITIAL_QUESTIONS.filter(
    (q) => q.mapelId === 'matematika' && !q.id.startsWith('mtk-p4-')
  );
  assert.equal(mtkP1Questions.length, 30, 'Harus ada tepat 30 soal Matematika Paket 1');

  const idsP1 = mtkP1Questions.map((q) => q.id);
  for (let i = 1; i <= 30; i++) {
    assert.ok(idsP1.includes(`mtk-${i}`), `Soal mtk-${i} harus tersedia`);
  }

  const mtkP4Questions = INITIAL_QUESTIONS.filter(
    (q) => q.mapelId === 'matematika' && q.id.startsWith('mtk-p4-')
  );
  assert.equal(mtkP4Questions.length, 30, 'Harus ada tepat 30 soal Matematika Paket 4 (Sleman 2026)');

  const idsP4 = mtkP4Questions.map((q) => q.id);
  for (let i = 1; i <= 30; i++) {
    assert.ok(idsP4.includes(`mtk-p4-${i}`), `Soal mtk-p4-${i} harus tersedia`);
  }

  const validateQuestionSet = (qs: typeof mtkP1Questions, prefix: string, minImages: number) => {
    const assetRefs: string[] = [];
    for (const q of qs) {
      assert.ok(q.teksSoal.trim().length > 0, `${q.id} teksSoal tidak boleh kosong`);
      assert.ok(q.pembahasan.trim().length > 0, `${q.id} pembahasan tidak boleh kosong`);
      if (q.gambarUrl) assetRefs.push(q.gambarUrl);

      if (q.modelSoal === 'pilgan') {
        assert.ok(q.pilganOptions && q.pilganOptions.length === 4, `${q.id} harus punya tepat 4 opsi pilgan (A-D)`);
        assert.deepEqual(
          q.pilganOptions.map((o) => o.label),
          ['A', 'B', 'C', 'D'],
          `${q.id} harus berlabel A, B, C, D`
        );
        assert.ok(
          q.pilganOptions.some((o) => o.label === q.pilganKunci),
          `${q.id} pilganKunci ${q.pilganKunci} harus ada di pilganOptions`
        );
        q.pilganOptions.forEach((o) => {
          if (o.gambarUrl) assetRefs.push(o.gambarUrl);
        });
      } else if (q.modelSoal === 'mcma') {
        assert.ok(q.mcmaOptions && q.mcmaOptions.length >= 3, `${q.id} harus punya opsi mcma`);
        assert.ok(q.mcmaKunci && q.mcmaKunci.length >= 1, `${q.id} harus punya kunci mcma`);
        q.mcmaKunci.forEach((k) => {
          assert.ok(
            q.mcmaOptions!.some((o) => o.label === k),
            `${q.id} kunci MCMA ${k} harus ada di mcmaOptions`
          );
        });
        q.mcmaOptions.forEach((o) => {
          if (o.gambarUrl) assetRefs.push(o.gambarUrl);
        });
      } else if (q.modelSoal === 'kategori') {
        assert.ok(q.kategoriLabels && q.kategoriLabels.length === 2, `${q.id} harus punya 2 label kategori`);
        assert.ok(q.kategoriPernyataan && q.kategoriPernyataan.length >= 3, `${q.id} harus punya min 3 pernyataan`);
        q.kategoriPernyataan.forEach((stmt) => {
          assert.ok(
            q.kategoriLabels!.includes(stmt.kunciJawaban),
            `${q.id} pernyataan ${stmt.id} kunciJawaban harus cocok kategoriLabels`
          );
          if (stmt.gambarUrl) assetRefs.push(stmt.gambarUrl);
        });
      }
    }

    const uniqueAssets = Array.from(new Set(assetRefs));
    assert.ok(uniqueAssets.length >= minImages, `Harus mereferensikan minimal ${minImages} gambar untuk ${prefix}`);
    for (const relUrl of uniqueAssets) {
      assert.ok(relUrl.startsWith(prefix), `Asset path tidak valid: ${relUrl}`);
      const fullPath = path.resolve(process.cwd(), 'public', relUrl.slice(1));
      assert.ok(fs.existsSync(fullPath), `File gambar hilang: ${fullPath}`);
      const stat = fs.statSync(fullPath);
      assert.ok(stat.size > 500, `File gambar terlalu kecil / rusak: ${fullPath}`);
    }
  };

  validateQuestionSet(mtkP1Questions, '/assets/math_tka/', 30);
  validateQuestionSet(mtkP4Questions, '/assets/math_tka_p4/', 27);
});

function buildPerfectAnswers(pkgQuestions: typeof INITIAL_QUESTIONS): Record<string, StudentAnswerItem> {
  const perfectAnswers: Record<string, StudentAnswerItem> = {};
  for (const q of pkgQuestions) {
    if (q.modelSoal === 'pilgan') {
      perfectAnswers[q.id] = {
        questionId: q.id,
        modelSoal: 'pilgan',
        state: 'sudah_dijawab',
        pilganAnswer: q.pilganKunci,
      };
    } else if (q.modelSoal === 'mcma') {
      perfectAnswers[q.id] = {
        questionId: q.id,
        modelSoal: 'mcma',
        state: 'sudah_dijawab',
        mcmaAnswer: q.mcmaKunci,
      };
    } else if (q.modelSoal === 'kategori') {
      const map: Record<string, string> = {};
      q.kategoriPernyataan?.forEach((s) => {
        map[s.id] = s.kunciJawaban;
      });
      perfectAnswers[q.id] = {
        questionId: q.id,
        modelSoal: 'kategori',
        state: 'sudah_dijawab',
        kategoriAnswer: map,
      };
    }
  }
  return perfectAnswers;
}

test('pkg-1 contains all 30 TKA Matematika questions and achieves 100% with keys', () => {
  const pkg1 = INITIAL_PACKAGES.find((p) => p.id === 'pkg-1');
  assert.ok(pkg1, 'pkg-1 harus ada');
  assert.equal(pkg1.soalIds.length, 30);

  const mtkMap = new Map(
    INITIAL_QUESTIONS.filter((q) => q.mapelId === 'matematika').map((q) => [q.id, q])
  );
  const pkgQuestions = pkg1.soalIds.map((id) => mtkMap.get(id)!);
  assert.ok(pkgQuestions.every(Boolean));

  const summary = evaluateExamSession(pkgQuestions, buildPerfectAnswers(pkgQuestions), pkg1);
  assert.equal(summary.jumlahBenar, 30);
  assert.equal(summary.jumlahSalah, 0);
  assert.equal(summary.jumlahKosong, 0);
  assert.equal(summary.persentaseNilai, 100);
});

test('pkg-4 contains all 30 Matematika Paket 4 questions, achieves 100%, and round-trips through sheetsSync', () => {
  const pkg4 = INITIAL_PACKAGES.find((p) => p.id === 'pkg-4');
  assert.ok(pkg4, 'pkg-4 harus ada');
  assert.equal(pkg4.mapelId, 'matematika');
  assert.equal(pkg4.status, 'terbit');
  assert.equal(pkg4.soalIds.length, 30);

  const mtkMap = new Map(
    INITIAL_QUESTIONS.filter((q) => q.id.startsWith('mtk-p4-')).map((q) => [q.id, q])
  );
  const pkgQuestions = pkg4.soalIds.map((id) => mtkMap.get(id)!);
  assert.ok(pkgQuestions.every(Boolean));

  const summary = evaluateExamSession(pkgQuestions, buildPerfectAnswers(pkgQuestions), pkg4);
  assert.equal(summary.jumlahBenar, 30);
  assert.equal(summary.jumlahSalah, 0);
  assert.equal(summary.jumlahKosong, 0);
  assert.equal(summary.persentaseNilai, 100);

  // Verify Google Sheets round-trip preserves option images (Q12 MCMA, Q26 & Q27 Pilgan) and main gambarUrl
  for (const q of pkgQuestions) {
    const sheetRow = mapQuestionToSheetSoal(q, INITIAL_PACKAGES, []);
    const restored = mapSheetSoalToQuestion(sheetRow as unknown as Record<string, unknown>, 0);
    assert.ok(restored, `Gagal round-trip ${q.id}`);
    assert.equal(restored.question.gambarUrl, q.gambarUrl, `${q.id} gambarUrl harus utuh`);
    if (q.id === 'mtk-p4-12') {
      assert.equal(restored.question.mcmaOptions?.[0]?.gambarUrl, '/assets/math_tka_p4/q12_optA.png');
      assert.equal(restored.question.mcmaOptions?.[1]?.gambarUrl, '/assets/math_tka_p4/q12_optB.png');
      assert.equal(restored.question.mcmaOptions?.[2]?.gambarUrl, '/assets/math_tka_p4/q12_optC.png');
    }
    if (q.id === 'mtk-p4-26' || q.id === 'mtk-p4-27') {
      assert.ok(restored.question.pilganOptions?.every((o) => Boolean(o.gambarUrl)), `${q.id} opsi gambar harus utuh`);
    }
  }
});

test('ses-raditya-mtk-2 sample answers match new mtk-1..mtk-10 models', () => {
  const ses = INITIAL_SESSIONS.find((s) => s.id === 'ses-raditya-mtk-2');
  assert.ok(ses);
  const mtkMap = new Map(INITIAL_QUESTIONS.map((q) => [q.id, q]));
  for (const [qId, ans] of Object.entries(ses.answers)) {
    const q = mtkMap.get(qId);
    assert.ok(q, `Seed session merujuk ke ${qId} yang tidak ada`);
    assert.equal(ans.modelSoal, q.modelSoal, `Model jawaban ${qId} harus cocok dengan modelSoal`);
  }
});

test('Seluruh soal pilgan SD di seedData (MTK, BIND, IPA) tepat memiliki 4 opsi (A-D)', () => {
  const pilganQuestions = INITIAL_QUESTIONS.filter((q) => q.modelSoal === 'pilgan');
  assert.ok(pilganQuestions.length > 0);
  for (const q of pilganQuestions) {
    assert.equal(q.pilganOptions?.length, 4, `${q.id} harus memiliki tepat 4 opsi (A-D)`);
    assert.deepEqual(
      q.pilganOptions?.map((o) => o.label),
      ['A', 'B', 'C', 'D'],
      `${q.id} label harus ['A', 'B', 'C', 'D']`
    );
    assert.ok(
      ['A', 'B', 'C', 'D'].includes(q.pilganKunci || ''),
      `${q.id} pilganKunci harus A, B, C, atau D`
    );
  }
});

test('pkg-5 Bahasa Indonesia UPT Timur 2026: 30 questions, 10 stimuli, 14 PNG assets, 100% score & sheetsSync round-trip', () => {
  const pkg5 = INITIAL_PACKAGES.find((p) => p.id === 'pkg-5');
  assert.ok(pkg5, 'pkg-5 harus ada');
  assert.equal(pkg5.mapelId, 'bahasa_indonesia');
  assert.equal(pkg5.status, 'terbit');
  assert.equal(pkg5.soalIds.length, 30);

  const bindP2Questions = INITIAL_QUESTIONS.filter(
    (q) => q.mapelId === 'bahasa_indonesia' && q.id.startsWith('bind-p2-')
  );
  assert.equal(bindP2Questions.length, 30, 'Harus ada tepat 30 soal Bahasa Indonesia Paket 2');
  for (let i = 1; i <= 30; i++) {
    assert.ok(pkg5.soalIds.includes(`bind-p2-${i}`), `pkg-5 harus memuat bind-p2-${i}`);
  }

  const bindP2Stimuli = INITIAL_STIMULI.filter((s) => s.id.startsWith('stm-bind-p2-'));
  assert.equal(bindP2Stimuli.length, 10, 'Harus ada 10 wacana stm-bind-p2-*');

  const assetRefs: string[] = [];
  for (const s of bindP2Stimuli) {
    assert.ok(s.judul.trim().length > 0);
    assert.ok(s.teks.trim().length > 0);
    if (s.gambarUrl) assetRefs.push(s.gambarUrl);
  }

  const qMap = new Map(bindP2Questions.map((q) => [q.id, q]));
  const pkgQuestions = pkg5.soalIds.map((id) => qMap.get(id)!);
  assert.ok(pkgQuestions.every(Boolean));

  for (const q of pkgQuestions) {
    assert.ok(q.stimulusId && q.stimulusId.startsWith('stm-bind-p2-'), `${q.id} harus punya stimulusId stm-bind-p2-*`);
    assert.ok(q.pembahasan.trim().length > 0, `${q.id} harus punya pembahasan`);
    if (q.pilganOptions) {
      q.pilganOptions.forEach((o) => {
        if (o.gambarUrl) assetRefs.push(o.gambarUrl);
      });
    }
    const row = mapQuestionToSheetSoal(q, INITIAL_PACKAGES, INITIAL_STIMULI);
    const restored = mapSheetSoalToQuestion(row as unknown as Record<string, unknown>, 0);
    assert.ok(restored, `Gagal round-trip ${q.id}`);
    assert.equal(restored.question.stimulusId, q.stimulusId);
    assert.ok(restored.extractedStimulus, `${q.id} harus menyertakan extractedStimulus`);
    const origStim = bindP2Stimuli.find((s) => s.id === q.stimulusId);
    assert.equal(restored.extractedStimulus?.gambarUrl, origStim?.gambarUrl);
    if (q.id === 'bind-p2-13' || q.id === 'bind-p2-20') {
      assert.ok(restored.question.pilganOptions?.every((o) => Boolean(o.gambarUrl)), `${q.id} 4 opsi bagan harus utuh`);
    }
  }

  const uniqueAssets = Array.from(new Set(assetRefs));
  assert.equal(uniqueAssets.length, 14, 'Harus ada tepat 14 aset gambar /assets/bind_tka_p2/');
  for (const relUrl of uniqueAssets) {
    assert.ok(relUrl.startsWith('/assets/bind_tka_p2/'), `Asset path tidak valid: ${relUrl}`);
    const fullPath = path.resolve(process.cwd(), 'public', relUrl.slice(1));
    assert.ok(fs.existsSync(fullPath), `File gambar hilang: ${fullPath}`);
    assert.ok(fs.statSync(fullPath).size > 1000, `File gambar terlalu kecil: ${fullPath}`);
  }

  const summary = evaluateExamSession(pkgQuestions, buildPerfectAnswers(pkgQuestions), pkg5);
  assert.equal(summary.jumlahBenar, 30);
  assert.equal(summary.jumlahSalah, 0);
  assert.equal(summary.jumlahKosong, 0);
  assert.equal(summary.persentaseNilai, 100);
});



