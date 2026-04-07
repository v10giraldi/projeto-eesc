const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

try {
  console.log('=== Verificando erros de compilação TypeScript ===\n');
  const output = execSync('npx tsc --noEmit 2>&1', {
    encoding: 'utf-8',
    maxBuffer: 1024 * 1024 * 10
  });
  console.log(output);
} catch (error) {
  console.error('=== ERROS ENCONTRADOS ===');
  console.error(error.stdout || error.message);
}
