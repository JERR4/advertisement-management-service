import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { StatsSummary, ActivityData, DecisionsData, CategoriesData } from '@api/types/stats';
import { ROBOTO_REGULAR_BASE64 } from '@assets/fonts/roboto-regular';

export type StatsExportPayload = {
  summary: StatsSummary | null;
  activity: ActivityData[] | null;
  decisions: DecisionsData | null;
  categories: CategoriesData | null;
  period: string;
  moderatorName: string | null;
};

export const exportStatsToPdf = ({
  summary,
  activity,
  decisions,
  categories,
  period,
  moderatorName,
}: StatsExportPayload) => {
  const doc = new jsPDF({
    unit: 'mm',
    format: 'a4',
  });

  doc.addFileToVFS('Roboto-Regular.ttf', ROBOTO_REGULAR_BASE64);
  doc.addFont('Roboto-Regular.ttf', 'Roboto', 'normal');
  doc.setFont('Roboto', 'normal');

  let y = 10;

  doc.setFontSize(16);
  doc.text(`Статистика модератора ${moderatorName}`, 10, y);
  y += 8;

  doc.setFontSize(10);
  doc.text(`Период: ${period}`, 10, y);
  y += 8;

  doc.text(`Время составления: ${new Date().toLocaleString('ru')}`, 10, y);
  y += 8;

  if (summary) {
    autoTable(doc, {
      startY: y,
      head: [['Метрика', 'Значение']],
      body: [
        ['Всего проверено', String(summary.totalReviewed)],
        ['За сегодня', String(summary.totalReviewedToday)],
        ['За неделю', String(summary.totalReviewedThisWeek)],
        ['За месяц', String(summary.totalReviewedThisMonth)],
        ['% одобренных', summary.approvedPercentage.toFixed(1) + ' %'],
        ['% отклонённых', summary.rejectedPercentage.toFixed(1) + ' %'],
        ['% доработок', summary.requestChangesPercentage.toFixed(1) + ' %'],
        ['Среднее время (мс)', String(summary.averageReviewTime)],
      ],
      theme: 'grid',
      styles: {
        font: 'Roboto',
        fontStyle: 'normal',
        fontSize: 9,
      },
      headStyles: {
        font: 'Roboto',
        fontStyle: 'normal',
      },
      bodyStyles: {
        font: 'Roboto',
        fontStyle: 'normal',
      },
      didParseCell: (data) => {
        data.cell.styles.font = 'Roboto';
        data.cell.styles.fontStyle = 'normal';
      },
    });

    y = (doc as any).lastAutoTable.finalY + 8;
  }

  if (activity && activity.length) {
    autoTable(doc, {
      startY: y,
      head: [['Дата', 'Одобрено', 'Отклонено', 'Доработка']],
      body: activity.map((a) => [
        a.date,
        String(a.approved),
        String(a.rejected),
        String(a.requestChanges),
      ]),
      theme: 'striped',
      styles: {
        font: 'Roboto',
        fontStyle: 'normal',
        fontSize: 8,
      },
      headStyles: {
        font: 'Roboto',
        fontStyle: 'normal',
      },
      bodyStyles: {
        font: 'Roboto',
        fontStyle: 'normal',
      },
      didParseCell: (data) => {
        data.cell.styles.font = 'Roboto';
        data.cell.styles.fontStyle = 'normal';
      },
    });

    y = (doc as any).lastAutoTable.finalY + 8;
  }

  if (decisions) {
    autoTable(doc, {
      startY: y,
      head: [['Тип', 'Количество']],
      body: [
        ['Одобрено', String(decisions.approved.toFixed(1))],
        ['Отклонено', String(decisions.rejected.toFixed(1))],
        ['Доработка', String(decisions.requestChanges.toFixed(1))],
      ],
      theme: 'grid',
      styles: {
        font: 'Roboto',
        fontStyle: 'normal',
        fontSize: 8,
      },
      headStyles: {
        font: 'Roboto',
        fontStyle: 'normal',
      },
      bodyStyles: {
        font: 'Roboto',
        fontStyle: 'normal',
      },
      didParseCell: (data) => {
        data.cell.styles.font = 'Roboto';
        data.cell.styles.fontStyle = 'normal';
      },
    });

    y = (doc as any).lastAutoTable.finalY + 8;
  }

  if (categories && Object.keys(categories).length) {
    autoTable(doc, {
      startY: y,
      head: [['Категория', 'Количество']],
      body: Object.entries(categories).map(([name, value]) => [name, String(value)]),
      theme: 'striped',
      styles: {
        font: 'Roboto',
        fontStyle: 'normal',
        fontSize: 8,
      },
      headStyles: {
        font: 'Roboto',
        fontStyle: 'normal',
      },
      bodyStyles: {
        font: 'Roboto',
        fontStyle: 'normal',
      },
      didParseCell: (data) => {
        data.cell.styles.font = 'Roboto';
        data.cell.styles.fontStyle = 'normal';
      },
    });
  }

  doc.save(`moderation-stats-${period}.pdf`);
};
