const fs = require('fs');

const contentFile = fs.readFileSync('c:/Users/Miguel/Documents/GitHub/Guia html css y js/js/content.js', 'utf8');

// The file defines `const guideContent = [...]`. 
// We will evaluate it safely to get the array.
const scriptCode = contentFile.replace('const guideContent =', 'module.exports =');
fs.writeFileSync('temp_content.js', scriptCode);

try {
    const guideContent = require('./temp_content.js');
    let totalModules = 0;
    let missingGames = [];

    guideContent.forEach(category => {
        category.items.forEach(item => {
            totalModules++;
            if (!item.didacticGame) {
                missingGames.push({categoryId: category.category, itemId: item.id, title: item.title});
            }
        });
    });

    console.log(`Total modules: ${totalModules}`);
    console.log(`Missed didacticGame in ${missingGames.length} modules:`);
    missingGames.forEach(m => console.log(`- [${m.categoryId}] ${m.itemId}: ${m.title}`));
} catch (e) {
    console.error(e);
}
