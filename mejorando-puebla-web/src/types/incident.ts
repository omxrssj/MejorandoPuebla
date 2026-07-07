export type IncidentStatus =
  | "Pendiente"
  | "Asignado"
  | "Atendido";

export type IncidentPriority =
  | "Alta"
  | "Media"
  | "Baja";

export type IncidentCategory =
  | "Bache"
  | "Alumbrado"
  | "Fuga de agua"
  | "Basura"
  | "Señalización"
  | "Otro";

export interface Incident {
  id: number;

  title: string;

  description: string;

  category: IncidentCategory;

  priority: IncidentPriority;

  status: IncidentStatus;

  municipality: string;

  dependency: string;

  reports: number;

  confidence: number;

  latitude: number;

  longitude: number;

  createdAt: string;
}