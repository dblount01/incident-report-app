const fs = require('fs');

exports.handler = async function(event, context) {
  const lists = JSON.parse(fs.readFileSync(__dirname + '/groupLists.json', 'utf8'));
  return {
    statusCode: 200,
    body: JSON.stringify(lists)
  };
};
