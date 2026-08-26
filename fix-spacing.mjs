import fs from 'fs';
import path from 'path';

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  const regexes = [
    { from: /\b([mp][trblxy]?|gap(?:-[xy])?|space-[xy])-xl\b/g, to: '$1-16' },
    { from: /\b([mp][trblxy]?|gap(?:-[xy])?|space-[xy])-lg\b/g, to: '$1-10' },
    { from: /\b([mp][trblxy]?|gap(?:-[xy])?|space-[xy])-md\b/g, to: '$1-6' },
    { from: /\b([mp][trblxy]?|gap(?:-[xy])?|space-[xy])-sm\b/g, to: '$1-3' },
    { from: /\b([mp][trblxy]?|gap(?:-[xy])?|space-[xy])-xs\b/g, to: '$1-1' },
  ];

  let modified = false;
  regexes.forEach(r => {
    if (content.match(r.from)) {
      modified = true;
      content = content.replace(r.from, r.to);
    }
  });

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Fixed', filePath);
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      fixFile(fullPath);
    }
  }
}

walkDir('./src/app/(dashboard)/dashboard/store/subscription');
