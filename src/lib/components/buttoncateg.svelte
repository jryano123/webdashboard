<script lang="ts">
     import * as ToggleGroup from '$lib/components/ui/toggle-group/index.js';

  export let activeView: string; 
</script>

 <div class="p8">
<ToggleGroup.Root  type="single" 
bind:value={activeView}
class="w-75  grid grid-cols-4 gap-2 border border-grey p-1"
>
  <ToggleGroup.Item value="cus" aria-label="Toggle Daytour">
    Daytour
  </ToggleGroup.Item>
  <ToggleGroup.Item value="overnight" aria-label="Toggle Overnight">
    Overnight
  </ToggleGroup.Item>
  <ToggleGroup.Item value="daytour" aria-label="Toggle CUS ">
    CUS
  </ToggleGroup.Item>
  <ToggleGroup.Item value="rank" aria-label="Toggle Rank">
    Rank
  </ToggleGroup.Item>
</ToggleGroup.Root>
</div> 