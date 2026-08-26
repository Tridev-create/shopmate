import fs from 'fs';

let source = fs.readFileSync('origin-store-page.tsx', 'utf8');

// 1. Remove the `<nav>` sidebar
let processed = source.replace(/<nav[\s\S]*?<\/nav>/, '');

// 2. Wrap in Fragment to fix JSX syntax error with comments
processed = processed.replace(/return \(/, 'return (\n    <>');
processed = processed.replace(/  \);\n}/, '    </>\n  );\n}');

// 3. Fix imports
processed = processed.replace(/from "\.\/ShareStoreButton"/, 'from "../../ShareStoreButton"');

// 4. Create directory and save
fs.mkdirSync('src/app/(dashboard)/dashboard/store/subscription/dashboard', { recursive: true });
fs.writeFileSync('src/app/(dashboard)/dashboard/store/subscription/dashboard/page.tsx', processed);

console.log("Processed successfully.");
