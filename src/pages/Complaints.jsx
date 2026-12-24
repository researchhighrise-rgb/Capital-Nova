import React from 'react';
import PageHero from '../Components/PageHero';
import {
  FileText, CheckCircle, AlertCircle, Download,
  Calendar, BarChart3, PieChart
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const Complaints = () => {
  const { content } = useSiteContent();
  const cm = content.complaints;
  const summaryRows = Array.isArray(cm.summaryRows) ? cm.summaryRows : [];
  const monthlyRows = Array.isArray(cm.monthlyRows) ? cm.monthlyRows : [];
  const yearlyRows = Array.isArray(cm.yearlyRows) ? cm.yearlyRows : [];
  const auditRows = Array.isArray(cm.auditRows) ? cm.auditRows : [];
  const tableHeaderStyle = "px-6 py-4 text-left text-xs font-bold uppercase tracking-wider border-b";
  const tableDataStyle = "px-6 py-4 text-sm font-semibold border-b";

  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title={cm.heroTitle}
        subtitle={cm.heroSubtitle}
        backgroundImage={cm.heroImage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 space-y-16">

        {/* Section: Number of Client Complaints */}
        <section>
          <div className="flex items-center gap-4 mb-7">
            <div className="w-12 h-12 bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 rounded-2xl flex items-center justify-center text-[#0D9488]">
              <PieChart size={22} />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-barlow tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Complaints Summary Status
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Complete transparency in our grievance redressal process and compliance audits.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-[24px] m-card m-top-accent">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">Data for the month ending complaints status</caption>
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Received From</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Pending (End of Month)</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Received</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Resolved*</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Total Pending</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Pending &gt; 3 Months</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Avg Resolution Time</th>
                </tr>
              </thead>
              <tbody>
                {summaryRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#2EB2B6]/[0.04] transition-colors">
                    <th scope="row" className={`${tableDataStyle} font-bold text-left`} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>{row.from}</th>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.pending}</td>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.received}</td>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.resolved}</td>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.total}</td>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.over3}</td>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.avg}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <th scope="row" className="px-6 py-4 text-sm font-extrabold text-left" style={{ color: 'var(--text-primary)' }}>Grand Total</th>
                  <td className="px-6 py-4 text-sm font-extrabold text-[#0D9488]">NIL</td>
                  <td className="px-6 py-4 text-sm font-extrabold text-[#0D9488]">NIL</td>
                  <td className="px-6 py-4 text-sm font-extrabold text-[#0D9488]">NIL</td>
                  <td className="px-6 py-4 text-sm font-extrabold text-[#0D9488]">NIL</td>
                  <td className="px-6 py-4 text-sm font-extrabold text-[#0D9488]">NIL</td>
                  <td className="px-6 py-4 text-sm font-extrabold text-[#0D9488]">NIL</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        {/* Section: Monthly Trend */}
        <section>
          <div className="flex items-center gap-4 mb-7">
            <div className="w-12 h-12 bg-[#6E74E6]/12 border border-[#6E74E6]/25 rounded-2xl flex items-center justify-center text-[#6E74E6]">
              <Calendar size={22} />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-barlow tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Monthly Trend of Disposal
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Detailed breakdown of complaint handling throughout 2025
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-[24px] m-card m-top-accent">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">Monthly trend of complaint disposal for 2025</caption>
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>S.No</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Month</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Carried Forward</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Received</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Resolved*</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Pending#</th>
                </tr>
              </thead>
              <tbody>
                {monthlyRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#2EB2B6]/[0.04] transition-colors">
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>{idx + 1}</td>
                    <th scope="row" className={`${tableDataStyle} font-bold text-left`} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>{row.month}</th>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.cf}</td>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.received}</td>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.resolved}</td>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.pending}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section: Yearly Trend */}
        <section>
          <div className="flex items-center gap-4 mb-7">
            <div className="w-12 h-12 bg-[#00A76F]/12 border border-[#00A76F]/25 rounded-2xl flex items-center justify-center text-[#00A76F]">
              <BarChart3 size={22} />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-barlow tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Yearly Comparison
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Complaints received and resolved annually
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-[24px] m-card m-top-accent">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">Yearly comparison of complaints received and resolved</caption>
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>S.No</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Financial Year</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Carried Forward</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Received</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Resolved*</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Pending#</th>
                </tr>
              </thead>
              <tbody>
                {yearlyRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#2EB2B6]/[0.04] transition-colors">
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>{idx + 1}</td>
                    <th scope="row" className={`${tableDataStyle} font-bold text-left`} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>{row.year}</th>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.cf}</td>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.received}</td>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.resolved}</td>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>{row.pending}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <th scope="row" colSpan={2} className="px-6 py-4 text-sm font-extrabold text-center" style={{ color: 'var(--text-primary)' }}>Grand Total</th>
                  <td className="px-6 py-4 text-sm font-extrabold text-[#0D9488]">NIL</td>
                  <td className="px-6 py-4 text-sm font-extrabold text-[#0D9488]">NIL</td>
                  <td className="px-6 py-4 text-sm font-extrabold text-[#0D9488]">NIL</td>
                  <td className="px-6 py-4 text-sm font-extrabold text-[#0D9488]">NIL</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        {/* Section: Annual Compliance Audit */}
        <section>
          <div className="flex items-center gap-4 mb-7">
            <div className="w-12 h-12 bg-[#FFB900]/15 border border-[#FFB900]/30 rounded-2xl flex items-center justify-center text-[#B76E00]">
              <CheckCircle size={22} />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-barlow tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Annual Compliance Audit
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Status of regulatory audits over the financial years
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-[24px] m-card m-top-accent">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">Annual regulatory compliance audit status</caption>
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>S.No</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Financial Year</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Audit Status</th>
                  <th scope="col" className={tableHeaderStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {auditRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#2EB2B6]/[0.04] transition-colors">
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>{idx + 1}</td>
                    <th scope="row" className={`${tableDataStyle} font-bold text-left`} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>{row.year}</th>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)' }}>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        row.status === "Done" ? "bg-[#00A76F]/12 text-[#00A76F]" : "bg-[#919EAB]/15 text-[#637381]"
                      }`}>
                        <CheckCircle size={12} /> {row.status}
                      </span>
                    </td>
                    <td className={tableDataStyle} style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
                      {row.pdfUrl ? (
                        <a
                          href={row.pdfUrl}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#00A76F] hover:text-[#0D9488] font-bold underline transition-colors cursor-pointer"
                        >
                          <Download size={14} />
                          {row.remarks || "Download"}
                        </a>
                      ) : (
                        row.remarks
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer Info */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-7 rounded-[24px] m-card-ice">
          <div className="flex items-center gap-4" style={{ color: 'var(--text-secondary)' }}>
            <AlertCircle size={20} className="text-[#2EB2B6] shrink-0" />
            <p className="text-xs sm:text-sm font-medium leading-relaxed">
              {cm.footnote}
            </p>
          </div>
          <div
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl border shrink-0"
            style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-subtle)' }}
          >
            <FileText size={16} className="text-[#0D9488]" />
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
              {cm.lastUpdated}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Complaints;
