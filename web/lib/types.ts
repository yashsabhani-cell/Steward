export type Snapshot = {
  _id: string;
  hotel_id: string;
  date: string;
  kpis: {
    occupancy: number;
    adr: number;
    revpar: number;
    comp_revpar: number;
    rgi: number;
    revpar_var_vs_budget: number;
    rooms_revenue: number;
    budget_rooms_revenue: number;
  };
  mtd: {
    rooms_revenue_actual: number;
    rooms_revenue_budget: number;
    rooms_revenue_variance: number;
  };
  bridge: {
    annualized_revenue_variance: number;
    flow_through: number;
    noi_impact: number;
    cap_rate: number;
    value_impact: number;
    base_value: number;
    implied_value: number;
  };
  day_value_impact: number;
  driver: string;
  flash: string;
  /** The owner's materiality threshold applied ($). */
  threshold: number;
  escalated: boolean;
  created_at: string;
};

export type Assumptions = {
  hotel: { name: string; keys: number; segment: string; market: string; reporting_month: string };
  base_noi: number;
  cap_rate: number;
  flow_through: number;
  annualize: number;
  escalation_threshold: number;
};

export type SnapshotResult = {
  source: "mongodb" | "files";
  flash_saved: boolean;
  snapshot: Snapshot;
  assumptions: Assumptions;
  /** The assumptions this snapshot was computed with (the defaults unless the owner changed them). */
  applied: { cap_rate: number; flow_through: number; annualize: number; threshold: number };
};

export type Series = {
  source: "mongodb" | "files";
  cap_rate: number;
  months: {
    month: string;
    rgi: number;
    monthly_noi: number;
    ttm_noi: number;
    implied_value: number;
  }[];
  /** Months that have daily data, for the day-by-day chart. */
  daily_months: string[];
  month: string;
  daily: { date: string; implied_value: number; day_value_impact: number }[];
};

export type DateListing = {
  source: "mongodb" | "files";
  dates: string[];
  /** Last day of the reporting month: where the app opens. */
  default: string;
  reporting_month: string;
};
