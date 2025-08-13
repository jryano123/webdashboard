<script lang="ts">
 import { Button } from "$lib/components/ui/button/index.js";
 import { Label } from "$lib/components/ui/label/index.js";
 import { Input } from "$lib/components/ui/input/index.js";

 import * as Card from "$lib/components/ui/card";
  import { cities } from "$lib/dbc";
 import type { City } from "$lib/dbc";

  const sortedCities = [...cities].sort((a, b) => b.visitors - a.visitors);

  const top3Cities: City[] = sortedCities.slice(0, 3);
</script>
 
<div class="grid grid-cols-3 gap-4 w-full">
{#each top3Cities as city, index}
<Card.Root class=" flex-1 min-w-[17rem] ">
 <Card.Header>
    <div class="flex">
  <Card.Title class="font-bold text-lg">Top {index + 1}</Card.Title>
  <Card.Description class="ml-auto text-lg">{city.name}</Card.Description>
 </div>
  <Card.Action>
  </Card.Action>
 </Card.Header>
 <Card.Content>
    <div class="flex text-gray-500 text-sm ">
    <p class="">Visitors: {city.visitors.toLocaleString()}</p>
    <p class=" ml-auto">Foreign Visitors: {city.fvisitors.toLocaleString()}</p> 
    </div>
    <div class="flex text-gray-500 text-sm">
    <p class="text-gray-500 text-sm">This city: {city.thiscity.toLocaleString()}</p>
    <p class="ml-auto">This Province: {city.thisprovince.toLocaleString()}</p>
    </div>
    <p class="text-gray-500 text-sm">Other Province: {city.otherprovince.toLocaleString()}</p>
 </Card.Content>
 <Card.Footer>
 </Card.Footer>
</Card.Root>
{/each}
</div>