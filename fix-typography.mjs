import fs from 'fs';
import path from 'path';

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Custom Typography Replacements
  const replacements = [
    { from: /font-display-lg text-display-lg/g, to: 'text-4xl md:text-5xl font-bold' },
    { from: /font-headline-lg text-headline-lg-mobile md:text-headline-lg/g, to: 'text-3xl md:text-4xl font-bold' },
    { from: /font-headline-md text-headline-md/g, to: 'text-2xl font-bold' },
    { from: /font-body-lg text-body-lg/g, to: 'text-lg' },
    { from: /font-body-md text-body-md/g, to: 'text-base' },
    { from: /font-label-md text-label-md/g, to: 'text-sm font-semibold' },
    { from: /px-margin-mobile md:px-margin-desktop/g, to: 'px-4 md:px-8' }
  ];

  replacements.forEach(r => {
    content = content.replace(r.from, r.to);
  });

  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Fixed typography in', filePath);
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
