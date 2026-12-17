const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const readScript = id => html.split('<script id="' + id + '">')[1].split('</script>')[0];
const context = {module: {exports: {}}};
new vm.Script(readScript('requests')).runInNewContext(context);
new vm.Script(readScript('terrain'));
const runCase = name => structuredClone(context.module.exports(name));
assert.deepEqual(runCase('retry'), {input:['Ada','Ada'],responses:[200,200],writes:1,name:'Ada'});
assert.deepEqual(runCase('conflict'), {input:['Ada','Lin'],responses:[200,409],writes:1,name:'Ada'});
assert.deepEqual(runCase('bad'), {input:[''],responses:[400],writes:0,name:undefined});
const idList=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
assert.equal(idList.length,new Set(idList).size);
for (const [,value] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(value.startsWith('#'))assert.ok(idList.includes(value.slice(1)));
  else if (value.startsWith('https://')) assert.match(value,/^https:\/\/(www\.linkedin\.com\/in\/mykytashcheholevatyi\/|github\.com\/mykytasch)$/);
  else assert.ok(value.startsWith('data:image/png;base64,'));
}
console.log('PASS 3 request cases, assets, IDs, internal references and external URL allowlist');
