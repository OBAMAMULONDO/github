import api from '../api/client';
function download(path, name) {
  api.get(path, { responseType: 'blob' }).then(res => {
    const url = URL.createObjectURL(res.data);
    const a = document.createElement('a'); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
  });
}
export default function Reports() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Reports & Exports</h1>
      <div className="card grid md:grid-cols-3 gap-4">
        <button className="btn" onClick={() => download('/reports/sales/pdf', 'sales-report.pdf')}>Sales PDF Report</button>
        <button className="btn" onClick={() => download('/reports/sales/excel', 'sales-report.xlsx')}>Export to Excel</button>
        <button className="btn" onClick={() => download('/reports/sales/csv', 'sales-report.csv')}>Export to CSV</button>
      </div>
    </div>
  );
}
