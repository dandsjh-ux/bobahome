// Friendly words for Oswin's workbench: why something has to wait, and what each tool level does.
export const TOOLS = [
  { id: 'sickle', name: 'Sickle', job: 'Cuts long grass and brambles', gain: ['', 'Cuts three tiles at once.', 'Cuts a square of nine.', 'Clears a small meadow in one swing.'] },
  { id: 'hammer', name: 'Hammer', job: 'Breaks stones', gain: ['', 'Breaks boulders. You may find ore inside.', 'Brings down old broken walls.', 'Stones simply give up.'] },
  { id: 'axe', name: 'Axe', job: 'Splits branches and logs', gain: ['', 'Splits stumps and fallen trees for hardwood.', 'Gets through giant roots.', 'One tap. Tidy logs. Even stacked.'] },
  { id: 'hoe', name: 'Hoe', job: 'Turns the soil for planting', gain: ['', 'Digs three tiles in a line.', 'Digs a square of nine.', 'Digs twenty-five tiles in one go.'] },
  { id: 'can', name: 'Watering can', job: 'Waters your crops', gain: ['', 'Waters three tiles in a line.', 'Waters a square of nine.', 'Waters twenty-five tiles in one pour.'] },
];
export const LEVELS = [
  { name: 'Old', col: '#b08a5e', reach: 'one tile' },
  { name: 'Copper', col: '#d98650', reach: 'three in a line', cost: 250, mats: { ore: 5 } },
  { name: 'Silver', col: '#aebccb', reach: 'three by three', cost: 900, mats: { ore: 10, crystal: 1 } },
  { name: 'Starlight', col: '#8f8fe0', reach: 'five by five', cost: 2500, mats: { crystal: 5 } },
];
