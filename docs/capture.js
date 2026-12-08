const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const browserExe = fs.existsSync(edgePath) ? edgePath : chromePath;

const outHome = path.join(__dirname, 'screenshots', '01_home_publica.png');
const outGrade = path.join(__dirname, 'screenshots', '02_engenharias_grade_curricular.png');

console.log('Capturando Home Widescreen (1920x1080)...');
execSync(`"${browserExe}" --headless --disable-gpu --window-size=1920,1080 --screenshot="${outHome}" https://i9web-antonio-grade.om9wri.easypanel.host/`, { stdio: 'inherit' });

console.log('Capturando Engenharias Widescreen (1920x1080)...');
execSync(`"${browserExe}" --headless --disable-gpu --window-size=1920,1080 --screenshot="${outGrade}" https://i9web-antonio-grade.om9wri.easypanel.host/engenharias`, { stdio: 'inherit' });

console.log('Capturas concluídas com sucesso!');
