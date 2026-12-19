// Code samples and the terminal's canned commands. Nothing here executes the samples.
export const SAMPLES = [
  { id: 'csharp', name: 'C#', file: 'Integrator.cs', out: ['{"id":"TPS-07","status":"IN"}'], code: `// Turn a legacy XML message into JSON
var xml = XElement.Parse(
    "<gate><id>TPS-07</id><status>IN</status></gate>");

var message = new {
    id = (string)xml.Element("id"),
    status = (string)xml.Element("status")
};

Console.WriteLine(JsonSerializer.Serialize(message));` },
  { id: 'typescript', name: 'TypeScript', file: 'depot.ts', out: ['2 containers in depot'], code: `// Count what is still in the depot
type Move = { id: string; gate: "IN" | "OUT" };

const moves: Move[] = [
  { id: "A1", gate: "IN" },
  { id: "B2", gate: "IN" },
  { id: "A1", gate: "OUT" },
  { id: "C3", gate: "IN" },
];
const total = moves.reduce(
  (n, m) => n + (m.gate === "IN" ? 1 : -1), 0);
console.log(\`\${total} containers in depot\`);` },
  { id: 'javascript', name: 'JavaScript', file: 'checkDigit.js', out: ['3'], code: `// ISO 6346 check digit of a container number
const value = (c) => {
  if (c >= "0" && c <= "9") return Number(c);
  const n = c.charCodeAt(0) - 55;
  return n + Math.floor((n - 1) / 10);
};
const checkDigit = (id) =>
  [...id].reduce((sum, c, i) =>
    sum + value(c) * 2 ** i, 0) % 11 % 10;

console.log(checkDigit("CSQU305438"));` },
  { id: 'php', name: 'PHP', file: 'overtime.php', out: ['Overtime this week: 4 hours'], code: `<?php
// Hours worked beyond an 8-hour shift
$shifts = ['Mon' => 9, 'Tue' => 8, 'Wed' => 11];

$overtime = array_sum(array_map(
    fn($hours) => max(0, $hours - 8),
    $shifts
));

echo "Overtime this week: {$overtime} hours";` },
  { id: 'dart', name: 'Dart', file: 'fuel_request.dart', out: ['Fuel request: submitted', 'Fuel request: approved', 'Fuel request: delivered'], code: `// Steps of a fuel request
enum Status { submitted, approved, delivered }

void main() {
  for (final status in Status.values) {
    print('Fuel request: \${status.name}');
  }
}` },
  { id: 'java', name: 'Java', file: 'Cart.java', out: ['Total: Rp 600000'], code: `// Total of a point-of-sale cart
record Item(String name, int price, int qty) {}

void main() {
  var cart = List.of(
      new Item("Tour", 250000, 2),
      new Item("Transfer", 100000, 1));
  int total = cart.stream()
      .mapToInt(i -> i.price() * i.qty())
      .sum();
  System.out.println("Total: Rp " + total);
}` },
  { id: 'sql', name: 'SQL', file: 'containers.sql', out: ['status  | total', 'full    | 2', 'empty   | 1'], code: `-- Containers per status
WITH containers (id, status) AS (
  VALUES ('A1', 'full'),
         ('B2', 'empty'),
         ('C3', 'full')
)
SELECT status, COUNT(*) AS total
FROM containers
GROUP BY status
ORDER BY total DESC;` }
];
// 'c' = command the visitor typed, 'o' = output
export type Row = ['c' | 'o', string];
export const INTRO: Row[] = [['o', 'Type a command, or pick one below.']];
const WORDS = /^(var|new|string|type|const|if|return|fn|echo|enum|void|for|final|in|record|int|String|WITH|AS|VALUES|SELECT|COUNT|FROM|GROUP|ORDER|BY|DESC)$/;
const TOKEN = /(\/\/.*|--\s.*|<\?php)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+\b)|(\$?[A-Za-z_]\w*)|(\s+|[^\sA-Za-z_$\d"'`]+|.)/g;
export const paint = (text: string) => {
  const out: { t: string; c: string }[] = [];
  for (const m of text.matchAll(TOKEN)) {
    const c = m[1] ? '#9DB2BC' : m[2] ? '#F5B98F' : m[3] ? '#F2D38B' : m[4] && WORDS.test(m[4]) ? '#8CC8EC' : '#FFFFFF';
    out.push({ t: m[0], c });
  }
  return out;
};
// ISO 6346 check digit
const digit = (id: string) => {
  const value = (c: string) => { if (c >= '0' && c <= '9') return Number(c); const n = c.charCodeAt(0) - 55; return n + Math.floor((n - 1) / 10); };
  return [...id].reduce((s, c, i) => s + value(c) * 2 ** i, 0) % 11 % 10;
};
export const answer = (raw: string): string[] => {
  const [cmd, ...rest] = raw.trim().split(/\s+/);
  const arg = rest.join('').toUpperCase().replace(/[^A-Z0-9]/g, '');
  switch (cmd.toLowerCase()) {
    case 'help': return ['projects   systems I have built', 'skills     languages and tools', 'contact    how to reach me', 'run php    run a sample by language', 'check CSQU3054383', '           test a container number', 'theme dark or theme light', '           change the colors', 'reset      undo your edits to a file', 'clear      empty the screen'];
    case 'projects': return ['Pelindo: APBS Reborn, Super Depo,', 'Pelra, IHUB, Integrator, FUEL,', 'FUEL Mobile, PFUEL Migration,', 'PFUEL Mobile, Income Financial', 'Tunas Kreasi: Woogigs, Quipster,', 'POS backoffice, Bali travel POS,', 'loyalty website, Wooblazz CRM', 'Indra Jaya: leave and overtime,', 'container monitoring, gate in/out'];
    case 'skills': return ['JavaScript, TypeScript, PHP, Java,', 'Dart, C#, SQL', 'Node.js, Laravel, ASP.NET Core,', 'React, Flutter, Docker, AWS, SAP'];
    case 'contact': return ['adityazunaidi115@gmail.com', 'Surabaya, Indonesia'];
    case 'check': {
      if (!/^[A-Z]{4}\d{7}$/.test(arg)) return ['Use 4 letters and 7 digits,', 'for example: check CSQU3054383'];
      const d = digit(arg.slice(0, 10));
      return d === Number(arg[10]) ? [arg + ' is valid'] : [arg + ' is not valid,', 'the last digit should be ' + d];
    }
    default: return ['Unknown command: ' + cmd, 'Type help to see the list.'];
  }
};
