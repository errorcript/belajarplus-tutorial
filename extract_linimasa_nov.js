const fs = require('fs');

async function extract() {
  const linimasaPath = 'H:/My Drive/Trainer/Lembur/Linimasa.json';
  const data = JSON.parse(fs.readFileSync(linimasaPath, 'utf8'));

  const days = ['2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05', '2026-11-06', '2026-11-07'];

  days.forEach(day => {
    console.log('================= ' + day + ' =================');
    const segments = (data.semanticSegments || []).filter(s => {
      const start = s.startTime || '';
      return start.startsWith(day);
    });

    segments.forEach(s => {
      const start = s.startTime;
      const end = s.endTime;
      if (s.visit) {
        const top = s.visit.topCandidate || {};
        console.log('VISIT: ' + start + ' to ' + end + ' | type: ' + top.semanticType + ' | placeId: ' + top.placeId + ' | loc: ' + (top.placeLocation ? top.placeLocation.latLng : ''));
      } else if (s.activity) {
        const act = s.activity.topCandidate || {};
        console.log('MOVE:  ' + start + ' to ' + end + ' | act: ' + act.type + ' | dist: ' + s.activity.distanceMeters + 'm');
      } else if (s.timelinePath) {
        console.log('PATH:  ' + start + ' to ' + end);
      }
    });
  });
}

extract().catch(e => console.error(e));
