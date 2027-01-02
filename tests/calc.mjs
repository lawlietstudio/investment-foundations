// Re-computes the worked calculations in the step-by-step blocks ("st"), so a reader who
// types what is shown into a calculator gets what is shown. Lines with letters are not checked.
const SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };

export function evaluate(src) {
  const s = src.replace(/<sup>(.*?)<\/sup>/g, '^($1)').replace(/(\d),(?=\d{3})/g, '$1').replace(/[（[]/g, '(').replace(/[）\]]/g, ')').replace(/\s+/g, '');
  let i = 0;
  const bad = () => { throw new Error(`cannot read "${src}" at "${s.slice(i)}"`); };
  const sum = () => { let v = prod(); while ('+−'.includes(s[i] || ' ')) v = s[i++] === '+' ? v + prod() : v - prod(); return v; };
  const prod = () => { let v = sign(); while ('×÷'.includes(s[i] || ' ')) v = s[i++] === '×' ? v * sign() : v / sign(); return v; };
  const sign = () => (s[i] === '−' ? (i++, -sign()) : power());
  const power = () => {
    let v = atom();
    for (;;) {
      if (s[i] === '%') { v /= 100; i++; }
      else if (s[i] in SUP) { let n = ''; while (s[i] in SUP) n += SUP[s[i++]]; v **= +n; }
      else if (s[i] === '^') { i++; v **= s[i] === '−' ? (i++, -atom()) : atom(); }
      else return v;
    }
  };
  const atom = () => {
    if (s[i] === '(') { i++; const v = sum(); if (s[i++] !== ')') bad(); return v; }
    if (s[i] === '√') { i++; return Math.sqrt(atom()); }
    if (s.startsWith('ln', i)) { i += 2; return Math.log(atom()); }
    if (s[i] === 'e') { i++; return Math.E; }
    const m = /^\d+(\.\d+)?/.exec(s.slice(i));
    if (!m) bad();
    i += m[0].length;
    return +m[0];
  };
  const v = sum();
  if (i < s.length) bad();
  return v;
}

// returns null when fine, 'skip' when the line has words, or what is wrong
export function checkCalc(line) {
  const t = line.replace(/<\/?b>/g, '');
  if (/[\u4e00-\u9fff]|[A-Za-zα-ωΑ-Ωµ̂̄]/.test(t.replace(/<\/?sup>/g, '').replace(/ln|e(?=\^|<sup>|[⁰¹²³⁴-⁹])/g, ''))) return 'skip';
  const parts = t.split(/([=≈])/);
  if (parts.length < 3) return 'skip';
  try {
    for (let k = 2; k < parts.length; k += 2) {
      const a = evaluate(parts[k - 2]), b = evaluate(parts[k]);
      const num = /^\s*[−-]?[\d,]*\.?(\d*)\s*(%?)\s*$/.exec(parts[k]);
      const dec = num ? (/\./.test(parts[k]) ? num[1].length : 0) + (num[2] ? 2 : 0) : 9;
      const tol = (parts[k - 1] === '≈' ? 2.5 : 0.501) * 10 ** -dec + 1e-9 * Math.abs(a);
      if (Math.abs(a - b) > tol) return `${parts[k - 2].trim()} is ${+a.toPrecision(8)}, not ${parts[k].trim()}`;
    }
  } catch (e) { return e.message; }
  return null;
}
