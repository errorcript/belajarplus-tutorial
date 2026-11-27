async function checkStatus() {
  const res = await fetch('https://api.github.com/repos/errorcript/belajarplus-tutorial/deployments/7961120895/statuses', {
    headers: { 'User-Agent': 'NodeJS' }
  });
  const data = await res.json();
  console.log('Statuses count:', data.length);
  data.forEach((s, i) => {
    console.log('[Status ' + (i+1) + '] state:', s.state);
    console.log('  description:', s.description);
    console.log('  environment_url:', s.environment_url);
    console.log('  log_url:', s.log_url);
    console.log('  created_at:', s.created_at);
  });
}
checkStatus().catch(console.error);

