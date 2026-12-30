'use strict';

// 課堂講義單元：單字（三態發音、抽考）、文法重點、演練與作業。
// 內容在 extra/units/<id>.js（window.ClassUnitData[id]），EXTRA_LESSONS 的 unit 欄位指定要畫哪一個。
window.ClassUnit = (() => {
  const LETTERS = 'ABCD';
  const views = [['words', '單字'], ['grammar', '文法重點'], ['practice', '演練與作業']];
  const units = {};   // id -> { data, words, state, quiz }
  const alternatives = value => String(value).toLowerCase().split(/\s*\/\s*/).filter(Boolean);
  // 單字：斜線列出的形式填其中一種（或全部）都算對
  const wordOk = (input, expected) => {
    const values = alternatives(input.trim());
    return values.length > 0 && values.every(v => alternatives(expected).includes(v));
  };
  // 句子：大小寫、縮寫、逗號與句尾標點不影響
  const CONTRACTIONS = { "haven't": 'have not', "hasn't": 'has not', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
    "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have', "i'm": 'i am', "it's": 'it is' };
  const normalize = value => String(value ?? '').normalize('NFKC').toLowerCase().replace(/[’‘]/g, "'")
    .replace(/[a-z]+n't|[a-z]+'(?:ve|m|s)/g, w => CONTRACTIONS[w] || w)
    .replace(/[,.!?]/g, ' ').replace(/\s+/g, ' ').trim();
  const sentenceOk = (input, answers) => Boolean(normalize(input)) && answers.some(a => normalize(a) === normalize(input));
  const speechOf = text => text.replace(/_+\(\d\)_+/g, ' blank ').replace(/[★☆]/g, '');

  function unit(id, store) {
    if (units[id]) return units[id];
    const data = window.ClassUnitData[id];
    const words = data.words.trim().split('\n').map((line, i) => {
      const [base, zh, past, participle] = line.split('|');
      return { n: i + 1, base, zh, past, participle };
    });
    const saved = store.get('unit-' + id, {});
    const state = { view: views.some(([v]) => v === saved.view) ? saved.view : 'words',
      set: data.sets.some(s => s.id === saved.set) ? saved.set : data.sets[0].id,
      answers: saved.answers && typeof saved.answers === 'object' ? saved.answers : {} };
    return units[id] = { id, data, words, state, quiz: null, save: () => store.set('unit-' + id, state) };
  }

  function render(root, ctx) {
    const { el, chip, shuffle, speakBtn, store, lesson } = ctx;
    const u = unit(lesson.unit, store), { data, words, state } = u;
    const page = el('section', 'cu-page'); page.setAttribute('aria-label', data.title);
    const head = el('div', 'sheet-head');
    head.append(el('h2', null, data.title), el('p', 'note', data.note));
    const tabs = el('div', 'chips');
    views.forEach(([view, label]) => tabs.append(chip(label, state.view === view, () => { state.view = view; repaint(); })));
    head.append(tabs); page.append(head);
    const content = el('div', 'cu-content'); page.append(content); root.append(page);

    function repaint() { u.save(); root.replaceChildren(); render(root, ctx); }
    function button(label, action, cls = 'btn') { const b = el('button', cls, label); b.type = 'button'; b.onclick = action; return b; }
    function en(text, cls = 'cu-en') { const s = el('span', cls, text); s.lang = 'en'; return s; }
    function audio(parent, text, label) { const b = speakBtn(text, label, 'en-US', true); if (b) parent.append(b); }

    /* ---------- 單字 ---------- */
    function form(w, key, label) {
      const cell = el('span', 'cu-form' + (key === 'participle' && w.participle !== w.past ? ' cu-pp' : ''));
      cell.append(en(w[key]));
      audio(cell, w[key].replace(/\s*\/\s*/g, '. '), `朗讀 ${w.base} 的${label}`);
      return cell;
    }
    function wordList() {
      const top = el('div', 'cu-word-top');
      top.append(el('p', 'note', `${words.length} 個不規則動詞，按喇叭聽發音；綠色的過去分詞和過去式不同，要特別記。`),
        button('抽考 10 個', () => startQuiz(words), 'btn primary'));
      const list = el('ol', 'cu-words');
      const header = el('li', 'cu-word cu-word-head'); header.setAttribute('aria-hidden', 'true');
      ['原形', '過去式', '過去分詞'].forEach(t => header.append(el('span', null, t))); list.append(header);
      for (const w of words) {
        const li = el('li', 'cu-word'); li.dataset.word = w.base;
        const base = el('span', 'cu-base');
        base.append(el('span', 'cu-n', w.n + '.'), en(w.base, 'cu-en cu-b'));
        audio(base, w.base, `朗讀 ${w.base}`); base.append(el('span', 'cu-zh', w.zh));
        li.append(base, form(w, 'past', '過去式'), form(w, 'participle', '過去分詞')); list.append(li);
      }
      content.append(top, list);
    }
    function startQuiz(pool) {
      u.quiz = { list: shuffle(pool).slice(0, 10), index: 0, results: [], answered: false };
      repaint(); root.querySelector('#cu-past')?.focus({ preventScroll: true });
    }
    function quiz() {
      const q = u.quiz;
      const bar = el('div', 'cu-word-top');
      bar.append(el('p', 'note', '寫出過去式和過去分詞，斜線列的形式填一種即可。'), button('回單字表', () => { u.quiz = null; repaint(); }, 'btn small'));
      content.append(bar);
      if (q.index >= q.list.length) {
        const right = q.results.filter(r => r.ok).length, wrong = q.results.filter(r => !r.ok).map(r => r.word);
        const box = el('div', 'panel'); const title = el('h3', null, `${right} / ${q.list.length} 個答對`); title.id = 'cu-quiz-result'; title.tabIndex = -1;
        box.append(title);
        if (wrong.length) {
          const list = el('ol', 'cu-words');
          wrong.forEach(w => { const li = el('li', 'cu-word'); const base = el('span', 'cu-base'); base.append(en(w.base, 'cu-en cu-b'));
            audio(base, w.base, `朗讀 ${w.base}`); base.append(el('span', 'cu-zh', w.zh));
            li.append(base, form(w, 'past', '過去式'), form(w, 'participle', '過去分詞')); list.append(li); });
          box.append(list, button('再考答錯的', () => startQuiz(wrong), 'btn primary'));
        } else box.append(el('p', 'note', '全部答對了！'), button('再抽 10 個', () => startQuiz(words), 'btn primary'));
        content.append(box); return;
      }
      const w = q.list[q.index], done = q.results[q.index];
      const box = el('form', 'panel cu-quiz');
      const prompt = el('p', 'cu-prompt'); prompt.append(el('span', 'note', `第 ${q.index + 1} / ${q.list.length} 個　`), en(w.base, 'cu-en cu-b'), ` ${w.zh}`);
      audio(prompt, w.base, `朗讀 ${w.base}`); box.append(prompt);
      const fields = el('div', 'cu-fields');
      [['past', '過去式'], ['participle', '過去分詞']].forEach(([key, label]) => {
        const field = el('label', 'field', label); const input = el('input'); input.id = key === 'past' ? 'cu-past' : 'cu-pp';
        Object.assign(input, { autocomplete: 'off', spellcheck: false, autocapitalize: 'none', lang: 'en', value: done?.[key] || '', disabled: q.answered });
        field.htmlFor = input.id; field.append(input); fields.append(field);
      });
      box.append(fields);
      if (!q.answered) {
        const check = el('button', 'btn primary', '對答案'); check.type = 'submit';
        box.append(check, button('看答案', () => answer(true), 'btn small'));
        box.onsubmit = e => { e.preventDefault(); answer(false); };
      } else {
        const fb = el('div', 'cu-feedback ' + (done.ok ? 'good' : 'bad')); fb.setAttribute('role', 'status');
        const forms = el('p'); forms.append(form(w, 'base', '原形'), form(w, 'past', '過去式'), form(w, 'participle', '過去分詞'));
        fb.append(el('p', null, done.ok ? '答對了！' : '再記一次：'), forms); box.append(fb);
        const next = button(q.index + 1 === q.list.length ? '看成績' : '下一個', () => {
          q.index++; q.answered = false; repaint();
          (root.querySelector('#cu-past') || root.querySelector('#cu-quiz-result'))?.focus({ preventScroll: true });
        }, 'btn primary'); next.id = 'cu-next'; box.append(next);
      }
      content.append(box);
      function answer(reveal) {
        const past = box.querySelector('#cu-past').value.trim(), participle = box.querySelector('#cu-pp').value.trim();
        q.results[q.index] = { word: w, past, participle, ok: !reveal && wordOk(past, w.past) && wordOk(participle, w.participle) };
        q.answered = true; repaint(); root.querySelector('#cu-next')?.focus({ preventScroll: true });
      }
    }

    /* ---------- 文法重點 ---------- */
    function grammar() {
      data.grammar.forEach(block => {
        const box = el('section', 'panel cu-grammar');
        box.append(el('h3', null, block.title));
        block.points.forEach(p => box.append(el('p', null, p)));
        (block.examples || []).forEach(([sentence, zh]) => {
          const ex = el('p', 'cu-example'); ex.append(en(sentence)); audio(ex, sentence, '朗讀例句'); ex.append(el('span', 'note', zh)); box.append(ex);
        });
        content.append(box);
      });
    }

    /* ---------- 演練與作業 ---------- */
    const qid = (set, i) => `${set.id}-${i + 1}`;
    function tally(set) {
      const done = set.questions.map((_, i) => state.answers[qid(set, i)]).filter(Boolean);
      return { done: done.length, right: done.filter(a => a.ok).length, total: set.questions.length };
    }
    function practice() {
      const nav = el('div', 'chips cu-sets');
      data.sets.forEach(set => {
        const t = tally(set);
        const c = chip(set.short, state.set === set.id, () => { state.set = set.id; repaint(); }, t.done ? `${t.right}/${t.total}` : null);
        c.title = set.title; c.dataset.set = set.id; nav.append(c);
      });
      content.append(nav);
      const set = data.sets.find(s => s.id === state.set), t = tally(set);
      const box = el('section', 'panel cu-set'); box.dataset.set = set.id;
      const top = el('div', 'cu-set-top');
      const score = el('span', 'note', t.done ? `答對 ${t.right} / ${t.total}` : `${t.total} 題`); score.id = 'cu-score';
      top.append(el('h3', null, set.title), score);
      if (t.done) top.append(button('重做', () => { set.questions.forEach((_, i) => delete state.answers[qid(set, i)]); repaint(); }, 'btn small'));
      box.append(top);
      if (set.passage) {
        const passage = el('div', 'cu-passage'); passage.lang = 'en';
        set.passage.split('\n').forEach(line => passage.append(el('p', null, line)));
        const read = el('p', 'cu-read'); read.append(el('span', 'note', '朗讀文章')); audio(read, speechOf(set.passage), '朗讀文章');
        box.append(read, passage);
      }
      if (set.vocab) box.append(el('p', 'note cu-vocab', '📖 ' + set.vocab));
      set.questions.forEach((q, i) => box.append(q.type === 'choice' ? choice(set, q, i) : fill(set, q, i)));
      content.append(box);
    }
    function questionHead(q, i) {
      const p = el('p', 'cu-q'); p.append(el('b', null, `${i + 1}. `), en(q.q)); return p;
    }
    function record(set, i, value, ok) {
      state.answers[qid(set, i)] = { value, ok }; repaint();
      root.querySelector(`[data-q="${qid(set, i)}"]`)?.scrollIntoView({ block: 'nearest' });
    }
    function choice(set, q, i) {
      const id = qid(set, i), a = state.answers[id];
      const item = el('div', 'cu-item'); item.dataset.q = id; item.append(questionHead(q, i));
      const options = el('div', 'cu-options' + (q.options.some(o => o.length > 24) ? ' wide' : ''));
      q.options.forEach((text, k) => {
        const letter = LETTERS[k];
        const b = button('', () => record(set, i, letter, letter === q.answer), 'btn cu-option');
        b.dataset.option = letter; b.disabled = Boolean(a);
        b.append(el('span', 'cu-letter', `(${letter})`), en(text));
        if (a && letter === q.answer) b.classList.add('good'); else if (a && letter === a.value) b.classList.add('bad');
        options.append(b);
      });
      item.append(options);
      if (a && !a.ok) item.append(el('p', 'cu-feedback bad', `答案是 (${q.answer})`));
      return item;
    }
    function fill(set, q, i) {
      const id = qid(set, i), a = state.answers[id];
      const item = el('form', 'cu-item'); item.dataset.q = id; item.append(questionHead(q, i));
      const row = el('div', 'cu-fill');
      const input = el('input'); input.id = 'cu-in-' + id; input.setAttribute('aria-label', `第 ${i + 1} 題答案`);
      Object.assign(input, { autocomplete: 'off', spellcheck: false, autocapitalize: 'none', lang: 'en', value: a?.value || '', disabled: Boolean(a) });
      row.append(input);
      if (!a) {
        const check = el('button', 'btn small primary', '對答案'); check.type = 'submit';
        row.append(check, button('看答案', () => record(set, i, '', false), 'btn small'));
        item.onsubmit = e => { e.preventDefault(); if (input.value.trim()) record(set, i, input.value.trim(), sentenceOk(input.value, q.answers)); };
      }
      item.append(row);
      if (a) {
        const fb = el('p', 'cu-feedback ' + (a.ok ? 'good' : 'bad'));
        fb.append(a.ok ? '答對了！' : '答案：', en(q.answers[0])); audio(fb, q.answers[0], '朗讀答案');
        if (q.answers.length > 1) fb.append(el('span', 'note', `　也可以：${q.answers.slice(1).join(' / ')}`));
        item.append(fb);
      }
      return item;
    }

    if (state.view === 'grammar') grammar();
    else if (state.view === 'practice') practice();
    else if (u.quiz) quiz(); else wordList();
  }
  return Object.freeze({ render, normalize, sentenceOk, wordOk });
})();
