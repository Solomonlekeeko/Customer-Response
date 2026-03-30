import { FeedbackEntry, Metrics, Sentiment, DistrictSummary } from '../types';
import * as XLSX from 'xlsx';

export const getSentimentColor = (sentiment: Sentiment) => {
  switch (sentiment) {
    case 'positive':
      return 'brand.green';
    case 'neutral':
      return 'brand.gold';
    case 'negative':
      return 'brand.red';
    default:
      return 'brand.ink3';
  }
};

export const getSentimentBg = (sentiment: Sentiment) => {
  switch (sentiment) {
    case 'positive':
      return 'brand.greenLight';
    case 'neutral':
      return 'brand.goldLight';
    case 'negative':
      return 'brand.redLight';
    default:
      return 'gray.100';
  }
};

export const getSharePointUrl = (id: string) => {
  if (id.startsWith('E-')) {
    const SP_REVIEWS = "https://ekedp.sharepoint.com/sites/CustomerServiceDesk/Lists/Customers%20Response/AllItems.aspx";
    return `${SP_REVIEWS}?FilterField1=Title&FilterValue1=${encodeURIComponent(id)}&FilterType1=Text`;
  }
  const num = id.replace(/[^0-9]/g, '');
  return `https://ekedp.sharepoint.com/sites/CustomerServiceDesk/Lists/Issue%20tracker/DispForm.aspx?ID=${num}`;
};

console.log("getSharePointUrl", getSharePointUrl("E-12345"))

export const calculateMetrics = (data: FeedbackEntry[]): Metrics => {
  const total = data.length;
  if (total === 0) {
    return {
      total: 0,
      avgRating: '0.0',
      satisfactionRate: 0,
      positiveCount: 0,
      neutralCount: 0,
      negativeCount: 0,
    };
  }

  const positiveCount = data.filter((r) => r.s === 'positive').length;
  const neutralCount = data.filter((r) => r.s === 'neutral').length;
  const negativeCount = data.filter((r) => r.s === 'negative').length;
  
  const sumStars = data.reduce((acc, r) => acc + r.stars, 0);
  const avgRating = (sumStars / total).toFixed(1);
  const satisfactionRate = Math.round((positiveCount / total) * 100);

  return {
    total,
    avgRating,
    satisfactionRate,
    positiveCount,
    neutralCount,
    negativeCount,
  };
};

export const getDistrictSummaries = (data: FeedbackEntry[]): DistrictSummary[] => {
  const dMap: Record<string, DistrictSummary> = {};
  
  data.forEach((r) => {
    if (!r.district) return;
    if (!dMap[r.district]) {
      dMap[r.district] = { name: r.district, total: 0, pos: 0, neu: 0, neg: 0 };
    }
    dMap[r.district].total++;
    if (r.s === 'positive') dMap[r.district].pos++;
    else if (r.s === 'negative') dMap[r.district].neg++;
    else dMap[r.district].neu++;
  });

  return Object.values(dMap).sort((a, b) => b.total - a.total);
};

export const exportToExcel = (data: FeedbackEntry[], fileName: string) => {
  const rows = data.map((r) => ({
    'Ticket ID': r.id,
    'Feedback': r.fb,
    'Stars': r.stars,
    'Sentiment': r.s.charAt(0).toUpperCase() + r.s.slice(1),
    'Date': r.date,
    'Time': r.time,
    'District': r.district || '',
    'Customer Comment': r.comment || '',
    // Remarks would need to be fetched from localStorage or state if passed in
  }));

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(rows);
  XLSX.utils.book_append_sheet(wb, ws, 'CSAT Report');
  XLSX.writeFile(wb, `${fileName}.xlsx`);
};

export const parseCsv = (text: string): FeedbackEntry[] => {
  if (text.charCodeAt(0) === 65279) text = text.slice(1);
  const allLines = text.split('\n').filter(line => line.trim().length > 0);
  
  const parseRow = (l: string) => {
    const cols: string[] = [];
    let cur = '';
    let inQ = false;
    for (let i = 0; i < l.length; i++) {
      if (l[i] === '"') inQ = !inQ;
      else if (l[i] === ',' && !inQ) {
        cols.push(cur.trim());
        cur = '';
      } else cur += l[i];
    }
    cols.push(cur.trim());
    return cols.map((c) => c.replace(/^"|"$/g, '').replace(/""/g, '"').trim());
  };

  const hdrs = parseRow(allLines[0]).map((h) => h.toLowerCase());
  const ti = hdrs.findIndex(h => h.includes('ticket'));
  const fi = hdrs.findIndex(h => h.includes('feedback'));
  const si = hdrs.findIndex(h => h.includes('star'));
  const ci = hdrs.findIndex(h => h.includes('comment'));
  const di = hdrs.findIndex(h => h.includes('created'));
  const dxi = hdrs.findIndex(h => h.includes('district'));

  const parsed: FeedbackEntry[] = [];
  for (let i = 1; i < allLines.length; i++) {
    const c = parseRow(allLines[i]);
    const fb = fi >= 0 ? (c[fi] || '').trim() : '';
    if (!fb) continue;

    const tid = ti >= 0 ? (c[ti] || '').trim() : '';
    const stars = si >= 0 ? parseInt(c[si]) || 0 : 0;
    const comment = ci >= 0 ? (c[ci] || '').slice(0, 300) : '';
    const dr = di >= 0 ? (c[di] || '').trim() : '';
    const district = dxi >= 0 ? (c[dxi] || '').trim() : '';

    let cleanTid = tid || 'N/A';
    if (cleanTid.startsWith('E-') && cleanTid.length > 10) {
      const match = cleanTid.match(/E-\d+/);
      if (match) cleanTid = match[0];
    }

    const fl = fb.toLowerCase();
    const s: Sentiment = (fl.includes('extremely') || fl === 'satisfied') 
      ? 'positive' 
      : (fl.includes('very unsatisfied') ? 'negative' : 'neutral');

    let ts = 0;
    let date = dr;
    let time = '';
    
    try {
      const dt = new Date(dr);
      if (!isNaN(dt.getTime())) {
        ts = parseInt(dt.toISOString().slice(0, 10).replace(/-/g, '')) * 10000 + dt.getHours() * 100 + dt.getMinutes();
        date = dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
        time = dt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase();
      }
    } catch (err) {
        console.log(err)// Fall back to original string if date parsing fails
    }

    const formattedDistrict = district.length > 0 
      ? district.charAt(0).toUpperCase() + district.slice(1).toLowerCase() 
      : '';

    parsed.push({
      id: cleanTid,
      fb,
      stars,
      comment,
      date,
      time,
      ts,
      s,
      district: formattedDistrict,
    });
  }
  return parsed;
};
