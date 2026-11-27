async function checkAllDeployments() {
  const res = await fetch('https://api.github.com/repos/errorcript/belajarplus-tutorial/deployments?per_page=10', {
    headers: { 'User-Agent': 'NodeJS' }
  });
  const deployments = await res.json();
  for (const d of deployments) {
    const sRes = await fetch(d.statuses_url, { headers: { 'User-Agent': 'NodeJS' } });
    const statuses = await sRes.json();
    const st = statuses[0] || {};
    console.log('[Deploy ' + d.id + '] sha: ' + d.sha.substring(0,7) + ' | state: ' + st.state + ' | env: ' + d.environment);
    console.log('   url: ' + st.environment_url);
    console.log('   created: ' + d.created_at);
  }
}
checkAllDeployments();

