<script lang="ts">
    import CalendarIcon from "@lucide/svelte/icons/calendar";
  import { Input } from "$lib/components/ui/input/index.js";
  import { Label } from "$lib/components/ui/label/index.js";
  import * as Popover from "$lib/components/ui/popover/index.js";

  const today = new Date();
  const year = today.getFullYear();

  const formatDateForInput = (date: Date): string => {
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
  };
  
  const formatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const startOfYear = new Date(year, 0, 1);
  export let startDate: string = formatDateForInput(startOfYear);

  export let endDate: string = formatDateForInput(today);
</script>

<Popover.Root>
<Popover.Trigger>
  <div class="flex items-center gap-2 rounded-md border border-gray-300 px-3 py-2 h-10 w-57">
     <div class="flex items-center font-semibold text-sm">
        <CalendarIcon class="mr-2 size-4" />
        {formatter.format(new Date(startDate))} - {formatter.format(new Date(endDate))}
      </div>
   </div>
</Popover.Trigger>
  <Popover.Content>
    <div class="flex items-center gap-2 ">
  <div class="grid gap-2">
    <Label for="start-date">Start Date</Label>
    <Input
      id="start-date"
      type="date"
      bind:value={startDate}
      class="w-[120px]"
    />
  </div>
  <div class="grid gap-2">
    <Label for="end-date">End Date</Label>
    <Input
      id="end-date"
      type="date"
      bind:value={endDate}
      class="w-[120px]"
    />
  </div>
</div>
  </Popover.Content>
</Popover.Root>
