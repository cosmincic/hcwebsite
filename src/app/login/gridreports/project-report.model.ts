export interface ProjectReportModel {
  ObjectId: string;
  Id: string;
  Name: string;
  ParentEPSName: string;
  Status: string;
  DataDate: string;

  SummaryUnitsPercentComplete: number | null;
  SummaryPlannedLaborUnits: number | null;
  SummaryActualLaborUnits: number | null;
  SummaryRemainingLaborUnits: number | null;
  SummaryAtCompletionLaborUnits: number | null;
  SummaryLaborUnitsVariance: number | null;
  SummarySchedulePerformanceIndexByLaborUnits: number | null;
  SummaryCostPerformanceIndexByLaborUnits: number | null;

  SummaryBaselineLaborUnits: number | null;
  SummaryBaselineStartDate: string | null;
  SummaryBaselineFinishDate: string | null;

  ForecastStartDate: string | null;
  ForecastFinishDate: string | null;

  SummaryTotalFloat: number | null;

  OriginalBudget: number | null;
  SummaryPlannedCost: number | null;
  SummaryPlannedDuration: number | null;

  PlannedStartDate: string | null;
  StartDate: string | null;
  SummaryPlannedFinishDate: string | null;
  FinishDate: string | null;
}
