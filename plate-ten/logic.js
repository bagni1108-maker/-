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
