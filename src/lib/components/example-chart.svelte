 <script lang="ts">
  import * as Chart from "$lib/components/ui/chart/index.js";
  import { scaleBand } from "d3-scale";
  import { BarChart } from "layerchart";
// import { cities } from "$lib/dbc";
  import type { City } from "$lib/dbc";
  import type { Place } from "$lib/dbc";

  function shuffleArray<T>(originalArray: T[]): T[] {
    const newArray = [...originalArray];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }

  export let cities: City[] = [];

type Place = {
  name: string;
  visitors: number;
};

  type ChartDataItem = {
    city: string;
    visitors: number;
    fvisitors: number;
    places?: Place[];
    totalvisitors?: number;
    thiscity: number;
  otherprovince: number;
  thisprovince: number;
}

$: rawChartData = cities.map(city => ({
    city: city.name,
    visitors: city.visitors, 
    fvisitors: city.fvisitors,
    places: city.places,
    totalvisitors: city.totalvisitors,
    thiscity: city.thiscity,
    otherprovince: city.otherprovince,
    thisprovince: city.thisprovince 
  }));

  $: chartData = shuffleArray(rawChartData);

    const chartConfig = {
    visitors: {
      label: "Visitors",
      color: "#2563eb" ,
    },
    fvisitors: {
      label: "Foreign",
      color: "#60a5fa",
    },
    totalvisitors: {
      label: "Total",
      color: "#f97316",
    },
    thiscity: {
      label: "This City",
      color: "#3b82f6",
    },
      otherprovince: {
        label: "Other Province",
        color: "#1e40af",
      },
    thisprovince: {
      label: "This Province",
      color: "#0ea5e9",
    }

  } satisfies Chart.ChartConfig;

</script>

<div class="rounded-lg border bg-white p-4">
   <h2 class="text-xl font-semibold mb-4">Overview</h2>
<Chart.Container config={chartConfig} class="min-h-[420px]  w-full">
  <BarChart
    data={chartData}
    grid = {false}
    xScale={scaleBand().padding(0.25)}
    x="city"
    axis="x"
    seriesLayout="group"
    series={[
      {
        key:"totalvisitors",
        label: chartConfig.totalvisitors.label,
        color: chartConfig.totalvisitors.color
      },
      {
        key:"thiscity",
        label: chartConfig.thiscity.label,
        color: chartConfig.thiscity.color,
        props: {
          style: "opacity: 0"
        }
      },
      {
        key:"otherprovince",
        label: chartConfig.otherprovince.label,
        color: chartConfig.otherprovince.color,
        props: {
          style: "opacity: 0"
        }
      },
      {
        key:"thisprovince",
        label: chartConfig.thisprovince.label,
        color: chartConfig.thisprovince .color,
        props: {
          style: "opacity: 0"
        }
      }
    ]}
    props={{
      xAxis: {
        format: (d) => d.slice(0, 11),
      },
    }}
  >
  {#snippet tooltip(data)}
    <Chart.Tooltip />
  {/snippet}   

     </BarChart>
  </Chart.Container>
</div> 
 