import type { Command } from '../types';
import { generateId, detectTags } from './commandUtils';

const sampleCommands = [
  'git status',
  'git pull origin main',
  'git push origin feature/new-ui',
  'git commit -m "fix: resolve merge conflicts"',
  'git checkout -b feature/command-palette',
  'git log --oneline -10',
  'git diff HEAD~1',
  'git reset --hard HEAD',
  'git rebase -i HEAD~3',
  'git stash',
  'npm install',
  'npm run dev',
  'npm run build',
  'npm test',
  'npm run lint',
  'npm ci',
  'yarn add react-query',
  'pnpm install --frozen-lockfile',
  'docker-compose up -d',
  'docker ps',
  'docker logs -f container_name',
  'docker build -t myapp:latest .',
  'docker exec -it container_name bash',
  'kubectl get pods',
  'kubectl describe pod pod_name',
  'kubectl logs -f pod_name',
  'cd ~/projects/terminal-palette',
  'cd ..',
  'ls -la',
  'll',
  'code .',
  'vim ~/.bashrc',
  'cat package.json',
  'grep -r "TODO" src/',
  'find . -name "*.tsx"',
  'curl -X POST https://api.example.com/data',
  'ssh user@production-server',
  'scp file.txt user@server:/path/',
  'sudo systemctl restart nginx',
  'sudo apt update && sudo apt upgrade',
  'chmod +x deploy.sh',
  './deploy.sh',
  'tail -f logs/app.log',
  'ps aux | grep node',
  'kill -9 1234',
  'htop',
  'df -h',
  'du -sh *',
  'tar -xzf archive.tar.gz',
  'zip -r archive.zip folder/',
  'python manage.py runserver',
  'python -m venv venv',
  'pip install -r requirements.txt',
  'cargo build --release',
  'cargo test',
  'make',
  'make clean',
];

const directories = [
  '~/projects/terminal-palette',
  '~/projects/api-server',
  '~/projects/mobile-app',
  '~/work/client-dashboard',
  '~/personal/blog',
  '~/work/infrastructure',
  '~/projects/ml-experiments',
];

export const generateMockCommands = (): Command[] => {
  const now = Date.now();
  const mockCommands: Command[] = [];
  
  sampleCommands.forEach((cmd) => {
    // Distribute timestamps over the last 30 days
    const timestamp = now - Math.random() * 30 * 24 * 60 * 60 * 1000;
    
    // More commonly used commands have higher frequency
    const baseFrequency = Math.floor(Math.random() * 15) + 1;
    const frequency = cmd.includes('git') || cmd.includes('npm') 
      ? baseFrequency + 5 
      : baseFrequency;
    
    const directory = directories[Math.floor(Math.random() * directories.length)];
    
    mockCommands.push({
      id: generateId(),
      command: cmd,
      timestamp,
      directory,
      frequency,
      tags: detectTags(cmd),
    });
  });
  
  // Sort by timestamp (newest first)
  return mockCommands.sort((a, b) => b.timestamp - a.timestamp);
};