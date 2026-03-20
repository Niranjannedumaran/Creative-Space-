import fs from 'fs';

const prependReactImports = (paths) => {
  paths.forEach(p => {
    try {
      let content = fs.readFileSync(p, 'utf8');
      if (!content.includes("from 'react'")) {
         content = `import React, { useState, useEffect, useContext, createContext, ReactNode } from 'react';\n` + content;
         fs.writeFileSync(p, content);
      }
    } catch (e) { console.log("Missing " + p) }
  });
};

prependReactImports([
  'src/App.tsx',
  'src/components/IntelligentInput.tsx',
  'src/components/NumericalInput.tsx',
  'src/components/VerificationStack.tsx',
  'src/context/PrivacyContext.tsx',
  'src/context/ProfileContext.tsx',
  'src/pages/Dashboard.tsx',
  'src/pages/ProfileManagement.tsx'
]);

const replaceInFile = (p, from, to) => {
  try {
     let content = fs.readFileSync(p, 'utf8');
     content = content.replace(from, to);
     fs.writeFileSync(p, content);
  } catch (e) { console.log(e) }
}

replaceInFile('src/components/VerificationStack.tsx', /prev => prev.filter\(t =>/g, '(prev: any[]) => prev.filter((t: any) =>');
replaceInFile('src/components/VerificationStack.tsx', /\(tx, idx\) =>/g, '(tx: any, idx: number) =>');
replaceInFile('src/context/ProfileContext.tsx', /setProfiles\(p =>/g, 'setProfiles((p: any[]) =>');
replaceInFile('src/pages/ProfileManagement.tsx', /profiles.map\(profile =>/g, 'profiles.map((profile: any) =>');
replaceInFile('src/App.tsx', /profiles.map\(profile =>/g, 'profiles.map((profile: any) =>');

console.log("TS healing complete");
