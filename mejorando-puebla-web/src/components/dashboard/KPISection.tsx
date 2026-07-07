import Grid from "@mui/material/Grid";

import StatCard from "../common/StatCard";

import { dashboardStats } from "../../data/dashboard";

function KPISection() {

return(

<Grid
container
spacing={3}
>

{
dashboardStats.map((stat)=>(

<Grid

key={stat.id}

size={{
xs:12,
sm:6,
lg:3
}}

>

<StatCard
title={stat.title}
value={stat.value}
trend={stat.trend}
trendUp={stat.trendUp}
color={stat.color}
icon={stat.icon}
/>

</Grid>

))
}

</Grid>

);

}

export default KPISection;