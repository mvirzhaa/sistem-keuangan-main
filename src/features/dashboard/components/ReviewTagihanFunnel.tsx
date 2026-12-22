import { useMemo } from "react";
import HighchartsReact from "highcharts-react-official";
import { getHighcharts, HIGHCHARTS_EXPORTING_OPTIONS } from "./highchartsInit";

interface FunnelItem {
  label: string;
  value: number;
  formattedText: string;
  color: string;
}

const DEFAULT_FUNNEL_ITEMS: FunnelItem[] = [
  {
    label: "Tagihan",
    value: 29680000000,
    formattedText: "29.68 M",
    color: "#63a4e9",
  },
  {
    label: "Jatuh Tempo",
    value: 190000000,
    formattedText: "190 Juta",
    color: "#cbd5e1",
  },
  {
    label: "Lunas",
    value: 17190000000,
    formattedText: "17.19 M",
    color: "#82e175",
  },
  {
    label: "Batal",
    value: 0,
    formattedText: "0 Rupiah",
    color: "#fed7aa",
  },
];

export default function ReviewTagihanFunnel() {
  const H = getHighcharts();

  const options: Highcharts.Options = useMemo(() => {
    const seriesData = DEFAULT_FUNNEL_ITEMS.map((item) => ({
      name: item.label,
      y: item.value,
      color: item.color,
      calloutText: `${item.label}: ${item.formattedText}`,
      metricDisplay: item.formattedText,
    }));

    return {
      chart: {
        type: "funnel",
        backgroundColor: "#ffffff",
        style: {
          fontFamily: "Poppins, system-ui, sans-serif",
        },
        height: 380,
        marginRight: 165,
      },
      title: {
        text: "Review Tagihan",
        style: {
          fontSize: "18px",
          fontWeight: "600",
          color: "#27272a",
        },
      },
      credits: {
        enabled: false,
      },
      exporting: HIGHCHARTS_EXPORTING_OPTIONS,
      tooltip: {
        useHTML: true,
        backgroundColor: "#ffffff",
        borderRadius: 4,
        borderWidth: 1.5,
        shadow: {
          color: "rgba(0,0,0,0.08)",
          offsetX: 0,
          offsetY: 2,
          opacity: 1,
          width: 6,
        },
        padding: 8,
        formatter: function () {
          const ctx = this as any;
          const point = ctx.point || ctx;
          const pointColor = point.color || "#63a4e9";
          const name = point.name || "Status";
          const metricVal = point.metricDisplay || `${point.y}`;
          return `
            <div style="font-size: 13px; font-family: Poppins, system-ui, sans-serif; line-height: 1.4;">
              <div style="color: #475569; margin-bottom: 2px;">${name}</div>
              <div style="color: #1e293b; font-weight: 500;">
                <span style="color: ${pointColor}; font-size: 14px; margin-right: 4px;">■</span>Tagihan: ${metricVal}
              </div>
            </div>
          `;
        },
      },
      plotOptions: {
        funnel: {
          width: "58%",
          height: "78%",
          neckWidth: "30%",
          neckHeight: "34%",
          center: ["38%", "52%"],
          borderWidth: 1,
          borderColor: "#ffffff",
          dataLabels: {
            enabled: true,
            allowOverlap: true,
            format: "{point.calloutText}",
            distance: 22,
            connectorPadding: 4,
            connectorWidth: 1.5,
            softConnector: false,
            style: {
              fontSize: "12px",
              fontWeight: "500",
              color: "#1e293b",
              textOutline: "none",
            },
          },
          showInLegend: false,
        } as any,
      },
      series: [
        {
          type: "funnel",
          name: "Review Tagihan",
          data: seriesData,
        },
      ],
    };
  }, []);

  return (
    <div className="w-full bg-white">
      <HighchartsReact highcharts={H} options={options} />
    </div>
  );
}
