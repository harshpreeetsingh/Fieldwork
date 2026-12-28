const assert = require('node:assert/strict')
const fs = require('node:fs')
const fields = {'#budget':{valueAsNumber:300,addEventListener(_,fn){this.update=fn}},'#decision':{},'#ms':{}}
global.document = {querySelector:selector=>fields[selector]}
require('./docs/portfolio.js')
for(const [limit,pattern] of [[89,/Neither/],[90,/Only/],[573,/Only/],[574,/Both/]]) {
 fields['#budget'].valueAsNumber=limit
 fields['#budget'].update()
 assert.match(fields['#decision'].textContent,pattern)
 assert.equal(fields['#ms'].value,limit+' ms')
}
assert.ok(fs.readFileSync('docs/Harshpreet-Singh-Resume.pdf').toString('ascii',0,5)==='%PDF-')
