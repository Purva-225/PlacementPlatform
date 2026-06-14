const { execSync } = require('child_process');

const query = (sql) => {
  try {
    const command = `team-db "${sql.replace(/"/g, '\\"')}"`;
    const output = execSync(command, { encoding: 'utf8' });
    return JSON.parse(output);
  } catch (error) {
    console.error('Database Error:', error.message);
    throw error;
  }
};

module.exports = { query };
