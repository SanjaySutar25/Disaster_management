/* Disaster type → emoji, color, badge class */
export const DISASTER_META = {
  Flood:      { icon: '🌊', color: '#3b82f6', badge: 'badge-flood',      hex: '#3b82f6' },
  Earthquake: { icon: '🏚️', color: '#eab308', badge: 'badge-earthquake', hex: '#eab308' },
  Cyclone:    { icon: '🌀', color: '#a855f7', badge: 'badge-cyclone',    hex: '#a855f7' },
  Drought:    { icon: '☀️', color: '#f97316', badge: 'badge-drought',    hex: '#f97316' },
  Heatwave:   { icon: '🔥', color: '#ef4444', badge: 'badge-heatwave',   hex: '#ef4444' },
  Landslide:  { icon: '⛰️', color: '#22c55e', badge: 'badge-landslide',  hex: '#22c55e' },
  Snowstorm:  { icon: '❄️', color: '#06b6d4', badge: 'badge-snowstorm',  hex: '#06b6d4' },
  Erosion:    { icon: '🪨', color: '#64748b', badge: 'badge-erosion',    hex: '#64748b' },
};

export const getDisasterMeta = (type) =>
  DISASTER_META[type] || { icon: '⚡', color: '#94a3b8', badge: 'badge-erosion', hex: '#94a3b8' };

/* Safety tips per disaster type */
export const SAFETY_TIPS = {
  Flood: {
    preparedness: [
      'Keep a waterproof emergency kit with food, water & medicines',
      'Store important documents in waterproof bags or digital copies',
      'Know your nearest evacuation route and shelter',
      'Keep sandbags ready to block entry points',
    ],
    precautions: [
      'Never walk or drive through floodwaters',
      'Turn off electricity at the main switch if flooding',
      'Move to higher ground immediately when warned',
      'Avoid contact with floodwater – it may be contaminated',
    ],
    recovery: [
      'Wait for official all-clear before returning home',
      'Document property damage with photos for insurance',
      'Disinfect and dry all surfaces before use',
      'Get water tested before drinking from local sources',
    ],
    helpline: '1070 (Flood Control), NDRF: 011-24363260',
  },
  Earthquake: {
    preparedness: [
      'Identify safe spots in each room (under sturdy tables)',
      'Secure heavy furniture to walls',
      'Keep emergency kit accessible',
      'Practice "Drop, Cover, Hold On" drills',
    ],
    precautions: [
      'Drop to hands and knees during shaking',
      'Cover your head and neck under a sturdy table',
      'Hold on until shaking stops',
      'Stay away from windows, exterior walls and heavy objects',
    ],
    recovery: [
      'Check for gas leaks before entering building',
      'Expect aftershocks – move to open areas',
      'Do not use elevators after an earthquake',
      'Listen to official radio for evacuation updates',
    ],
    helpline: 'NDMA: 1078, NDRF: 011-24363260',
  },
  Cyclone: {
    preparedness: [
      'Store 3+ days of food, water & medicines',
      'Reinforce doors and windows with shutters or boards',
      'Keep battery-powered radio and flashlights ready',
      'Know your nearest cyclone shelter',
    ],
    precautions: [
      'Stay indoors and away from windows during landfall',
      'Do not go out during the "eye" of the cyclone',
      'Keep away from coastlines and rivers',
      'Unplug electrical appliances before cyclone arrives',
    ],
    recovery: [
      'Wait for official all-clear before going outside',
      'Beware of uprooted trees and downed power lines',
      'Drink only bottled or boiled water',
      'Report damaged structures to authorities',
    ],
    helpline: 'Cyclone Warning: 1800-180-1717, IMD: 7733',
  },
  Drought: {
    preparedness: [
      'Harvest rainwater and maintain storage tanks',
      'Grow drought-resistant crops and plants',
      'Install water-efficient fixtures',
      'Stock up on essential food supplies',
    ],
    precautions: [
      'Reduce water usage – fix leaks immediately',
      'Avoid water-intensive activities',
      'Keep livestock hydrated and monitor feed supplies',
      'Follow government water rationing guidelines',
    ],
    recovery: [
      'Apply for government drought relief schemes',
      'Restore soil health with organic matter',
      'Plant trees to prevent future water loss',
      'Join community water conservation programs',
    ],
    helpline: 'Agriculture Helpline: 1551, PM Kisan: 155261',
  },
  Heatwave: {
    preparedness: [
      'Stock oral rehydration salts and water',
      'Install cooling systems or identify cooling centers',
      'Wear light, loose, light-colored clothing',
      'Stay updated with local weather forecasts',
    ],
    precautions: [
      'Stay indoors between 12pm and 4pm',
      'Drink water every 20 minutes even if not thirsty',
      'Never leave children or pets in parked vehicles',
      'Avoid alcohol, caffeine and heavy meals',
    ],
    recovery: [
      'Seek medical attention for heat stroke symptoms',
      'Cool victim with wet cloths if heat stroke occurs',
      'Rest in cool environment for 24–48 hours',
      'Monitor elderly neighbors and relatives',
    ],
    helpline: 'Health Emergency: 108, Disaster: 1078',
  },
  Landslide: {
    preparedness: [
      'Avoid building on steep slopes or flood plains',
      'Plant deep-rooted trees to stabilize slopes',
      'Know warning signs: cracks in ground, tilting trees',
      'Keep emergency contact numbers handy',
    ],
    precautions: [
      'Evacuate immediately if you hear unusual sounds',
      'Stay away from steep hillsides during heavy rain',
      'Close all windows and doors in heavy rain',
      'Stay alert for flash floods following landslides',
    ],
    recovery: [
      'Do not re-enter landslide area until cleared by officials',
      'Check for trapped persons and report to rescue teams',
      'Document damage for insurance and aid claims',
      'Monitor slope stability for secondary slides',
    ],
    helpline: 'SDMA Helpline: 1070, Mountain Rescue: 1977',
  },
  Snowstorm: {
    preparedness: [
      'Stock food, water, medicines and warm clothing',
      'Insulate pipes to prevent freezing',
      'Keep extra blankets, sleeping bags, and firewood',
      'Charge all devices before storm arrives',
    ],
    precautions: [
      'Stay indoors during blizzard conditions',
      'Wear multiple layers if going outside',
      'Watch for hypothermia and frostbite signs',
      'Keep walkways clear of ice to prevent falls',
    ],
    recovery: [
      'Check on elderly neighbors after the storm',
      'Clear snow carefully from rooftops to prevent collapse',
      'Watch for carbon monoxide from heating sources',
      'Report damage and road conditions to authorities',
    ],
    helpline: 'Snow Emergency: 1070, BRO: 1800-180-3474',
  },
  Erosion: {
    preparedness: [
      'Plant vegetation along riverbanks and coastlines',
      'Build retaining walls or embankments in erosion zones',
      'Monitor riverbank stability regularly',
      'Avoid construction near eroding areas',
    ],
    precautions: [
      'Stay away from crumbling riverbanks',
      'Report significant erosion to local authorities',
      'Relocate livestock and equipment from risk zones',
      'Avoid heavy machinery near eroding land',
    ],
    recovery: [
      'Apply for government bank protection schemes',
      'Restore vegetation cover after erosion events',
      'Use bioengineering techniques to stabilize slopes',
      'Coordinate with NRSA for satellite monitoring',
    ],
    helpline: 'River Management: 1800-11-3000',
  },
};

export const getSafetyTips = (disaster) =>
  SAFETY_TIPS[disaster] || SAFETY_TIPS['Flood'];

/* Format numbers */
export const formatNumber = (n) => {
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return n?.toString() || '0';
};
