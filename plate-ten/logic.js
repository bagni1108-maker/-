/* 번호판 10 만들기 — 계산 로직 (solver + evaluator) */

var NP10_SYM = { '+': '+', '-': '−', '*': '×', '/': '÷', '^': '^' };
var NP10_PREC = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };

function np10Leaf(v) { return { t: 'n', v: v }; }
function np10Node(op, a, b) { return { t: 'o', op: op, a: a, b: b }; }

function np10Value(n) {
  if (n.t === 'n') return n.v;
  var a = np10Value(n.a), b = np10Value(n.b);
  switch (n.op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b === 0 ? NaN : a / b;
    case '^': return (a === 0 && b === 0) ? NaN : Math.pow(a, b);
  }
  return NaN;
}

function np10String(n) {
  if (n.t === 'n') return String(n.v);
  var p = NP10_PREC[n.op];
  var L = np10String(n.a), R = np10String(n.b);
  if (n.a.t === 'o' && (NP10_PREC[n.a.op] < p || (n.op === '^' && n.a.op === '^'))) L = '(' + L + ')';
  if (n.b.t === 'o' && (NP10_PREC[n.b.op] < p || ((n.op === '-' || n.op === '/') && NP10_PREC[n.b.op] === p))) R = '(' + R + ')';
  return L + NP10_SYM[n.op] + R;
}

/* 네 자리 숫자를 한 번씩 써서 10이 되는 식을 찾는다. */
function np10FindSolutions(digits, allowPow, limit) {
  limit = limit || 5;
  var ops = allowPow ? ['+', '-', '*', '/', '^'] : ['+', '-', '*', '/'];
  var out = [];
  var perms = [];
  (function permute(rest, cur) {
    if (!rest.length) { perms.push(cur.slice()); return; }
    for (var i = 0; i < rest.length; i++) {
      cur.push(rest[i]);
      permute(rest.slice(0, i).concat(rest.slice(i + 1)), cur);
      cur.pop();
    }
  })([0, 1, 2, 3], []);

  for (var pi = 0; pi < perms.length; pi++) {
    var p = perms[pi];
    var A = np10Leaf(digits[p[0]]), B = np10Leaf(digits[p[1]]);
    var C = np10Leaf(digits[p[2]]), D = np10Leaf(digits[p[3]]);
    for (var oi = 0; oi < ops.length; oi++) {
      for (var oj = 0; oj < ops.length; oj++) {
        for (var ok = 0; ok < ops.length; ok++) {
          var o1 = ops[oi], o2 = ops[oj], o3 = ops[ok];
          var shapes = [
            np10Node(o3, np10Node(o2, np10Node(o1, A, B), C), D),
            np10Node(o3, np10Node(o2, A, np10Node(o1, B, C)), D),
            np10Node(o2, np10Node(o1, A, B), np10Node(o3, C, D)),
            np10Node(o1, A, np10Node(o2, np10Node(o3, B, C), D)),
            np10Node(o1, A, np10Node(o2, B, np10Node(o3, C, D)))
          ];
          for (var si = 0; si < shapes.length; si++) {
            var v = np10Value(shapes[si]);
            if (isFinite(v) && Math.abs(v - 10) < 1e-9) {
              out.push(np10String(shapes[si]));
              if (out.length >= limit) return out;
            }
          }
        }
      }
    }
  }
  return out;
}

/* 사용자가 만든 식(한 글자 토큰 배열)을 계산한다. ^는 오른쪽 결합. */
function np10Evaluate(tokens) {
  var i = 0;
  function peek() { return tokens[i]; }
  function expr() {
    var v = term();
    while (peek() === '+' || peek() === '-') {
      var op = tokens[i++];
      var r = term();
      v = op === '+' ? v + r : v - r;
    }
    return v;
  }
  function term() {
    var v = power();
    while (peek() === '*' || peek() === '/') {
      var op = tokens[i++];
      var r = power();
      v = op === '*' ? v * r : v / r;
    }
    return v;
  }
  function power() {
    var base = unary();
    if (peek() === '^') {
      i++;
      var ex = power();
      if (base === 0 && ex === 0) return NaN;
      return Math.pow(base, ex);
    }
    return base;
  }
  function unary() {
    if (peek() === '-') { i++; return -unary(); }
    if (peek() === '+') { i++; return +unary(); }
    return primary();
  }
  function primary() {
    var t = peek();
    if (t === '(') {
      i++;
      var v = expr();
      if (peek() !== ')') throw new Error('괄호가 맞지 않아요');
      i++;
      return v;
    }
    if (typeof t === 'string' && /^\d$/.test(t)) {
      var s = '';
      while (typeof peek() === 'string' && /^\d$/.test(peek())) { s += tokens[i++]; }
      return Number(s);
    }
    throw new Error('식을 확인해 주세요');
  }
  var v = expr();
  if (i !== tokens.length) throw new Error('식이 아직 완성되지 않았어요');
  return v;
}

/* ============================================================
   두 자리 암산 단계 (2~5단계)
   - 문제 만들기: np10NewProblem(tier, stage)
   - 수 조작 식 검증: np10CheckTransform(text, a, op, b)
   - 힌트: np10HintFor(a, op, b)
   ============================================================ */

/* 화면에 나온 기호를 계산 가능한 문자로 바꾸고 공백을 지운다. */
function np10NormText(s) {
  if (!s) return '';
  var map = {
    '×': '*', '✕': '*', '·': '*', 'x': '*', 'X': '*',
    '÷': '/', '−': '-', '–': '-', '—': '-', '＋': '+', '－': '-', '＝': '', '=': ''
  };
  var out = '';
  for (var i = 0; i < s.length; i++) {
    var ch = s.charAt(i);
    if (ch === ' ' || ch === '\t' || ch === ',' || ch === '\n') continue;
    out += (map[ch] !== undefined ? map[ch] : ch);
  }
  return out;
}

function np10ScanNumbers(norm) {
  var nums = [], n = '';
  for (var i = 0; i < norm.length; i++) {
    var c = norm.charAt(i);
    if (c >= '0' && c <= '9') { n += c; }
    else if (n) { nums.push(Number(n)); n = ''; }
  }
  if (n) nums.push(Number(n));
  return nums;
}

/* 앞에 숫자나 ')'가 있는 연산자만 이항 연산자로 센다. */
function np10CountBinOps(norm) {
  var cnt = 0, prev = '';
  for (var i = 0; i < norm.length; i++) {
    var c = norm.charAt(i);
    if (c === '+' || c === '-' || c === '*' || c === '/' || c === '^') {
      if (prev === ')' || (prev >= '0' && prev <= '9')) cnt++;
    }
    prev = c;
  }
  return cnt;
}

function np10AnswerOf(a, op, b) {
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  return a * b;
}

/*
  수 조작 식 검증
  - 계산값이 a op b 와 같은가
  - 답 하나만 쓴 식은 아닌가 (연산자 0개)
  - 원래 식 그대로 쓴 건 아닌가 (19*23, (19)*(23), 23*19)
  - 수를 실제로 바꿨는가 (연산자 2개 이상 또는 두 수가 모두 원래와 다름)
  돌려주는 값: { ok, reason, value, answer, normalized }
  reason: 'empty' | 'syntax' | 'answerOnly' | 'sameAsOriginal' | 'wrongValue' | 'ok'
*/
function np10CheckTransform(text, a, op, b) {
  var norm = np10NormText(text);
  var answer = np10AnswerOf(a, op, b);
  if (!norm) return { ok: false, reason: 'empty', value: NaN, answer: answer };

  var v;
  try {
    v = np10Evaluate(norm.split(''));
  } catch (e) {
    return { ok: false, reason: 'syntax', message: String((e && e.message) || '식을 확인해 주세요'), value: NaN, answer: answer };
  }
  if (!isFinite(v)) {
    return { ok: false, reason: 'syntax', message: '계산할 수 없는 식이에요', value: v, answer: answer };
  }

  var nums = np10ScanNumbers(norm);
  var binOps = np10CountBinOps(norm);
  var noParen = norm.replace(/[()]/g, '');
  var orig = a + op + b;

  if (binOps === 0 || nums.length <= 1) {
    return { ok: false, reason: 'answerOnly', value: v, answer: answer };
  }
  if (noParen === orig || noParen === (b + op + a)) {
    return { ok: false, reason: 'sameAsOriginal', value: v, answer: answer };
  }
  if (binOps === 1 && nums.length === 2 &&
      ((nums[0] === a && nums[1] === b) || (nums[0] === b && nums[1] === a))) {
    return { ok: false, reason: 'sameAsOriginal', value: v, answer: answer };
  }
  if (Math.abs(v - answer) > 1e-9) {
    return { ok: false, reason: 'wrongValue', value: v, answer: answer };
  }
  return { ok: true, reason: 'ok', value: v, answer: answer, normalized: norm };
}

/* ---------- 문제 만들기 (7단계) ----------
   2 10 만들기 덧셈 · 3 어림수 뺄셈 · 4 수 가르기 덧·뺄셈
   5 곱셈 트릭(×5·×9·×11·×25) · 6 두 자리 곱셈 · 7 혼합(2~6에서 뽑기)
   모든 문제는 np10LegalProblem의 필수 조건을 통과한 것만 쓴다.
*/
var NP10_HARD_ONES = [3, 4, 6, 7];
var NP10_SOFT_ONES = [9, 1, 8, 2, 5];
var NP10_X25_LIST = [12, 16, 24, 28, 32, 36];

function np10Ones(n) { return n % 10; }
function np10RandInt(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
function np10PickOne(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function np10TensMax(tier) {
  return tier === 'easy' ? 3 : (tier === 'normal' ? 5 : 7);
}
function np10TensPair(tier) {
  var lo = tier === 'easy' ? 4 : (tier === 'normal' ? 5 : 6);
  var hi = tier === 'easy' ? 6 : (tier === 'normal' ? 8 : 9);
  var ta = np10RandInt(lo, hi);
  var tb = np10RandInt(1, Math.max(1, ta - 2));
  return { ta: ta, tb: tb };
}

/* ② 10 만들기 덧셈: 받아올림이 있고, 한쪽 끝자리가 8 또는 9 */
function np10GenAdd10(tier) {
  var tensMax = np10TensMax(tier);
  var cap = tier === 'easy' ? 100 : (tier === 'normal' ? 120 : 150);
  for (var i = 0; i < 80; i++) {
    var ta = np10RandInt(1, tensMax), tb = np10RandInt(1, tensMax);
    var ua, ub;
    if (Math.random() < 0.5) {
      ua = np10PickOne([8, 9]);
      ub = np10RandInt(2, 9);
    } else {
      ub = np10PickOne([8, 9]);
      ua = np10RandInt(2, 9);
    }
    var a = ta * 10 + ua, b = tb * 10 + ub;
    if (a + b <= cap) return { a: a, op: '+', b: b };
  }
  return null;
}

/* ③ 어림수 뺄셈: 받아내림이 있고, 빼는 수 끝자리가 8·9이거나 빼지는 수가 10의 배수 */
function np10GenSubRound(tier) {
  for (var i = 0; i < 100; i++) {
    var tp = np10TensPair(tier);
    var a, b;
    if (Math.random() < 0.72) {
      var ub = np10PickOne([8, 9]);
      var ua = np10RandInt(0, ub - 1);
      a = tp.ta * 10 + ua;
      b = tp.tb * 10 + ub;
    } else {
      var ub2 = np10RandInt(2, 7);
      a = tp.ta * 10;
      b = tp.tb * 10 + ub2;
    }
    if (b < 10 || a - b < 10) continue;
    return { a: a, op: '-', b: b };
  }
  return null;
}

/* ④ 수 가르기 덧셈: 받아올림 + 두 수 모두 끝자리 3·4·5·6·7 (8·9 없음) */
function np10GenSplitAdd(tier) {
  var tensMax = np10TensMax(tier);
  var cap = tier === 'easy' ? 100 : (tier === 'normal' ? 130 : 160);
  for (var i = 0; i < 80; i++) {
    var ua = np10RandInt(3, 7), ub = np10RandInt(3, 7);
    if (ua + ub < 10) continue;
    var a = np10RandInt(1, tensMax) * 10 + ua;
    var b = np10RandInt(1, tensMax) * 10 + ub;
    if (a + b <= cap) return { a: a, op: '+', b: b };
  }
  return null;
}

/* ④ 수 가르기 뺄셈: 받아내림 + 빼는 수 끝자리 3·4·5·6·7 + 빼지는 수 끝자리 0 아님 */
function np10GenSplitSub(tier) {
  for (var i = 0; i < 100; i++) {
    var ub = np10RandInt(3, 7);
    var ua = np10RandInt(1, ub - 1);
    var tp = np10TensPair(tier);
    var a = tp.ta * 10 + ua, b = tp.tb * 10 + ub;
    if (a - b < 10) continue;
    return { a: a, op: '-', b: b };
  }
  return null;
}

/* ⑤ 곱셈 트릭 */
function np10GenMulTrick(tier) {
  if (tier === 'easy') {
    /* 짝수 × 5 → 반으로 나눠 ×10, 가끔 작은 4의 배수 × 25 */
    if (Math.random() < 0.8) {
      var e = np10RandInt(6, 24) * 2;
      return (Math.random() < 0.5)
        ? { a: 5, op: '*', b: e }
        : { a: e, op: '*', b: 5 };
    }
    return { a: np10PickOne([12, 16, 24]), op: '*', b: 25 };
  }
  if (tier === 'normal') {
    /* × 9 또는 × 11 (가끔 4의 배수 × 25) */
    if (Math.random() < 0.75) {
      var m = np10RandInt(12, 45);
      if (m % 10 === 0) m += 1;
      return { a: m, op: '*', b: np10PickOne([9, 11]) };
    }
    return { a: np10PickOne([24, 28, 32, 36]), op: '*', b: 25 };
  }
  /* hard: 짝수 × 15, 또는 4의 배수 × 25 */
  if (Math.random() < 0.65) return { a: np10RandInt(6, 18) * 2, op: '*', b: 15 };
  return { a: np10PickOne([24, 28, 32, 36]), op: '*', b: 25 };
}

/* ⑥ 두 자리 곱셈: 끝자리 9·1·8·2·5 중 하나, hard는 둘 다 3·4·6·7 */
function np10GenMulTwo(tier) {
  for (var i = 0; i < 100; i++) {
    var a, b;
    if (tier === 'hard') {
      a = np10RandInt(1, 4) * 10 + np10PickOne(NP10_HARD_ONES);
      b = np10RandInt(1, 3) * 10 + np10PickOne(NP10_HARD_ONES);
    } else {
      a = np10RandInt(1, 4) * 10 + np10PickOne(NP10_SOFT_ONES);
      b = np10RandInt(1, 3) * 10 + np10PickOne(NP10_SOFT_ONES);
    }
    if (a < 12 || a > 49 || b < 12 || b > 39) continue;
    if (tier === 'easy' && (a > 39 || b > 29)) continue;
    return { a: a, op: '*', b: b };
  }
  return null;
}

/* 단계별 필수 조건 검사 (테스트에서도 그대로 쓴다) */
function np10LegalProblem(p, stage, tier) {
  if (!p) return false;
  var a = p.a, b = p.b, op = p.op;
  stage = Number(stage) || 0;
  if (typeof a !== 'number' || typeof b !== 'number') return false;
  if (a !== Math.round(a) || b !== Math.round(b)) return false;
  /* 5단계 곱셈 트릭은 9·11·5처럼 한 자리 수가 섞인다 (23×9, 16×5) */
  if (stage === 5) {
    if (a < 5 || b < 5 || a > 99 || b > 99) return false;
  } else if (a < 10 || a > 99 || b < 10 || b > 99) {
    return false;
  }
  var ua = a % 10, ub = b % 10;

  if (op === '+') {
    if (stage === 2) return (ua + ub >= 10) && (ua >= 8 || ub >= 8);
    if (stage === 4) return (ua + ub >= 10) && ua >= 1 && ub >= 1 && ua <= 7 && ub <= 7;
    return false;
  }
  if (op === '-') {
    if (a - b <= 0) return false;
    if (stage === 3) {
      if (!(ua < ub)) return false;
      if (!(ub === 8 || ub === 9 || ua === 0)) return false;
      return ub !== 0;
    }
    if (stage === 4) return (ua < ub) && ub >= 3 && ub <= 7 && ua !== 0;
    return false;
  }
  if (op !== '*') return false;

  if (stage === 5) {
    var p1 = (b === 5 && a % 2 === 0 && a >= 12 && a <= 48) ||
             (a === 5 && b % 2 === 0 && b >= 12 && b <= 48);
    var p2 = (b === 9 || b === 11) && a >= 12 && a <= 45 && a % 10 !== 0;
    var p3 = (b === 25 && NP10_X25_LIST.indexOf(a) >= 0) ||
             (b === 15 && a % 2 === 0 && a >= 12 && a <= 36);
    return p1 || p2 || p3;
  }
  if (stage === 6) {
    if (a < 12 || a > 49 || b < 12 || b > 39) return false;
    if (ua === 0 && ub === 0) return false;
    if (tier === 'hard') return NP10_HARD_ONES.indexOf(ua) >= 0 && NP10_HARD_ONES.indexOf(ub) >= 0;
    return NP10_SOFT_ONES.indexOf(ua) >= 0 || NP10_SOFT_ONES.indexOf(ub) >= 0;
  }
  return false;
}

function np10BuildProblem(stage, tier) {
  var p = null;
  if (stage === 2) p = np10GenAdd10(tier);
  else if (stage === 3) p = np10GenSubRound(tier);
  else if (stage === 4) p = (Math.random() < 0.5) ? np10GenSplitAdd(tier) : np10GenSplitSub(tier);
  else if (stage === 5) p = np10GenMulTrick(tier);
  else if (stage === 6) p = np10GenMulTwo(tier);
  if (!p) return null;
  if (!np10LegalProblem(p, stage, tier)) return null;
  p.answer = np10AnswerOf(p.a, p.op, p.b);
  return p;
}

/* 조건을 한 번도 못 채웠을 때 쓰는 안전한 예시 */
var NP10_FALLBACKS = {
  '2': { a: 28, op: '+', b: 35 },
  '3': { a: 52, op: '-', b: 19 },
  '4': { a: 37, op: '+', b: 46 },
  '5': { a: 16, op: '*', b: 5 },
  '5easy': { a: 16, op: '*', b: 5 },
  '5normal': { a: 23, op: '*', b: 9 },
  '5hard': { a: 24, op: '*', b: 25 },
  '6': { a: 19, op: '*', b: 23 },
  '6hard': { a: 23, op: '*', b: 14 }
};
function np10FallbackFor(stage, tier) {
  return NP10_FALLBACKS[String(stage) + tier] || NP10_FALLBACKS[String(stage)] || NP10_FALLBACKS['2'];
}

/*
  np10NewProblem(tier, stage)
  - stage 2~6: 그 단계 규칙으로만 출제
  - stage 7: ②~⑥ 중 하나를 골라 같은 규칙으로 출제 (혼합)
  - 돌려주는 문제에는 실제로 쓴 stage와 tier가 붙는다 (p.stage, p.tier)
*/
function np10NewProblem(tier, stage) {
  var t = (tier === 'easy' || tier === 'hard') ? tier : 'normal';
  var st = Math.round(Number(stage) || 0);
  if (st >= 7) st = np10PickOne([2, 3, 4, 5, 6]);
  if (st < 2) st = 2;

  for (var i = 0; i < 240; i++) {
    var p = np10BuildProblem(st, t);
    if (p && np10LegalProblem(p, st, t)) {
      p.stage = st;
      p.tier = t;
      return p;
    }
  }
  var fb = np10FallbackFor(st, t);
  return { a: fb.a, op: fb.op, b: fb.b, answer: np10AnswerOf(fb.a, fb.op, fb.b), stage: st, tier: t };
}

/* ============================================================
   여러 식 보너스 · 점수 계산
   ============================================================ */
var NP10_POINTS = { solve: 100, extraFormula: 50, metersPerPoint: 10 };

/* 괄호가 식 전체를 감싸고 있는지 검사한다. */
function np10WrappedInParens(s) {
  if (s.length < 2 || s.charAt(0) !== '(' || s.charAt(s.length - 1) !== ')') return false;
  var depth = 0;
  for (var i = 0; i < s.length; i++) {
    var c = s.charAt(i);
    if (c === '(') depth++;
    else if (c === ')') {
      depth--;
      if (depth < 0) return false;
      if (depth === 0 && i < s.length - 1) return false;
    }
  }
  return depth === 0;
}

/*
  같은 식인지 비교하는 열쇠
  - × * · x X → * , ÷ → / , − – — → - , 공백·쉼표 제거
  - (20) 처럼 숫자 하나만 감싼 괄호 제거
  - 식 전체를 감싼 겉 괄호 제거 (20*23-23) vs ((20*23-23))
*/
function np10FormulaKey(text) {
  var key = np10NormText(text);
  var prev;
  do {
    prev = key;
    key = key.replace(/\((\d+)\)/g, '$1');
    if (np10WrappedInParens(key)) key = key.slice(1, -1);
  } while (key !== prev);
  return key;
}

function np10PrettyNorm(norm) {
  return String(norm || '').replace(/\*/g, '×').replace(/\//g, '÷').replace(/-/g, '−');
}

/*
  수 조작 식을 목록(list)에 받아들인다.
  - 유효성(np10CheckTransform) 통과 + 아직 없는 새 식일 때만 list에 추가
  - 두 번째 식부터 보너스 +50점
  돌려주는 값: { ok, reason, key, text, count, bonus, ... }
  reason: 'duplicate' | 'empty' | 'syntax' | 'answerOnly' | 'sameAsOriginal' | 'wrongValue' | 'ok'
*/
function np10RegisterFormula(list, text, a, op, b, displayText) {
  var res = np10CheckTransform(text, a, op, b);
  if (!res.ok) {
    return { ok: false, reason: res.reason, message: res.message, value: res.value, answer: res.answer, count: list.length };
  }
  var key = np10FormulaKey(text);
  for (var i = 0; i < list.length; i++) {
    if (list[i].key === key) {
      return { ok: false, reason: 'duplicate', duplicateOf: i, key: key, value: res.value, answer: res.answer, count: list.length };
    }
  }
  var shown = displayText || np10PrettyNorm(res.normalized);
  list.push({ key: key, text: shown, norm: res.normalized });
  var bonus = list.length > 1 ? NP10_POINTS.extraFormula : 0;
  return { ok: true, reason: 'ok', key: key, text: shown, value: res.value, answer: res.answer, count: list.length, bonus: bonus };
}

/* 정답 하나당 점수: 기본 100점 + 식이 하나 더 늘 때마다 50점 */
function np10SolvePoints(formulaCount) {
  var n = Math.max(1, Math.floor(Number(formulaCount) || 1));
  return NP10_POINTS.solve + (n - 1) * NP10_POINTS.extraFormula;
}

/* 주행 거리 점수: 10m 마다 1점 */
function np10DistancePoints(meters) {
  var m = Number(meters) || 0;
  if (m <= 0) return 0;
  return Math.floor(m / NP10_POINTS.metersPerPoint);
}

/* 게임이 끝났을 때의 총점 계산 */
function np10TotalBreakdown(score, meters) {
  var m = Math.max(0, Math.round(Number(meters) || 0));
  var sc = Math.max(0, Math.round(Number(score) || 0));
  var dist = np10DistancePoints(m);
  return { distanceMeters: m, distancePoints: dist, solvePoints: sc, total: dist + sc };
}

/* ---------- 힌트 (정답은 알려주지 않는다) ---------- */
/* 숫자를 읽었을 때 받침이 있는지로 조사를 고른다. 40(사십)·1(일)·3(삼)은 받침 있음. */
function np10Josa(n, withBatchim, withoutBatchim) {
  var u = Math.abs(n) % 10;
  var has = (u === 0 || u === 1 || u === 3 || u === 6 || u === 7 || u === 8);
  return has ? withBatchim : withoutBatchim;
}
function np10Eul(n) { return n + np10Josa(n, '을', '를'); }

/* 덧셈: 끝자리 8·9는 10으로 올려 더하고, 아니면 십의 자리·일의 자리로 가른다. */
function np10HintAdd(a, b) {
  var ua = a % 10, ub = b % 10;
  if (ua === 9) return np10Eul(a) + ' ' + (a + 1) + '−1로 → ' + (a + 1) + ' + ' + b + ' − 1';
  if (ua === 8) return np10Eul(a) + ' ' + (a + 2) + '−2로 → ' + (a + 2) + ' + ' + b + ' − 2';
  if (ub === 9) return np10Eul(b) + ' ' + (b + 1) + '−1로 → ' + a + ' + ' + (b + 1) + ' − 1';
  if (ub === 8) return np10Eul(b) + ' ' + (b + 2) + '−2로 → ' + a + ' + ' + (b + 2) + ' − 2';
  if (ua === 1) return np10Eul(a) + ' ' + (a - 1) + '+1로 → ' + (a - 1) + ' + ' + b + ' + 1';
  if (ub === 1) return np10Eul(b) + ' ' + (b - 1) + '+1로 → ' + a + ' + ' + (b - 1) + ' + 1';
  if (ua === 2) return np10Eul(a) + ' ' + (a - 2) + '+2로 → ' + (a - 2) + ' + ' + b + ' + 2';
  if (ub === 2) return np10Eul(b) + ' ' + (b - 2) + '+2로 → ' + a + ' + ' + (b - 2) + ' + 2';
  return '십의 자리끼리, 일의 자리끼리 → ' + (a - ua) + ' + ' + (b - ub) + ' + ' + ua + ' + ' + ub;
}

/* 뺄셈: 빼는 수를 10으로 올려 빼고 올린 만큼 더한다. 딱 떨어지면 십·일로 가른다. */
function np10HintSub(a, b) {
  var ua = a % 10, ub = b % 10;
  if (ub === 9) return np10Eul(b) + ' ' + (b + 1) + '−1로 → ' + a + ' − ' + (b + 1) + ' + 1';
  if (ub === 8) return np10Eul(b) + ' ' + (b + 2) + '−2로 → ' + a + ' − ' + (b + 2) + ' + 2';
  if (ub === 1) return np10Eul(b) + ' ' + (b - 1) + '+1로 → ' + a + ' − ' + (b - 1) + ' − 1';
  if (ub === 2) return np10Eul(b) + ' ' + (b - 2) + '+2로 → ' + a + ' − ' + (b - 2) + ' − 2';
  if (ua === 0) return a + np10Josa(a, '은', '는') + ' 딱 떨어져요 → ' + a + ' − ' + (b - ub) + ' − ' + ub;
  return np10Eul(b) + ' ' + (b - ub) + '과 ' + ub + np10Josa(ub, '으로', '로') + ' → ' + a + ' − ' + (b - ub) + ' − ' + ub;
}

/* 곱셈: ×5·×9·×11·×25는 그 요령으로, 두 자리끼리는 어림수나 가르기로. */
function np10HintMul(a, b) {
  if (b === 5 || a === 5) {
    if (a === 5) return '5×' + b + ' → 10×' + (b / 2);
    return a + '×5 → ' + (a / 2) + '×10';
  }
  if (b === 9) return a + '×9 → ' + a + '×10 − ' + a;
  if (b === 11) return a + '×11 → ' + a + '×10 + ' + a;
  if (b === 25 && a % 4 === 0) return a + '×25 → ' + (a / 4) + '×100';
  if (b === 15 && a % 2 === 0 && (a / 2) !== b) return a + '×15 → ' + (a / 2) + '×30';
  if (b === 15) return a + '×15 → ' + a + '×10 + ' + a + '×5';
  return np10HintMulTwo(a, b);
}

function np10MulRank(u) {
  if (u === 9 || u === 1) return 3;
  if (u === 8 || u === 2) return 2;
  if (u === 5) return 1;
  return 0;
}

function np10HintMulSplit(a, b) {
  var ub = b % 10, tb = b - ub;
  if (ub === 0) return a + '×' + b + ' → ' + a + '×' + (b / 10) + '×10';
  return a + '×' + b + ' → ' + a + '×' + tb + ' + ' + a + '×' + ub;
}

function np10HintMulTwo(a, b) {
  var ua = a % 10, ub = b % 10;
  var ra = np10MulRank(ua), rb = np10MulRank(ub);
  if (ra === 0 && rb === 0) return np10HintMulSplit(a, b);
  if (ra >= rb) {
    if (ua === 9) return a + '×' + b + ' → ' + (a + 1) + '×' + b + ' − ' + b;
    if (ua === 1) return a + '×' + b + ' → ' + (a - 1) + '×' + b + ' + ' + b;
    if (ua === 8) return a + '×' + b + ' → ' + (a + 2) + '×' + b + ' − 2×' + b;
    if (ua === 2) return a + '×' + b + ' → ' + (a - 2) + '×' + b + ' + 2×' + b;
    return np10HintMulSplit(a, b);
  }
  if (ub === 9) return a + '×' + b + ' → ' + a + '×' + (b + 1) + ' − ' + a;
  if (ub === 1) return a + '×' + b + ' → ' + a + '×' + (b - 1) + ' + ' + a;
  if (ub === 8) return a + '×' + b + ' → ' + a + '×' + (b + 2) + ' − ' + a + '×2';
  if (ub === 2) return a + '×' + b + ' → ' + a + '×' + (b - 2) + ' + ' + a + '×2';
  return np10HintMulSplit(a, b);
}

function np10HintFor(a, op, b) {
  if (!a || !b) return '';
  if (op === '+') return np10HintAdd(a, b);
  if (op === '-') return np10HintSub(a, b);
  if (op === '*') return np10HintMul(a, b);
  return '';
}
