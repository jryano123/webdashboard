<script lang="ts">
  import { page } from '$app/stores';
  import { BarChart } from 'layerchart';
  import { scaleBand } from 'd3-scale';
  import * as Chart from '$lib/components/ui/chart/index.js';
  import * as Card from '$lib/components/ui/card/index.js';

  import { cities, type City, type Place } from '$lib/dbc';

  // Get the city name from the URL
  $: cityName = $page.params.city;

  // Find the matching city from your data
  $: city = cities.find(c => c.name.toLowerCase() === cityName?.toLowerCase());

  // Use the places array or an empty one if not found
  $: places = city?.places ?? [];

  // Sort places by visitors (descending)
  $: sortedPlaces = [...places].sort((a, b) => b.visitors - a.visitors);

  // Top 3 places
  $: top3Places = sortedPlaces.slice(0, 3);

  // Chart data
  $: chartData = places.map((place: Place) => ({
    place: place.name,
    visitors: place.visitors,
      thiscity: place.hoverInfo?.thisCity ?? 0,
  otherprovince: place.hoverInfo?.otherProvince ?? 0,
  thisprovince: place.hoverInfo?.thisProvince ?? 0
  }));

  const chartConfig = {
    visitors: {
      label: "Visitors",
      color: "#2563eb"
    },
    thiscity:{
      label: "This City",
      color: "#60a5fa"
    },
    otherprovince:{
      label: "Other Province",
      color: "#1e40af"
    },
    thisprovince: {
      label: "This Province",
      color: "#0ea5e9",
    }
  } satisfies Chart.ChartConfig;
</script>

<div class="text-2xl font-bold p-5">
    <h2>Top Places in {cityName}</h2>
  </div>

<!-- sa Top 3 places ng cards -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
  {#each top3Places as place, index}
    <Card.Root>
      <Card.Header>
        <Card.Title>{index + 1} {place.name}</Card.Title>
      </Card.Header>
      <Card.Content>
        <p class="text-gray-600 text-sm">Visitors</p>
        <p class="text-xl font-bold">{place.visitors.toLocaleString()}</p>
      </Card.Content>
    </Card.Root>
  {/each}
</div>

<!--sa Leaderboard-->
<div class="flex gap-5">
<Card.Root>
  <Card.Header>
    <Card.Title>{cityName}</Card.Title>
  </Card.Header>
  <Card.Content>
    {#if places.length}
      {#each places as place, index}
        <div class="flex items-center px-5 py-3 border-b border-slate-200">
          <div class="w-1/6 text-center">{index + 1}</div>
          <div class="w-1/2 text-sm">{place.name}</div>
          <div class="w-1/3 text-right">{place.visitors.toLocaleString()}</div>
        </div>
      {/each}
    {:else}
      <p class="p-4 text-gray-500">No places found for this city.</p>
    {/if}
  </Card.Content>
</Card.Root>

<!-- Bar chart -->
<div class="mt-6 rounded-lg border bg-white p-4">
  <h2 class="text-xl font-semibold mb-4">Visitors Overview</h2>
  <Chart.Container config={chartConfig} class="min-h-[400px] max-w-[900px] w-full mx-auto">
    <BarChart
      data={chartData}
      xScale={scaleBand().padding(0.25)}
      x="place"
      axis="x"
      series={[
        {
          key: "visitors",
          label: chartConfig.visitors.label,
          color: chartConfig.visitors.color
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
    >
    {#snippet tooltip(data)}
    <Chart.Tooltip />
  {/snippet}
  
      </BarChart>
  </Chart.Container>
  </div>
</div>