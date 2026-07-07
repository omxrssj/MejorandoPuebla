import type { ElementType } from "react";
import { TrendIcons } from "../../constants/icons";

import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

interface StatCardProps {

    title: string;
    value: number;
    trend: string;
    trendUp:boolean;
    icon: ElementType;

    color:
        | "primary"
        | "secondary"
        | "success"
        | "warning";

}

function StatCard({
  title,
  value,
  trend,
  trendUp,
  icon,
  color
}: StatCardProps) {
  const Icon = icon;
  const TrendIcon = trendUp
    ? TrendIcons.up
    : TrendIcons.down;
  return (
      <Card
        elevation={0}
        sx={{
          height: "100%",
          borderRadius: 3,
          borderTop: `6px solid`,
          borderColor: `${color}.main`,
          transition: "all .25s ease",
          boxShadow: "0 2px 10px rgba(0,0,0,.08)",
          "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: "0 12px 28px rgba(0,0,0,.15)",
          },
        }}
      >
      <CardContent
        sx={{
          p: 3,
        }}
      >

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >

      <Typography
        sx={{
          color: "text.secondary",
          fontWeight: 500,
          fontSize: 15,
        }}
      >
        {title}
      </Typography>

      <Icon
        sx={{
          fontSize: 38,
          color: `${color}.main`,
          opacity: .9,
        }}
      />

      </Box>

      <Typography
        variant="h3"
        sx={{
          fontWeight: 700,

          mt: 3,

          color: "text.primary",
        }}
      >

      {value}

      </Typography>

      <Box

        sx={{
        display:"flex",
        alignItems:"center",
        gap:1,
        mt:2
        }}

      >

      <TrendIcon
      sx={{
      fontSize:18,
      color:`${color}.main`
      }}

      />

      <Typography
        sx={{
          color: `${color}.main`,

          fontWeight: 700,

          fontSize: 14,
        }}
      >

      {trend}

      </Typography>

      </Box>

      </CardContent>
    </Card>
  );
}

export default StatCard;