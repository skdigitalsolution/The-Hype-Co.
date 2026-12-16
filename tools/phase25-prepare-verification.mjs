import fs from 'node:fs';
for(const [from,to]of [['tools/phase23-motion.mjs','tools/phase25-motion.mjs'],['tools/phase23-regressions.mjs','tools/phase25-regressions.mjs'],['tools/phase23-zoom.mjs','tools/phase25-zoom.mjs'],['tools/phase23-checks.mjs','tools/phase25-checks.mjs']]) {
 let s=fs.readFileSync(from,'utf8').replaceAll('phase-23','phase-25').replaceAll('phase23','phase25').replaceAll('weddings-social-celebrations','digital-integrated-communication').replaceAll('weddings-detail','digital-detail').replaceAll('weddings-','digital-').replaceAll('127.0.0.1:4179','127.0.0.1:4181');
 fs.writeFileSync(to,s);
}
