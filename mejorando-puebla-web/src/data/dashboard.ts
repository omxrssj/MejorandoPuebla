import type { ElementType } from "react";
import { DashboardIcons } from "../constants/icons";

export interface DashboardStat {
    id: number;
    title: string;
    value: number;
    trend: string;
    trendUp: boolean;
    color: "primary" | "secondary" | "success" | "warning";
    icon: ElementType;
}

export const dashboardStats: DashboardStat[] = [
  {
    id: 1,
    title: "Incidentes Activos",
    value: 324,
    trend: "+12%",
    trendUp:true,
    color: "primary",
    icon: DashboardIcons.active,
  },

  {
    id: 2,
    title: "Pendientes",
    value: 115,
    trend: "-4%",
    trendUp:true,
    color: "warning",
    icon: DashboardIcons.pending,
  },

  {
    id: 3,
    title: "Atendidos",
    value: 209,
    trend: "+8%",
    trendUp:false,
    color: "success",
    icon: DashboardIcons.attended,
  },

  {
    id: 4,
    title: "Hoy",
    value: 18,
    trend: "+2",
    trendUp:true,
    color: "secondary",
    icon: DashboardIcons.today,
  },
];