import { Box, CircularProgress, Fade, Grid } from '@mui/material';
import { useAppSelector } from '@hooks/redux';
import { selectModeratorName } from '@store/slices/moderatorSlice/moderatorSelector';
import { ErrorComponent } from '@components/ErrorComponent/ErrorComponent';

import { useStatsPeriod } from '@hooks/stats/useStatsPeriod';
import { useStatsData } from '@hooks/stats/useStatsData';
import { useStatsCharts } from '@hooks/stats/useStatsCharts';
import { useStatsExport } from '@hooks/stats/useStatsExport';

import { StatsHeader } from '@components/stats/StatsHeader/StatsHeader';
import { StatsSummaryCards } from '@components/stats/StatsSummaryCards/StatsSummaryCards';
import { StatsActivityChart } from '@components/stats/StatsActivityChart/StatsActivityChart';
import { StatsDecisionsChart } from '@components/stats/StatsDecisionsChart/StatsDecisionsChart';
import { StatsCategoriesChart } from '@components/stats/StatsCategoriesChart/StatsCategoriesChart';

export const StatsPage = () => {
  const { period, handlePeriodChange } = useStatsPeriod();
  const moderatorName = useAppSelector(selectModeratorName);

  const { summary, activity, decisions, categories, loading, error } = useStatsData(period);

  const isEmptyData = !summary && !activity && !decisions && !categories;

  const { totalForPeriod, activityChartData, decisionsChartData, categoriesChartData } =
    useStatsCharts(summary, activity ?? null, decisions ?? null, categories ?? null, period);

  const { handleExportCsv, handleExportPdf } = useStatsExport({
    summary,
    activity: activity ?? null,
    decisions: decisions ?? null,
    categories: categories ?? null,
    period,
    moderatorName,
  });

  if (loading && isEmptyData) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" flexGrow={1}>
        <CircularProgress />
      </Box>
    );
  }

  if (error && isEmptyData) {
    return <ErrorComponent message={error} />;
  }

  return (
    <Fade in timeout={1000}>
      <Box sx={{ width: '100%' }}>
        <StatsHeader
          period={period}
          onPeriodChange={handlePeriodChange}
          onExportCsv={handleExportCsv}
          onExportPdf={handleExportPdf}
        />

        <StatsSummaryCards summary={summary} totalForPeriod={totalForPeriod} />

        <Grid container spacing={3}>
          <Grid component="div" size={{ xxs: 12, md: 6 }}>
            <StatsActivityChart data={activityChartData} />
          </Grid>

          <Grid component="div" size={{ xxs: 12, md: 6 }}>
            <StatsDecisionsChart data={decisionsChartData} />
          </Grid>

          <Grid component="div" size={{ xxs: 12 }}>
            <StatsCategoriesChart data={categoriesChartData} />
          </Grid>
        </Grid>
      </Box>
    </Fade>
  );
};
