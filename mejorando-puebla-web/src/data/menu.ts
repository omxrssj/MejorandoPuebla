import DashboardIcon from "@mui/icons-material/Dashboard";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";

import type { SvgIconComponent } from "@mui/icons-material";

export interface MenuItem {

    title:string;

    icon:SvgIconComponent;

}

export const menuItems:MenuItem[]=[

    {
        title:"Dashboard",
        icon:DashboardIcon
    },

    {
        title:"Incidentes",
        icon:ReportProblemIcon
    },

    {
        title:"Estadísticas",
        icon:BarChartIcon
    },

    {
        title:"Configuración",
        icon:SettingsIcon
    }

];