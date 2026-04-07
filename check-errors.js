const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const projectDir = 'C:\\Users\\viney\\OneDrive\\Documentos\\edu-gamify-frontend';

try {
  process.chdir(projectDir);
  console.log('Diretório do projeto:', process.cwd());

  // Rodar TypeScript compiler para ver erros
  console.log('\n=== Verificando erros TypeScript ===');
  const result = execSync('npx tsc --noEmit', {
    encoding: 'utf-8',
    stdio: 'pipe'
  });
  console.log(result);
} catch (error) {
  console.error('\n=== ERROS ENCONTRADOS ===');
  console.error(error.stdout || error.message);
}
