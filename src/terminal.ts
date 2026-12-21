import { CERTS, EDUCATION, JOBS, SKILLS } from './data';

// Code samples and the terminal's canned commands. Nothing here executes the samples.
export const SAMPLES = [
  { id: 'csharp', name: 'C#', file: 'Integrator.cs', out: ['{"id":"TPS-07","status":"IN"}'], code: `// Integrator System: legacy XML to JSON
var xml = XElement.Parse(
    "<gate><id>TPS-07</id><status>IN</status></gate>");

var message = new {
    id = (string)xml.Element("id"),
    status = (string)xml.Element("status")
};

Console.WriteLine(JsonSerializer.Serialize(message));` },
  { id: 'typescript', name: 'TypeScript', file: 'stock.ts', out: ['Coffee: 18 left', 'Tea: 9 left'], code: `// POS System for Quipster: stock after sales
type Sale = { item: string; qty: number };

const stock: Record<string, number> = { Coffee: 20, Tea: 10 };
const sales: Sale[] = [
  { item: "Coffee", qty: 2 },
  { item: "Tea", qty: 1 },
];
for (const { item, qty } of sales) stock[item] -= qty;

for (const [item, left] of Object.entries(stock)) {
  console.log(\`\${item}: \${left} left\`);
}` },
  { id: 'javascript', name: 'JavaScript', file: 'checkDigit.js', out: ['3'], code: `// Container tracking: ISO 6346 check digit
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
// Leave, Permission & Overtime System:
// hours beyond an 8-hour shift
$shifts = ['Mon' => 9, 'Tue' => 8, 'Wed' => 11];

$overtime = array_sum(array_map(
    fn($hours) => max(0, $hours - 8),
    $shifts
));

echo "Overtime this week: {$overtime} hours";` },
  { id: 'dart', name: 'Dart', file: 'fuel_request.dart', out: ['Fuel request: submitted', 'Fuel request: approved', 'Fuel request: delivered'], code: `// FUEL Mobile App: steps of a fuel request
enum Status { submitted, approved, delivered }

void main() {
  for (final status in Status.values) {
    print('Fuel request: \${status.name}');
  }
}` },
  { id: 'java', name: 'Java', file: 'Cart.java', out: ['Total: Rp 600000'], code: `// POS App for Bali Travel Startup: cart total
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
  { id: 'sql', name: 'SQL', file: 'containers.sql', out: ['status  | total', 'full    | 2', 'empty   | 1'], code: `-- Container Monitoring System: count per status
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
const WORDS = /^(var|new|string|type|const|if|return|fn|echo|enum|void|for|of|final|in|record|int|String|WITH|AS|VALUES|SELECT|COUNT|FROM|GROUP|ORDER|BY|DESC)$/;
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
    case 'help': return ['about           who I am', 'experience      where I have worked', 'projects        systems I have built', 'skills          languages and tools', 'education       degrees', 'certifications  CodinGame and HackerRank', 'contact         how to reach me', 'run php         run a sample by language', 'check CSQU3054383', '                test a container number', 'theme dark or theme light', '                change the colors', 'reset           undo your edits to a file', 'clear           empty the screen'];
    case 'about': return ['Aditya Maulana Zunaidi, Software Engineer', '5+ years building web and mobile systems across manufacturing, startup and port logistics environments.', 'Strong in backend and integration work, comfortable in legacy codebases.'];
    case 'experience': return JOBS.flatMap((j) => [j.when, `  ${j.role}, ${j.org}`]);
    // Key projects as named in the CV
    case 'projects': return [
      'Pelindo Solusi Digital', '  Super Depo System', '  Pelra System', '  FUEL System', '  PFUEL .NET Migration', '  APBS Reborn System', '  FUEL Mobile App', '  PFUEL Mobile Redesign', '  IHUB Integration Platform', '  Integrator System', '  Income Financial Application',
      'PT Tunas Kreasi Digital', '  POS App for Bali Travel Startup', '  POS System for Quipster', '  Woogigs POS', '  POS Backoffice', '  Customer Loyalty Website', '  Wooblazz CRM App',
      'PT Indra Jaya Swastika', '  Leave, Permission & Overtime System', '  Container Monitoring System', '  Gate In/Out Reporting System',
    ];
    case 'skills': return SKILLS.map(([k, v]) => `${k}: ${v}`);
    case 'education': return EDUCATION.flatMap((e) => [e.title, `  ${e.school}`]);
    case 'certifications': return CERTS.flatMap((g) => [g.group, ...g.items.map((c) => `  ${c.name}, ${c.when}`)]);
    case 'contact': return ['adityazunaidi115@gmail.com', '+62 859 3150 4125', 'Surabaya, Indonesia'];
    case 'check': {
      if (!/^[A-Z]{4}\d{7}$/.test(arg)) return ['Use 4 letters and 7 digits,', 'for example: check CSQU3054383'];
      const d = digit(arg.slice(0, 10));
      return d === Number(arg[10]) ? [arg + ' is valid'] : [arg + ' is not valid,', 'the last digit should be ' + d];
    }
    default: return ['Unknown command: ' + cmd, 'Type help to see the list.'];
  }
};
