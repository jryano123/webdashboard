<script lang="ts">
  import type { Place } from "$lib/dbc";

  export let places: Place[] = [];
  export let cityName: string = "";

  const sortedPlaces = [...places].sort((a, b) => b.visitors - a.visitors);
</script>

<div class="my-5 font-sans rounded-lg shadow-xl overflow-hidden bg-white">
  <div class="flex items-center px-6 py-4 font-medium text-sm text-black bg-slate-100 border-b-2 border-slate-100">
    <!-- <span class="w-1/6 text-center">Rank</span> -->
    <span class="w-1/2">Place in {cityName}</span>
    <span class="w-1/3 text-right">Visitors</span>
  </div>
  
  <div class="max-h-[300px] overflow-y-auto">
    {#each sortedPlaces as place, index}
      <div
        class="flex items-center px-6 py-4 border-b border-slate-200 transition-colors duration-200 ease-in-out
               hover:bg-slate-50"
      >
        <div class="w-1/6 text-center font-extralight text-l text-slate-700">
          {index + 1}
        </div>
        <div class="w-1/2 font-light text-slate-800">
          {place.name}
        </div>
        <div class="w-1/3 text-right text-sm text-slate-500">
          {place.visitors.toLocaleString()}
        </div>
      </div>
    {/each}
  </div>
</div>