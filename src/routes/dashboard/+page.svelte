<script lang="ts">
  import ExampleChart from '$lib/components/example-chart.svelte';
   import LeaderBoard from '$lib/components/leaderboard.svelte';
   import Card from '$lib/components/topcards.svelte';
   import ToggleGroup from '$lib/components/buttoncateg.svelte';
   import Combobox from '$lib/components/Combobox/combobox.svelte';
   import DateRangePicker from '$lib/components/DateRangePicker/datepicker.svelte';
   import { cities } from '$lib/dbc';

   let activeView: string = 'rank';

  // Local state variables for the date range
  let startDate: string;
  let endDate: string;

   // Reactive statement to filter the cities whenever the dates change
  // This is only for the chart, so you will pass this to the chart component
  $: filteredCitiesForChart = cities.filter(city => {
    // Make sure your `City` type has a date property
    const cityDate = new Date(city.date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    return cityDate >= start && cityDate <= end;
  });
</script>

<div class="flex items-center mt-3">
<ToggleGroup bind:activeView={activeView}/>
</div>

<div class="flex justify-between items-center p-1">
  <div class="text-3xl font-bold">
    <h2>Dashboard</h2>
  </div>
  <div class="flex gap-2 mb-3">
    <!-- <Combobox /> -->
    <DateRangePicker bind:startDate={startDate} bind:endDate={endDate} />
  </div>
</div>

  {#if activeView === 'rank'}
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      <div class="flex lg:col-span-4 gap-5 ">
        <Card />
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:col-span-4">
        <div class="lg:col-span-2">
          <ExampleChart  cities={filteredCitiesForChart} />
        </div>
        <div class="lg:col-span-1">
          <LeaderBoard />
        </div>
      </div>
    </div>
  {:else}
    <div class="text-center text-gray-500 p-8">
      No dashboard content to display for this category.
    </div>
  {/if}