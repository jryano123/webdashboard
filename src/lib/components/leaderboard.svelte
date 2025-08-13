<script lang="ts">
  import { cities } from "$lib/dbc";
  import type { City } from "$lib/dbc";
  import * as Card from "$lib/components/ui/card";

  const citiesWithTotalVisitors = cities.map(city => ({
    ...city,
    totalVisitors: city.visitors + city.fvisitors,
  }));

  const sortedCities = citiesWithTotalVisitors.sort((a, b) => b.totalVisitors - a.totalVisitors);
  
  const top7Cities = sortedCities.slice(0, 12);

</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Leaderboard</Card.Title>
  </Card.Header>
  <Card.Content>

    <div class="max-h-[400px] overflow-y-auto">
      {#each top7Cities as city, index}
        <div class="flex items-center px-6 py-4 border-b border-slate-200">
          <div class="w-1/6 text-center font-extralight text-l text-slate-700">
            {index + 1}
          </div>

 <!-- ung place link -->
          <div class="w-1/2 font-light text-slate-800">
            <a href={`/city/${city.name}`} class="hover:underline text-blue-600">
              {city.name}
            </a>
          </div>
          <div class="w-1/3 text-right text-sm text-slate-500">
            {city.totalVisitors.toLocaleString()}
          </div>
        </div>
      {/each}
    </div>
  </Card.Content>
</Card.Root>
