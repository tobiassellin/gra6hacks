/**
 * GTA 6 Cheats (English) – Complete list of all 61 cheats, verified D-Pad button sequences,
 * exact unlock requirements, live search, platform/category filtering, and dynamic in-feed ads.
 */

const cheatsData = [
  // ==========================================
  // PLAYER (10 Player Cheats)
  // ==========================================
  {
    title: "$250,000 Cash (Instant Money Cheat)",
    category: "Player",
    description: "Instantly adds $250,000 to your account. Requirement: Finish the main story (all 91 missions). Pull out your phone (D-Pad Up), hold L1 and press R1 (PS5) / hold LB and press RB (Xbox), and enter the D-pad sequence.",
    verified: true,
    ps5: "L1 + R1, Up, Right, Down, Left, Up, Left, Down, Right",
    xbox: "LB + RB, Up, Right, Down, Left, Up, Left, Down, Right",
    phone: "Unlock: Finish Main Story (91 missions)"
  },
  {
    title: "Unlimited Focus (Special Ability)",
    category: "Player",
    description: "Your Focus meter never drains. Requirement: Finish the main story. Open your phone (D-Pad Up), hold L1 and press R1 (PS5) / hold LB and press RB (Xbox), and input the directional code.",
    verified: true,
    ps5: "L1 + R1, Down, Up, Up, Down, Up, Down, Up, Down, Up, Right",
    xbox: "LB + RB, Down, Up, Up, Down, Up, Down, Up, Down, Up, Right",
    phone: "Unlock: Finish Main Story (91 missions)"
  },
  {
    title: "Body Armor",
    category: "Player",
    description: "Instantly adds full body armor to your loadout. Note: The code will not be accepted until the challenge is complete. Unlock requirement: Complete 100 workouts.",
    verified: true,
    ps5: "L1 + R1, Down, Up, Left, Up, Up, Up, Up, Up, Down, Down",
    xbox: "LB + RB, Down, Up, Left, Up, Up, Up, Up, Up, Down, Down",
    phone: "Unlock: Complete 100 Workouts"
  },
  {
    title: "Raise Heat Level",
    category: "Player",
    description: "Raises your police Heat Level across Leonida. The code is accepted once the challenge is completed. Unlock requirement: Lose a 3-star wanted level 25 times.",
    verified: true,
    ps5: "L1 + R1, Left, Down, Right, Down, Up, Down, Up",
    xbox: "LB + RB, Left, Down, Right, Down, Up, Down, Up",
    phone: "Unlock: Lose 3-Star Wanted Level 25 Times"
  },
  {
    title: "Raise Wanted Level",
    category: "Player",
    description: "Increases your active police Wanted Level for intense chases in Vice City. The code is accepted once the challenge is completed. Unlock requirement: Lose a 3-star wanted level 50 times.",
    verified: true,
    ps5: "L1 + R1, Left, Down, Right, Down, Up, Right, Up",
    xbox: "LB + RB, Left, Down, Right, Down, Up, Right, Up",
    phone: "Unlock: Lose 3-Star Wanted Level 50 Times"
  },
  {
    title: "No Fall Damage",
    category: "Player",
    description: "Makes your character completely immune to fall damage from any height. Note: The code is accepted once the challenge is completed. Unlock requirement: Survive a freefall from 40 feet (12 meters) 20 times.",
    verified: true,
    ps5: "L1 + R1, Down, Up, Up, Up, Up, Up, Up, Up, Down",
    xbox: "LB + RB, Down, Up, Up, Up, Up, Up, Up, Up, Down",
    phone: "Unlock: Survive 20 Freefalls from 40ft (12m)"
  },
  {
    title: "Parachute",
    category: "Player",
    description: "Adds a parachute directly to your loadout. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete 50 parachute jumps from 300 feet or higher.",
    verified: true,
    ps5: "L1 + R1, Right, Up, Left, Up, Right, Up, Left, Up, Right",
    xbox: "LB + RB, Right, Up, Left, Up, Right, Up, Left, Up, Right",
    phone: "Unlock: Complete 50 Parachute Jumps (300ft+)"
  },
  {
    title: "Drunk Mode",
    category: "Player",
    description: "Instantly makes both you and your partner drunk. Note: The code is accepted once the challenge is completed. Unlock requirement: Spend $2,500 on alcohol in-game.",
    verified: true,
    ps5: "L1 + R1, Up, Left, Right, Up, Up, Left, Right, Up, Left, Right",
    xbox: "LB + RB, Up, Left, Right, Up, Up, Left, Right, Up, Left, Right",
    phone: "Unlock: Spend $2,500 on Alcohol"
  },
  {
    title: "Repair Vehicle",
    category: "Player",
    description: "Fully repairs your current vehicle instantly. Note: The code is accepted once the challenge is completed. Unlock requirement: Finish 1st place in 10 races at Gellhorn Raceway, Thrillbilly Mud Club, and Boone Speedway.",
    verified: true,
    ps5: "L1 + R1, Right, Down, Down, Right, Down, Right, Right, Down",
    xbox: "LB + RB, Right, Down, Down, Right, Down, Right, Right, Down",
    phone: "Unlock: Win 1st Place in 10 Races"
  },
  {
    title: "Unlimited Nitrous & Fuel",
    category: "Player",
    description: "Nitrous boost and fuel never run out on any vehicle. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete 50 Stunt Jumps across Leonida.",
    verified: true,
    ps5: "L1 + R1, Right, Down, Down, Right, Down, Right, Right, Left",
    xbox: "LB + RB, Right, Down, Down, Right, Down, Right, Right, Left",
    phone: "Unlock: Complete 50 Stunt Jumps"
  },

  // ==========================================
  // WEAPONS & COMBAT (11 Combat Cheats)
  // ==========================================
  {
    title: "Max Ammo",
    category: "Weapons",
    description: "Instantly refills all gun ammunition to maximum capacity. Unlock requirement: Win 25 bronze medals or higher at shooting ranges.",
    verified: true,
    ps5: "L1 + R1, Down, Up, Right, Down, Left, Left, Up, Up, Down, Left",
    xbox: "LB + RB, Down, Up, Right, Down, Left, Left, Up, Up, Down, Left",
    phone: "Unlock: 25 Bronze Medals at Shooting Range"
  },
  {
    title: "Infinite Ammo",
    category: "Weapons",
    description: "Your ammunition never runs out when firing. Unlock requirement: Win 25 silver medals or higher at shooting ranges.",
    verified: true,
    ps5: "L1 + R1, Down, Up, Right, Down, Left, Left, Up, Down, Down, Down",
    xbox: "LB + RB, Down, Up, Right, Down, Left, Left, Up, Down, Down, Down",
    phone: "Unlock: 25 Silver Medals at Shooting Range"
  },
  {
    title: "No Reload",
    category: "Weapons",
    description: "Infinite ammo with zero reloading required. Unlock requirement: Win 25 gold medals at shooting ranges.",
    verified: true,
    ps5: "L1 + R1, Down, Up, Right, Down, Left, Left, Up, Down, Down, Up",
    xbox: "LB + RB, Down, Up, Right, Down, Left, Left, Up, Down, Down, Up",
    phone: "Unlock: 25 Gold Medals at Shooting Range"
  },
  {
    title: "Attack Force (Super Knockback)",
    category: "Weapons",
    description: "Bullets and melee attacks launch targets flying backward on impact. Unlock requirement: Finish the main story (91 missions).",
    verified: true,
    ps5: "L1 + R1, Down, Up, Left, Left, Right, Down, Down, Up, Down",
    xbox: "LB + RB, Down, Up, Left, Left, Right, Down, Down, Up, Down",
    phone: "Unlock: Finish Main Story (91 missions)"
  },
  {
    title: "Exploding Balls",
    category: "Weapons",
    description: "All sports balls explode violently on impact. Unlock requirement: Hit 20 enemies with explosive damage.",
    verified: true,
    ps5: "L1 + R1, Down, Up, Left, Left, Right, Down, Down, Up, Right",
    xbox: "LB + RB, Down, Up, Left, Left, Right, Down, Down, Up, Right",
    phone: "Unlock: Hit 20 Enemies with Explosive Damage"
  },
  {
    title: "Vehicle Force (Collisions Launch Targets)",
    category: "Weapons",
    description: "Vehicle collisions send other cars and targets flying through the air. Unlock requirement: Kill 25 enemies with a vehicle.",
    verified: true,
    ps5: "L1 + R1, Down, Up, Left, Left, Right, Down, Left, Up, Down",
    xbox: "LB + RB, Down, Up, Left, Left, Right, Down, Left, Up, Down",
    phone: "Unlock: Kill 25 Enemies with a Vehicle"
  },
  {
    title: "All Explosive Weapons",
    category: "Weapons",
    description: "Adds every explosive weapon to your loadout with full ammo. Note: The code is accepted once the challenge is completed. Unlock requirement: Throw 100 grenades.",
    verified: true,
    ps5: "L1 + R1, Right, Up, Left, Up, Right, Up, Left, Up, Left",
    xbox: "LB + RB, Right, Up, Left, Up, Right, Up, Left, Up, Left",
    phone: "Unlock: Throw 100 Grenades"
  },
  {
    title: "Incendiary Ammo (Flaming Bullets)",
    category: "Weapons",
    description: "Imbues all standard firearm ammunition with fire damage that ignites targets. Note: The code is accepted once the challenge is completed. Unlock requirement: Burn 100 enemies with fire damage.",
    verified: true,
    ps5: "L1 + R1, Down, Up, Right, Down, Left, Down, Up, Right, Down, Down",
    xbox: "LB + RB, Down, Up, Right, Down, Left, Down, Up, Right, Down, Down",
    phone: "Unlock: Burn 100 Enemies with Fire Damage"
  },
  {
    title: "Exploding Bottles",
    category: "Weapons",
    description: "Causes all bottles in the game world to explode when damaged or shot. Note: The code is accepted once the challenge is completed. Unlock requirement: Throw 100 Molotov cocktails.",
    verified: true,
    ps5: "L1 + R1, Down, Up, Left, Left, Right, Down, Down, Up, Left",
    xbox: "LB + RB, Down, Up, Left, Left, Right, Down, Down, Up, Left",
    phone: "Unlock: Throw 100 Molotovs"
  },
  {
    title: "Explosive Shotgun (Mason & Keen Shortstraw)",
    category: "Weapons",
    description: "Adds the Mason & Keen Shortstraw shotgun loaded with explosive shells to your inventory. Note: The code is accepted once the challenge is completed. Unlock requirement: Hit 100 enemies with explosive damage.",
    verified: true,
    ps5: "L1 + R1, Down, Up, Right, Down, Left, Down, Up, Right, Down, Left",
    xbox: "LB + RB, Down, Up, Right, Down, Left, Down, Up, Right, Down, Left",
    phone: "Unlock: Hit 100 Enemies with Explosive Damage"
  },
  {
    title: "Hauners H-AT (Anti-Tank Weapon)",
    category: "Weapons",
    description: "Adds the heavy Hauners H-AT launcher to your weapon loadout. Note: The code is accepted once the challenge is completed. Unlock requirement: Blow up 100 vehicles.",
    verified: true,
    ps5: "L1 + R1, Right, Up, Left, Up, Right, Up, Left, Up, Up",
    xbox: "LB + RB, Right, Up, Left, Up, Right, Up, Left, Up, Up",
    phone: "Unlock: Blow Up 100 Vehicles"
  },

  // ==========================================
  // VEHICLES (21 Spawn Vehicle Cheats)
  // ==========================================
  {
    title: "Spawn Maibatsu Boomazoom",
    category: "Vehicles",
    description: "Spawns a Maibatsu Boomazoom at your current location. Unlock requirement: Complete 5 Shopping Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Left, Up, Left",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Left, Up, Left",
    phone: "Unlock: Complete 5 Shopping Challenges"
  },
  {
    title: "Spawn MTL Pumper (Fire Truck)",
    category: "Vehicles",
    description: "Spawns an MTL Pumper fire truck right in front of you. Unlock requirement: Discover the MTL Pumper in the Progress menu.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Right, Right, Up",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Right, Right, Up",
    phone: "Unlock: Discover MTL Pumper in Progress Menu"
  },
  {
    title: "Spawn HVY Bulldozer",
    category: "Vehicles",
    description: "Spawns a heavy-duty HVY Bulldozer. Unlock requirement: Discover the HVY Bulldozer in the Progress menu.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Right, Right, Down",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Right, Right, Down",
    phone: "Unlock: Discover HVY Bulldozer in Progress Menu"
  },
  {
    title: "Spawn Tank (Hauners Rhino Tank)",
    category: "Vehicles",
    description: "Spawns the heavily armored Hauners Rhino Tank. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete all Survival Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Right, Left, Up",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Right, Left, Up",
    phone: "Unlock: Complete All Survival Challenges"
  },
  {
    title: "Spawn Fighter Jet (Hauners P-996 Lazer)",
    category: "Vehicles",
    description: "Spawns the Hauners P-996 Lazer military fighter jet. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete all challenges in the entire game (100% completionist reward).",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Up, Up, Down",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Up, Up, Down",
    phone: "Unlock: Complete All Challenges in the Game"
  },
  {
    title: "Spawn Sports Car (Bravado Banshee)",
    category: "Vehicles",
    description: "Spawns a Bravado Banshee sports car right in front of you. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete all Combat Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Right, Up, Left",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Right, Up, Left",
    phone: "Unlock: Complete All Combat Challenges"
  },
  {
    title: "Spawn Hypercar (Progen Emerus)",
    category: "Vehicles",
    description: "Spawns a Progen Emerus hypercar. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete all Vehicle Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Right, Up, Right",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Right, Up, Right",
    phone: "Unlock: Complete All Vehicle Challenges"
  },
  {
    title: "Spawn Supercar (Truffade Thrax)",
    category: "Vehicles",
    description: "Spawns a luxury Truffade Thrax supercar in Vice City. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete all Shopping Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Right, Up, Up",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Right, Up, Up",
    phone: "Unlock: Complete All Shopping Challenges"
  },
  {
    title: "Spawn Muscle Car ('65 Vapid Dominator)",
    category: "Vehicles",
    description: "Spawns a classic '65 Vapid Dominator muscle car. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete all Fitness Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Right, Left, Right",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Right, Left, Right",
    phone: "Unlock: Complete All Fitness Challenges"
  },
  {
    title: "Spawn Sport Bike (Nagasaki Carbon RS)",
    category: "Vehicles",
    description: "Spawns a high-speed Nagasaki Carbon RS motorcycle. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete all Exploration Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Left, Up, Up",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Left, Up, Up",
    phone: "Unlock: Complete All Exploration Challenges"
  },
  {
    title: "Spawn Chopper (Western Zombie Bobber)",
    category: "Vehicles",
    description: "Spawns a Western Zombie Bobber custom motorcycle. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete all Criminal Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Left, Up, Down",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Left, Up, Down",
    phone: "Unlock: Complete All Criminal Challenges"
  },
  {
    title: "Spawn Golf Cart (Brimstone Golfer)",
    category: "Vehicles",
    description: "Spawns a Brimstone Golfer at your location. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete all Sports Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Right, Up, Down",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Right, Up, Down",
    phone: "Unlock: Complete All Sports Challenges"
  },
  {
    title: "Spawn Sea Helicopter (Nagasaki Sea Sparrow)",
    category: "Vehicles",
    description: "Spawns a Nagasaki Sea Sparrow amphibious helicopter. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete 5 Exploration Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Up, Up, Right",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Up, Up, Right",
    phone: "Unlock: Complete 5 Exploration Challenges"
  },
  {
    title: "Spawn Airboat 09",
    category: "Vehicles",
    description: "Spawns an Airboat 09 built for tearing across the Grassrivers swamps. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete 5 Survival Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Down, Up, Right",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Down, Up, Right",
    phone: "Unlock: Complete 5 Survival Challenges"
  },
  {
    title: "Spawn Speedboat (Speeder 700 GT)",
    category: "Vehicles",
    description: "Spawns a fast Speeder 700 GT powerboat. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete 5 Combat Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Down, Up, Up",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Down, Up, Up",
    phone: "Unlock: Complete 5 Combat Challenges"
  },
  {
    title: "Spawn Stunt Plane (Lapwing Mallard)",
    category: "Vehicles",
    description: "Spawns an acrobatic Lapwing Mallard stunt plane. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete 5 Vehicle Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Up, Up, Up",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Up, Up, Up",
    phone: "Unlock: Complete 5 Vehicle Challenges"
  },
  {
    title: "Spawn Dirt Bike (Maibatsu Sanchez)",
    category: "Vehicles",
    description: "Spawns an off-road Maibatsu Sanchez dirt bike. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete 5 Criminal Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Left, Right, Up",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Left, Right, Up",
    phone: "Unlock: Complete 5 Criminal Challenges"
  },
  {
    title: "Spawn Tuff BMX",
    category: "Vehicles",
    description: "Spawns a Tuff BMX bike for street tricks in Vice City. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete 5 Fitness Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Left, Up, Right",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Left, Up, Right",
    phone: "Unlock: Complete 5 Fitness Challenges"
  },
  {
    title: "Spawn Taxi (Vapid Stanier G2 Taxi)",
    category: "Vehicles",
    description: "Spawns a Vapid Stanier G2 Taxi cab. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete 5 Sports Challenges.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Right, Right, Left",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Right, Right, Left",
    phone: "Unlock: Complete 5 Sports Challenges"
  },
  {
    title: "Spawn Ambulance (Interstate Ambulance)",
    category: "Vehicles",
    description: "Spawns an Interstate Ambulance emergency vehicle. Note: The code is accepted once the challenge is completed. Unlock requirement: Discover the Interstate Ambulance in the Progress menu.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Right, Right, Right",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Right, Right, Right",
    phone: "Unlock: Discover Interstate Ambulance in Progress"
  },
  {
    title: "Spawn Inflatable Flamingo",
    category: "Vehicles",
    description: "Spawns a pink Inflatable Flamingo. Note: The code is accepted once the challenge is completed. Unlock requirement: Destroy 50 Cocaine Flamingos across Leonida.",
    verified: true,
    ps5: "L1 + R1, Left, Up, Right, Down, Left, Down, Up, Down",
    xbox: "LB + RB, Left, Up, Right, Down, Left, Down, Up, Down",
    phone: "Unlock: Destroy 50 Cocaine Flamingos"
  },

  // ==========================================
  // WORLD & SCREEN FILTERS (3 Environment + 16 Screen Filters)
  // ==========================================
  {
    title: "Cycle Weather in Vice City",
    category: "World",
    description: "Cycles dynamically through sunny skies, tropical storm, fog, rain, and thunder. Unlock requirement: Finish the main story / reveal the entire map.",
    verified: true,
    ps5: "L1 + R1, Down, Right, Up, Down, Right, Up, Right",
    xbox: "LB + RB, Down, Right, Up, Down, Right, Up, Right",
    phone: "Unlock: Finish Story / Reveal Entire Map"
  },
  {
    title: "Move Time Forward",
    category: "World",
    description: "Advances the in-game time of day forward. Note: The code is accepted once the challenge is completed. Unlock requirement: Find 10 Collectible Watches hidden around Leonida.",
    verified: true,
    ps5: "L1 + R1, Down, Right, Up, Down, Right, Up, Up",
    xbox: "LB + RB, Down, Right, Up, Down, Right, Up, Up",
    phone: "Unlock: Find 10 Collectible Watches"
  },
  {
    title: "Pause Time of Day",
    category: "World",
    description: "Locks the current time of day in place. Note: The code is accepted once the challenge is completed. Unlock requirement: Find 20 Collectible Watches across the map.",
    verified: true,
    ps5: "L1 + R1, Down, Right, Up, Down, Right, Up, Left",
    xbox: "LB + RB, Down, Right, Up, Down, Right, Up, Left",
    phone: "Unlock: Find 20 Collectible Watches"
  },
  {
    title: "Cataclysm – Murky Smoke (Screen Filter)",
    category: "World",
    description: "Fills the entire game world of Leonida with dense, apocalyptic murky smoke. Unlock requirement: Discover Martha's Vamos in the Progress menu.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Right, Right",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Right, Right",
    phone: "Unlock: Discover Martha's Vamos in Progress Menu"
  },
  {
    title: "Dollhouse – Vivid Narrow Aspect (Screen Filter)",
    category: "World",
    description: "Applies a vivid dollhouse color filter with a narrow aspect ratio. Unlock requirement: Spend 8 hours with your partner.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Down, Right",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Down, Right",
    phone: "Unlock: Spend 8 Hours with Your Partner"
  },
  {
    title: "Faded Glory – Color CRT TV (Screen Filter)",
    category: "World",
    description: "Applies a nostalgic color CRT television filter across the screen. Unlock requirement: Rob 50 stores with your partner.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Left, Right",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Left, Right",
    phone: "Unlock: Rob 50 Stores with Your Partner"
  },
  {
    title: "Golden Hour – Widescreen Sunset (Screen Filter)",
    category: "World",
    description: "Applies a cinematic golden sunset filter paired with a widescreen aspect ratio. Note: The code is accepted once the challenge is completed. Unlock requirement: Spend 4 hours holding hands with your partner.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Up, Up",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Up, Up",
    phone: "Unlock: Spend 4 Hours Holding Hands with Partner"
  },
  {
    title: "Powdered Sugar (Screen Filter)",
    category: "World",
    description: "Turns the game world stark white with sparkling highlights. Note: The code is accepted once the challenge is completed. Unlock requirement: Scan all space debris using WAiNK.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Up, Right",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Up, Right",
    phone: "Unlock: Scan All Space Debris with WAiNK"
  },
  {
    title: "Neon Jungle (Screen Filter)",
    category: "World",
    description: "Drenches Vice City and Leonida in vibrant neon highlights. Note: The code is accepted once the challenge is completed. Unlock requirement: Discover all 16 Girlypop vehicles.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Up, Left",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Up, Left",
    phone: "Unlock: Discover All 16 Girlypop Vehicles"
  },
  {
    title: "Pinhole Camera (Screen Filter)",
    category: "World",
    description: "Applies a classic pinhole camera vignette filter. Note: The code is accepted once the challenge is completed. Unlock requirement: Clear 25 gang operations with your partner.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Up, Down",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Up, Down",
    phone: "Unlock: Clear 25 Gang Operations with Partner"
  },
  {
    title: "Yesteryear – B&W CRT TV (Screen Filter)",
    category: "World",
    description: "Applies a vintage black-and-white CRT TV filter. Note: The code is accepted once the challenge is completed. Unlock requirement: Discover the Ridgway in the Progress menu.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Right, Up",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Right, Up",
    phone: "Unlock: Discover the Ridgway in Progress Menu"
  },
  {
    title: "Fast Forward – Motion Blur (Screen Filter)",
    category: "World",
    description: "Adds motion blur and accelerates cloud movement across the sky. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete 50 meditations.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Down, Left",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Down, Left",
    phone: "Unlock: Complete 50 Meditations"
  },
  {
    title: "Fisheye Lens (Screen Filter)",
    category: "World",
    description: "Applies an ultra-wide fisheye camera lens filter. Note: The code is accepted once the challenge is completed. Unlock requirement: Catch 100 fish across Leonida.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Left, Up",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Left, Up",
    phone: "Unlock: Catch 100 Fish"
  },
  {
    title: "Pixel Art – Retro Pixelated (Screen Filter)",
    category: "World",
    description: "Applies a retro pixelated graphical filter over the game world. Note: The code is accepted once the challenge is completed. Unlock requirement: Make $250,000 selling collectibles.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Left, Down",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Left, Down",
    phone: "Unlock: Make $250,000 Selling Collectibles"
  },
  {
    title: "Hellscape – Heat Haze (Screen Filter)",
    category: "World",
    description: "Turns the world red and orange with a heavy heat-haze distortion. Note: The code is accepted once the challenge is completed. Unlock requirement: Steal 100 police vehicles.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Left, Left",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Left, Left",
    phone: "Unlock: Steal 100 Police Vehicles"
  },
  {
    title: "Videotape – VHS Filter (Screen Filter)",
    category: "World",
    description: "Applies a retro 1980s VHS videotape filter. Note: The code is accepted once the challenge is completed. Unlock requirement: Complete 50 activities with your partner.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Right, Down",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Right, Down",
    phone: "Unlock: Complete 50 Activities with Partner"
  },
  {
    title: "Dark Mirror – Upside Down (Screen Filter)",
    category: "World",
    description: "Flips the entire game world upside down and turns it black. Note: The code is accepted once the challenge is completed. Unlock requirement: Make $500,000 selling vehicles.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Right, Left",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Right, Left",
    phone: "Unlock: Make $500,000 Selling Vehicles"
  },
  {
    title: "Migraine – Blurred Distortion (Screen Filter)",
    category: "World",
    description: "Applies a blurred, distorted visual filter across the screen. Note: The code is accepted once the challenge is completed. Unlock requirement: Survive 6 minutes with a 6-star Wanted level.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Down, Up",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Down, Up",
    phone: "Unlock: Survive 6 Minutes with 6-Star Wanted Level"
  },
  {
    title: "Bubblegum – Purple & Yellow Sparkle (Screen Filter)",
    category: "World",
    description: "Turns the world purple and yellow with sparkling highlights. Note: The code is accepted once the challenge is completed. Unlock requirement: Find all 24 collectible cards for the Vice City Flamingos.",
    verified: true,
    ps5: "L1 + R1, Down, Down, Up, Right, Right, Up, Left, Left, Down, Down",
    xbox: "LB + RB, Down, Down, Up, Right, Right, Up, Left, Left, Down, Down",
    phone: "Unlock: Find All 24 Vice City Flamingos Cards"
  }
];

const PLATFORM_META = {
  ps5: { label: "PS5 (via Phone)", className: "platform-ps5" },
  xbox: { label: "Xbox (via Phone)", className: "platform-xbox" },
  phone: { label: "Phone / Menu", className: "platform-phone" }
};

const SAFE_CODES_SEARCH_DATA = [
  {
    title: "Safe Code: Brooks Boatworks (Chapter 2)",
    category: "Safe Code",
    description: "Fixed safe code for the Illegal Operation in northeastern Port Gellhorn (Chapter 2). Slip through the eastern fence hole to the upper office of the gray building—inspecting the wall map logs all 3 codes.",
    verified: true,
    ps5: "6, 8, 2, 3",
    xbox: "6, 8, 2, 3",
    phone: "Port Gellhorn · Chapter 2 (Illegal Operation)"
  },
  {
    title: "Safe Code: La Cascara Motel (Chapter 2)",
    category: "Safe Code",
    description: "Fixed safe code for the Illegal Operation at La Cascara Motel in Port Gellhorn (Chapter 2). Usable right away during your first hours in Story Mode.",
    verified: true,
    ps5: "6, 9, 6, 9",
    xbox: "6, 9, 6, 9",
    phone: "Port Gellhorn · Chapter 2 (Illegal Operation)"
  },
  {
    title: "Safe Code: Kingpin Bowling (Chapter 2)",
    category: "Safe Code",
    description: "Fixed safe code for the Illegal Operation inside the back office of Kingpin Bowling in Port Gellhorn (Chapter 2). Regular store robberies use randomized codes every time.",
    verified: true,
    ps5: "0, 3, 0, 0",
    xbox: "0, 3, 0, 0",
    phone: "Port Gellhorn · Chapter 2 (Illegal Operation)"
  },
  {
    title: "Door Code: Moonstone Boutique / Acid Lab (Lab Fees)",
    category: "Story Code",
    description: "Fixed keypad code for the backroom door of Moonstone Boutique (Acid Lab) during the Lab Fees mission (Brian's Rent) in Chapter 1.",
    verified: true,
    ps5: "0, 4, 2, 0",
    xbox: "0, 4, 2, 0",
    phone: "Mission: Lab Fees · Chapter 1 (Keypad)"
  },
  {
    title: "Door Code: Brian's Lockup (Lab Fees)",
    category: "Story Code",
    description: "Fixed door keypad code for Brian's Lockup stash house during the Lab Fees mission in Chapter 1.",
    verified: true,
    ps5: "7, 7, 0, 0",
    xbox: "7, 7, 0, 0",
    phone: "Mission: Lab Fees · Chapter 1 (Keypad)"
  },
  {
    title: "PC Password: Pelican Valley Crab Research Outpost",
    category: "Story Code",
    description: "Computer password at Pelican Valley Crab Research Outpost (scratched on the side room floor after flipping the outdoor power switch).",
    verified: true,
    ps5: "CLEAVES",
    xbox: "CLEAVES",
    phone: "Pelican Valley · Crabshack VF5 SMG Puzzle"
  },
  {
    title: "Safe Code: Pelican Valley Crab Research Outpost",
    category: "Safe Code",
    description: "Fixed safe code (double specimen ID 0036) inside Pelican Valley Crab Research Outpost. Reveals code 0212 for the dock building containing the unique Crabshack VF5 SMG.",
    verified: true,
    ps5: "0, 0, 7, 2",
    xbox: "0, 0, 7, 2",
    phone: "Pelican Valley · Crabshack VF5 SMG Puzzle"
  },
  {
    title: "Keypad Code: Pelican Valley Dock Building (Crabshack VF5 SMG)",
    category: "Story Code",
    description: "Unlocks the dock building at Pelican Valley Crab Research Outpost where you can pick up the unique Crabshack VF5 SMG.",
    verified: true,
    ps5: "0, 2, 1, 2",
    xbox: "0, 2, 1, 2",
    phone: "Pelican Valley · Unique Weapon (Crabshack VF5 SMG)"
  },
  {
    title: "Garage Code: Randy's Wishlist Garage ('74 Vamos)",
    category: "Story Code",
    description: "Fixed garage keypad code to steal the '74 Vamos from Randy's Wishlist.",
    verified: true,
    ps5: "2, 7, 2, 7",
    xbox: "2, 7, 2, 7",
    phone: "Randy's Wishlist · Garage Door (Keypad)"
  },
  {
    title: "Safe Code: Casa de Empeño (Yasmani's Jewelry Jobs)",
    category: "Safe Code",
    description: "Fixed pawn shop safe code at Casa de Empeño during Chapter 3's Yasmani's Jewelry Jobs mission to steal the buffalo skull chain.",
    verified: true,
    ps5: "1, 6, 8, 0",
    xbox: "1, 6, 8, 0",
    phone: "Chapter 3 · Yasmani's Jewelry Jobs"
  },
  {
    title: "Safe Code: Richardson Jewelry & Diamonds (Chapter 3)",
    category: "Safe Code",
    description: "Fixed safe code at Richardson Jewelry & Diamonds during Chapter 3's Yasmani's Jewelry Jobs mission to steal the diamond ring.",
    verified: true,
    ps5: "6, 8, 1, 5",
    xbox: "6, 8, 1, 5",
    phone: "Chapter 3 · Yasmani's Jewelry Jobs"
  },
  {
    title: "Safe Code: Donovan Banks & Co. (Chapter 3)",
    category: "Safe Code",
    description: "Fixed safe code at Donovan Banks & Co. during Chapter 3's Yasmani's Jewelry Jobs mission (amethyst necklace). Be sure to enter the leading zero (0104).",
    verified: true,
    ps5: "0, 1, 0, 4",
    xbox: "0, 1, 0, 4",
    phone: "Chapter 3 · Yasmani's Jewelry Jobs"
  },
  {
    title: "Safe Code: Sunrise RV Park (Kingfishers Gang Operation)",
    category: "Safe Code",
    description: "Fixed safe code inside the warehouse at Sunrise RV Park (Kingfishers Illegal Operation), north of Cottonmouth Lake and northwest of Key Lento.",
    verified: true,
    ps5: "6, 7, 6, 9",
    xbox: "6, 7, 6, 9",
    phone: "Sunrise RV Park · Kingfishers Gang Operation"
  },
  {
    title: "Safe Code: Nova Auto Junkyard (M7 Gang Operation)",
    category: "Safe Code",
    description: "Fixed safe code at Nova Auto Junkyard during the M7 gang Illegal Operation.",
    verified: true,
    ps5: "7, 7, 7, 7",
    xbox: "7, 7, 7, 7",
    phone: "Nova Auto Junkyard · M7 Gang Operation"
  },
  {
    title: "Garage Code: Key Lento Party House (Invetero Spiderweb Coquette)",
    category: "Story Code",
    description: "6-digit keypad code for the Key Lento party house garage door in southeast Leonida Keys. Unlocks the garage holding the unique Invetero Spiderweb Coquette, hidden collectibles, and a Los Santos Pounders card.",
    verified: true,
    ps5: "0, 9, 2, 3, 1, 9",
    xbox: "0, 9, 2, 3, 1, 9",
    phone: "Key Lento · Unique Car (Spiderweb Coquette) & Card"
  },
  {
    title: "Safe Code: Cottonmouth Lake Trailer (Grassrivers)",
    category: "Safe Code",
    description: "5-digit safe code inside the trailer on the southwest shore of Cottonmouth Lake (Grassrivers). Contains the Laki Maivia (Los Santos Pounders) collectible card.",
    verified: true,
    ps5: "4, 4, 0, 1, 7",
    xbox: "4, 4, 0, 1, 7",
    phone: "Cottonmouth Lake · Los Santos Pounders Card"
  },
  {
    title: "Door Code: Mount Kalaga National Park Shed",
    category: "Story Code",
    description: "5-digit keypad code to open the locked maintenance shed door in Mount Kalaga National Park in northern Leonida.",
    verified: true,
    ps5: "6, 9, 1, 8, 5",
    xbox: "6, 9, 1, 8, 5",
    phone: "Mount Kalaga National Park · Locked Shed"
  },
  {
    title: "Safe Code: Farm Fix Meth Lab (McKittrick Farm)",
    category: "Safe Code",
    description: "Fixed safe code for the Illegal Operation at Farm Fix Meth Lab on McKittrick Farm (Final Chapter gang).",
    verified: true,
    ps5: "2, 1, 2, 1",
    xbox: "2, 1, 2, 1",
    phone: "McKittrick Farm · Final Chapter Gang Operation"
  },
  {
    title: "Safe Code: Illegal Sneaker Trade (San4San – Vice City)",
    category: "Safe Code",
    description: "Fixed safe combination inside the San4San gang's Illegal Sneaker Trade operation in Vice City.",
    verified: true,
    ps5: "4, 1, 2, 4",
    xbox: "4, 1, 2, 4",
    phone: "Vice City · San4San Gang Operation"
  },
  {
    title: "Safe Code: Casa Guardia (The Guardia Brothers)",
    category: "Safe Code",
    description: "Fixed safe code inside Casa Guardia during the Illegal Operation against The Guardia Brothers.",
    verified: true,
    ps5: "1, 9, 6, 5",
    xbox: "1, 9, 6, 5",
    phone: "Casa Guardia · The Guardia Brothers"
  },
  {
    title: "Safe Code: Saber Shipping Facility (Guardia Brothers)",
    category: "Safe Code",
    description: "Fixed safe code inside the Saber Shipping Facility (The Guardia Brothers Illegal Operation).",
    verified: true,
    ps5: "1, 1, 2, 2",
    xbox: "1, 1, 2, 2",
    phone: "Saber Shipping Facility · The Guardia Brothers"
  },
  {
    title: "Safe Code: Saber Shipping Yard (Guardia Brothers)",
    category: "Safe Code",
    description: "Fixed safe code at the Saber Shipping Yard (The Guardia Brothers Illegal Operation).",
    verified: true,
    ps5: "8, 0, 4, 6",
    xbox: "8, 0, 4, 6",
    phone: "Saber Shipping Yard · The Guardia Brothers"
  },
  {
    title: "Door Code: South Point Airfield (Underground UFO Control Room)",
    category: "Story Code",
    description: "Fixed keypad code for the roof hatch and underground elevator control room at South Point Airfield (tied to Pilot Pete and the alien/UFO mystery).",
    verified: true,
    ps5: "2, 3, 4, 1",
    xbox: "2, 3, 4, 1",
    phone: "South Point Airfield · Secret UFO Bunker"
  },
  {
    title: "Garage Code: La Perle Garage (Boobie's Laptop / Pfister Growler)",
    category: "Story Code",
    description: "5-digit keypad code for the roller-door garage next to Auntie's Place on Del Rio Blvd in La Perle (Vice City). Chapter 3 laptop password: Muffins → Queen → 15. MISSABLE: Complete before finishing Chapter 3 to claim the garage and Vanessa's custom pink Pfister Growler.",
    verified: true,
    ps5: "9, 2, 6, 6, 5",
    xbox: "9, 2, 6, 6, 5",
    phone: "La Perle · Chapter 3 (Missable!) & Pfister Growler"
  },
  {
    title: "Door Code: Black Eagle Warehouse (Balsero Back Office)",
    category: "Story Code",
    description: "6-digit keypad code for the back office door inside the Black Eagle import/export warehouse in Balsero (Vice City). Unlocks access to the Black Eagle office safe (031462).",
    verified: true,
    ps5: "7, 8, 9, 9, 8, 7",
    xbox: "7, 8, 9, 9, 8, 7",
    phone: "Balsero (Vice City) · Black Eagle Warehouse"
  },
  {
    title: "Safe Code: Black Eagle Warehouse (Unique Kalinga .50 Pistol)",
    category: "Safe Code",
    description: "6-digit combination for the office safe inside Black Eagle Warehouse (after door keypad 789987). Rewards the unique Black Eagle Import Kalinga .50 pistol (check behind the warehouse crates for the hidden M306 TMR rifle too).",
    verified: true,
    ps5: "0, 3, 1, 4, 6, 2",
    xbox: "0, 3, 1, 4, 6, 2",
    phone: "Balsero (Vice City) · Unique Weapon (Kalinga .50)"
  },
  {
    title: "Safe Code: Janjak's Garage (San4San Weed Garage – La Perle)",
    category: "Safe Code",
    description: "Fixed office safe code inside Janjak's Garage (San4San Weed Garage) in La Perle, Vice City (clue note on the office fridge). Contains cash, a pink Declasse Gin Tulip, and the unique San4San KZ-59 rifle.",
    verified: true,
    ps5: "4, 4, 4, 4",
    xbox: "4, 4, 4, 4",
    phone: "La Perle (Vice City) · San4San KZ-59 Rifle & Cash"
  },
  {
    title: "Safe Code: Abandoned Laundry (Northwest Belville)",
    category: "Safe Code",
    description: "5-digit reinforced wall safe code inside the Abandoned Laundry in northwest Belville (just south of the Biker Hideout—enter through the roof hole; code hidden beneath a collectible card).",
    verified: true,
    ps5: "6, 2, 4, 1, 2",
    xbox: "6, 2, 4, 1, 2",
    phone: "Belville (Ambrosia) · Reinforced Wall Safe"
  },
  {
    title: "Safe Code: Biker Hideout (The Thirsty Wolf – Belville)",
    category: "Safe Code",
    description: "Fixed safe code inside the Final Chapter MC clubhouse at The Thirsty Wolf bar in Belville (matching the biker gang's founding year, 1982).",
    verified: true,
    ps5: "1, 9, 8, 2",
    xbox: "1, 9, 8, 2",
    phone: "Belville · Final Chapter Gang Operation"
  },
  {
    title: "Safe Code: Leonida Carrier Warehouse (Balsero, Vice City)",
    category: "Safe Code",
    description: "Fixed safe combination in the back office of Leonida Carrier Warehouse in Balsero, Vice City (drop in via the roof hatch).",
    verified: true,
    ps5: "9, 2, 5, 6",
    xbox: "9, 2, 5, 6",
    phone: "Balsero (Vice City) · Back Office via Roof Hatch"
  },
  {
    title: "Safe Code: Marbelle Hotel (Haunted Silent Hill Easter Egg)",
    category: "Safe Code",
    description: "6-digit code for the ground-floor safe inside the haunted Marbelle Hotel in southern Crosstown, Vice City (revealed via the top-floor wall writing tied to the Silent Hill Easter egg).",
    verified: true,
    ps5: "9, 5, 5, 2, 1, 4",
    xbox: "9, 5, 5, 2, 1, 4",
    phone: "South Crosstown (Vice City) · Secret Easter Egg"
  },
  {
    title: "Safe Code: Watson Bay Safehouse (La Polilla Negra)",
    category: "Safe Code",
    description: "Fixed safe code (from the kitchen PC email) at La Polilla Negra's secluded compound northeast of Watson Bay. Rewards cash under the microwave, the suppressed black-and-gold La Polilla Negra VF-G1 rifle upstairs, and an untracked Canis Black Moth Kamacho in the garage.",
    verified: true,
    ps5: "1, 8, 1, 9",
    xbox: "1, 8, 1, 9",
    phone: "Watson Bay (Grassrivers) · VF-G1 & Kamacho"
  },
  {
    title: "Safe Code: Palmer Fishing Warehouse (La Polilla Negra)",
    category: "Safe Code",
    description: "Fixed safe code at the Bobcat Key warehouse in Watson Bay (also reported as 1886 on select patch builds). Contains $3,400–$5,400+ cash, a rare golden La Polilla Negra KZ-59 assault rifle, and a luxury watch.",
    verified: true,
    ps5: "1, 8, 8, 7",
    xbox: "1, 8, 8, 7",
    phone: "Bobcat Key / Watson Bay · Gold KZ-59 & Cash"
  },
  {
    title: "Safe Code: Delights Cabaret Office (Mission: Afternoon Delight)",
    category: "Safe Code",
    description: "Fixed office safe code inside Delights Cabaret in Port Gellhorn during the mission Afternoon Delight.",
    verified: true,
    ps5: "2, 0, 0, 8",
    xbox: "2, 0, 0, 8",
    phone: "Port Gellhorn · Mission: Afternoon Delight"
  },
  {
    title: "Door Code: Cigar Import (Front Door – Illegal Operation)",
    category: "Story Code",
    description: "Fixed 4-digit keypad combination for the front entrance door of the Cigar Import Illegal Operation.",
    verified: true,
    ps5: "1, 4, 2, 6",
    xbox: "1, 4, 2, 6",
    phone: "Cigar Import · Illegal Operation (Keypad)"
  },
  {
    title: "Safe Code: Abandoned House (Ambrosia)",
    category: "Safe Code",
    description: "5-digit safe combination inside the abandoned house in Ambrosia. Climb onto the roof and drop through the hole inside—the clue code is displayed on top of the outhouse.",
    verified: true,
    ps5: "2, 3, 5, 5, 4",
    xbox: "2, 3, 5, 5, 4",
    phone: "Ambrosia · Abandoned House (Roof Entry)"
  },
  {
    title: "Safe Code: Slator Towing Inc. / Guarded House (Gloriana Key)",
    category: "Safe Code",
    description: "Fixed safe code located upstairs in the office of the guarded house at Slator Towing Inc. (Illegal Operation / Chop Shop) on Gloriana Key.",
    verified: true,
    ps5: "4, 5, 6, 7",
    xbox: "4, 5, 6, 7",
    phone: "Gloriana Key · Slator Towing Inc. (Illegal Operation)"
  },
  {
    title: "Garage Code: Waxman Island Garage (Mission: First Impressions)",
    category: "Story Code",
    description: "Fixed wall keypad code for the garage shutter on Waxman Island during the Chapter 3 main mission First Impressions (Raul Bautista) to pick up the getaway Schafter.",
    verified: true,
    ps5: "2, 4, 0, 4",
    xbox: "2, 4, 0, 4",
    phone: "Chapter 3 · Waxman Island (First Impressions)"
  },
  {
    title: "Door Code: North Balsero Lockup Lab (Take Out Kitty Litter)",
    category: "Story Code",
    description: "Fixed keypad code for the shutter door guarding the drug lab in North Balsero during Tyrone's Take Out Kitty Litter side mission (clue displayed on a nearby billboard).",
    verified: true,
    ps5: "1, 9, 9, 9",
    xbox: "1, 9, 9, 9",
    phone: "North Balsero · Take Out Kitty Litter (Keypad)"
  },
  {
    title: "Safe Code: Pilot Pete's Hangar (The Last Mile: Passing the Torch)",
    category: "Safe Code",
    description: "Fixed safe combination in the back room behind the red door of Pilot Pete's hangar at Sundown Private Airfield during the Chapter 4 mission The Last Mile: Passing the Torch.",
    verified: true,
    ps5: "3, 7, 1, 8",
    xbox: "3, 7, 1, 8",
    phone: "Chapter 4 · Sundown Private Airfield (Pilot Pete)"
  },
  {
    title: "Garage Code: Father Scrumpy's Red Apple Orchard (Applesauce Bobcat)",
    category: "Story Code",
    description: "6-digit keypad code for the locked garage at Father Scrumpy's Red Apple Orchard in Manifest Canyon (Kelly County). Clue comes from the Manly Gaze magazine in the main barn loft (Issue 36, Month 07, Year 82). Rewards the secret Declasse \"Applesauce\" Bobcat truck.",
    verified: true,
    ps5: "3, 6, 0, 7, 8, 2",
    xbox: "3, 6, 0, 7, 8, 2",
    phone: "Manifest Canyon (Kelly County) · Secret Applesauce Bobcat"
  },
  {
    title: "Safe Code: Chatfield Storage & Logistics (Waxman Island)",
    category: "Safe Code",
    description: "Fixed safe combination inside the upstairs site office (up the outdoor stairs) at Chatfield Storage & Logistics on Waxman Island in Vice-Dale County. Clue email can be read on a laptop inside an open shipping container in the yard.",
    verified: true,
    ps5: "5, 8, 0, 0",
    xbox: "5, 8, 0, 0",
    phone: "Waxman Island (Vice-Dale County) · Upstairs Office Safe"
  },
  {
    title: "Safe Code: Carter Mining Boathouse (Lummox County)",
    category: "Safe Code",
    description: "Fixed combination for the locked safe inside Carter Mining Boathouse (Illegal Gang Operation in Bonanza, far northern Lummox County). Grants cash, valuables, and progress toward 100% completion.",
    verified: true,
    ps5: "8, 4, 4, 0",
    xbox: "8, 4, 4, 0",
    phone: "Bonanza (Lummox County) · Illegal Gang Operation"
  },
  {
    title: "Safe Code: Belpoint Shipwreck (Capsized Yacht – Leonida Keys)",
    category: "Safe Code",
    description: "6-digit wall safe combination aboard the capsized/stranded yacht at Belpoint Shipwreck in the Leonida Keys. Rewards cash and the rare B&G Ark Royal Ashore luxury watch.",
    verified: true,
    ps5: "7, 3, 1, 9, 9, 7",
    xbox: "7, 3, 1, 9, 9, 7",
    phone: "Leonida Keys · Belpoint Shipwreck (B&G Ark Royal Ashore)"
  },
  {
    title: "Safe Code: Stormy's (Backroom Safe – Vice City)",
    category: "Safe Code",
    description: "Fixed combination for the backroom safe inside Stormy's in Vice City. Unlocks the safe immediately without hunting down clues for quick cash and loot.",
    verified: true,
    ps5: "7, 8, 6, 9",
    xbox: "7, 8, 6, 9",
    phone: "Vice City · Stormy's (Backroom Safe)"
  },
  {
    title: "Safe Code: Slum House (Vice City)",
    category: "Safe Code",
    description: "Fixed combination for the safe hidden inside the Slum House in Vice City. Rewards hidden cash and stash valuables.",
    verified: true,
    ps5: "9, 7, 9, 0",
    xbox: "9, 7, 9, 0",
    phone: "Vice City · Slum House (Safe)"
  },
  {
    title: "Garage Code: Frogswater Garage – Classique Emancipator Stallion",
    category: "Story Code",
    description: "6-digit keypad code for the wooden farmhouse garage in Frogswater (west of Ambrosia). Clue is printed on a business card beside a dead prisoner at the end of a hidden escape tunnel inside a shed north of Leonida State Prison. Rewards the bullet-resistant Classique Emancipator Stallion muscle car.",
    verified: true,
    ps5: "1, 2, 0, 1, 1, 3",
    xbox: "1, 2, 0, 1, 1, 3",
    phone: "Frogswater (West of Ambrosia) · Armored Emancipator Stallion"
  },
  {
    title: "Door Code: Evergreen Cabin – Lake Tallaloko (Four Horsemen)",
    category: "Story Code",
    description: "Fixed keypad code for the upstairs secret ritual room at Evergreen Cabin on the west shore of Lake Tallaloko. Prerequisites: Complete Chapter 2, then read and photograph both Marcus Fielding's email (Popper's Convenience Store, Watson Bay) and Zanda Burg's email (underwater BURG facility). Rewards the unique Tallaloko Knife and ~$67,200 in valuables.",
    verified: true,
    ps5: "7, 3, 0, 4",
    xbox: "7, 3, 0, 4",
    phone: "Lake Tallaloko · Tallaloko Knife & ~$67,200 Loot"
  },
  {
    title: "Door Code: Presidential Bunker Door – Sharktooth Island",
    category: "Story Code",
    description: "6-digit keypad code (President Russo's birth date) to unlock the secret underground bunker door on Sharktooth Island during the President Russo's Bunkers Strangers & Freaks quest (started via José Bermúndez's apartment).",
    verified: true,
    ps5: "0, 1, 0, 3, 1, 7",
    xbox: "0, 1, 0, 3, 1, 7",
    phone: "Sharktooth Island · President Russo's Bunkers"
  },
  {
    title: "Safe Code: Presidential Bunker Safe – Russo's 1922 Pistol",
    category: "Safe Code",
    description: "Fixed 4-digit code for the safe inside the underground bunker on Sharktooth Island (after entering door code 010317). Rewards the unique Russo's 1922 Pistol.",
    verified: true,
    ps5: "2, 9, 7, 5",
    xbox: "2, 9, 7, 5",
    phone: "Sharktooth Island · Unique Weapon (Russo's 1922 Pistol)"
  },
  {
    title: "Bunker Hatch: Big Pine IAA Black Site (President Russo's Bunkers)",
    category: "Story Code",
    description: "6-digit keypad code for the hidden ground hatch in the woods west/southwest of Big Pine (North Mariana County / northwest Grassrivers). The keypad is bolted to a pine tree right beside the hatch. Derived from 'OBSESS' on the back of the Sharktooth Island safe photo (2975). Rewards the free respawning Hauners Ridgway tank and the Cold War 556 assault rifle.",
    verified: true,
    ps5: "0, 8, 5, 3, 5, 5",
    xbox: "0, 8, 5, 3, 5, 5",
    phone: "Big Pine (Grassrivers) · Hauners Ridgway & Cold War 556"
  },
  {
    title: "Safe Code: Big Day Motel, Room 115 (North of Ambrosia)",
    category: "Safe Code",
    description: "Fixed 4-digit safe code inside unlocked Room 115 at the Big Day Motel just north of Ambrosia off US-35. An NPC in the bathtub mumbles the combination (turn on subtitles). Rewards cash and a collectible card inside the safe, plus the unique full-auto Stoner K17 MCD pistol on the nightstand.",
    verified: true,
    ps5: "4, 2, 4, 2",
    xbox: "4, 2, 4, 2",
    phone: "Big Day Motel (Ambrosia) · Stoner K17 MCD & Card"
  },
  {
    title: "Garage Code: Southside Storage – '95 Grotti 1010 Cheetah (MISSABLE!)",
    category: "Story Code",
    description: "4-digit shutter keypad code for the free Southside Storage personal garage at the southern tip of Salton (Vice City). Prerequisite (MISSABLE!): Right after Chapter 3's Dealer's Choice, open the @1010 Snapmatic collab post comments to start the tracker, photograph all 5 murals across Vice City, then enter 1010. Rewards a free garage + custom '95 Grotti 1010 Cheetah.",
    verified: true,
    ps5: "1, 0, 1, 0",
    xbox: "1, 0, 1, 0",
    phone: "Salton, Vice City · 5 Murals → '95 Grotti 1010 Cheetah"
  },
  {
    title: "Door Code: Project Rumba – Time-Loop & Brainwasher 1922 Pistol",
    category: "Story Code",
    description: "6-digit keypad code to the right of the reception desk in the past timeline during the secret Project Rumba follow-up at Big Pine IAA Black Site (after President Russo's Bunkers). Derived from surviving beds 09, 06, and 07. Follow-up PC login: President → Russo → 0612. Rewards permanent Max Focus boost, Brainwasher 1922 pistol, and Brainwash tattoo.",
    verified: true,
    ps5: "0, 9, 0, 6, 0, 7",
    xbox: "0, 9, 0, 6, 0, 7",
    phone: "Big Pine IAA Black Site · Project Rumba (Brainwasher 1922)"
  },
  {
    title: "Door Code: No Flusher HQ – Ocean Beach (Andrew Node's Truffade Thrax)",
    category: "Story Code",
    description: "7-digit keypad code for the secret No Flusher warehouse in western Ocean Beach (printed on the back of the note beside the keypad). Prerequisite: Scan 10 of 15 blue toilet/utility tags across Vice Beach & Ocean Beach with the WAiNK It app (Chapter 3). Reveals Andrew Node's Starfish Island mansion where you can steal his custom Truffade Thrax ($70,000 to register).",
    verified: true,
    ps5: "8, 5, 5, 4, 0, 1, 3",
    xbox: "8, 5, 5, 4, 0, 1, 3",
    phone: "Ocean Beach · 10 WAiNK Tags → Truffade Thrax"
  }
];

const state = {
  search: "",
  platform: "all",
  category: "All"
};

const ENABLE_INFEED_ADS = false;

document.addEventListener("DOMContentLoaded", () => {
  try {
    sessionStorage.setItem("gta6_lang_pref", "en");
  } catch (_e) {
    // Ignore storage errors
  }

  const gridEl = document.getElementById("cheats-grid");
  const emptyStateEl = document.getElementById("empty-state");
  const resultsCountEl = document.getElementById("results-count");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const platformFilters = document.getElementById("platform-filters");
  const categoryFilters = document.getElementById("category-filters");
  const stickyBottomAd = document.getElementById("sticky-bottom-ad");
  const closeStickyBtn = document.getElementById("close-sticky-ad");
  const siteFooter = document.getElementById("site-footer");
  const favFilterBtn = document.getElementById("fav-filter-btn");

  cheatsData.forEach((item, idx) => {
    item._favId = "c" + (idx + 1);
  });
  SAFE_CODES_SEARCH_DATA.forEach((item, idx) => {
    item._favId = "sc" + (idx + 1);
  });

  const FAVORITES_KEY = "gta6_favorites_v1";
  const favoritesSet = new Set();
  try {
    const rawFavs = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    if (Array.isArray(rawFavs)) {
      rawFavs.forEach((id) => {
        if (typeof id === "string") favoritesSet.add(id);
      });
    }
  } catch (_e) {
    // Ignore storage errors in private mode
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(favoritesSet)));
    } catch (_e) {
      // Ignore storage errors
    }
  }

  function updateFavFilterLabel() {
    if (favFilterBtn) {
      favFilterBtn.textContent = `★ Favorites (${favoritesSet.size})`;
    }
  }

  updateFavFilterLabel();

  function buildCodeSequence(codeValue, isPhoneMeta = false) {
    const seqContainer = document.createElement("div");
    seqContainer.className = "code-sequence";

    const lower = String(codeValue || "").toLowerCase();
    const isSingleBadge =
      !codeValue ||
      isPhoneMeta ||
      lower.includes("pause menu:") ||
      lower.includes("progress → cheats") ||
      lower.includes("unlock:") ||
      lower.includes("port gellhorn");

    if (isSingleBadge) {
      const kbd = document.createElement("kbd");
      const isPendingText = lower.includes("pause menu:");
      kbd.className = isPendingText ? "kbd-token kbd-pending" : "kbd-token";
      kbd.textContent = codeValue || "Finish Main Story";
      seqContainer.appendChild(kbd);
      return seqContainer;
    }

    const tokens = Array.isArray(codeValue)
      ? codeValue
      : String(codeValue)
          .split(/\s*(?:,|→|>)\s*/)
          .filter(Boolean);

    tokens.forEach((token) => {
      const kbd = document.createElement("kbd");
      kbd.className = "kbd-token";
      kbd.textContent = token;
      seqContainer.appendChild(kbd);
    });

    return seqContainer;
  }

  function createCheatCard(cheat, activePlatform) {
    const isFav = Boolean(cheat._favId && favoritesSet.has(cheat._favId));
    const card = document.createElement("article");
    card.className = isFav ? "cheat-card is-favorite" : "cheat-card";

    const header = document.createElement("div");
    header.className = "cheat-card-header";

    const title = document.createElement("h2");
    title.className = "cheat-title";
    title.textContent = cheat.title;

    const badges = document.createElement("div");
    badges.className = "cheat-badges";

    const catBadge = document.createElement("span");
    catBadge.className = "badge badge-category";
    catBadge.textContent = cheat.category;

    const statusBadge = document.createElement("span");
    statusBadge.className = cheat.verified ? "badge badge-verified" : "badge badge-pending";
    statusBadge.textContent = cheat.verified ? "Verified D-Pad Code" : "Menu Unlock";

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = isFav ? "fav-btn active" : "fav-btn";
    favBtn.setAttribute("aria-pressed", String(isFav));
    favBtn.setAttribute("aria-label", isFav ? "Remove from favorites" : "Save to favorites");
    favBtn.title = isFav ? "Remove from favorites" : "Save to favorites";
    favBtn.textContent = isFav ? "★" : "☆";

    favBtn.addEventListener("click", () => {
      if (!cheat._favId) return;
      const nowFav = !favoritesSet.has(cheat._favId);
      if (nowFav) {
        favoritesSet.add(cheat._favId);
      } else {
        favoritesSet.delete(cheat._favId);
      }
      saveFavorites();
      updateFavFilterLabel();

      if (state.category === "Favorites") {
        renderCheats();
        return;
      }

      favBtn.classList.toggle("active", nowFav);
      favBtn.setAttribute("aria-pressed", String(nowFav));
      favBtn.setAttribute("aria-label", nowFav ? "Remove from favorites" : "Save to favorites");
      favBtn.title = nowFav ? "Remove from favorites" : "Save to favorites";
      favBtn.textContent = nowFav ? "★" : "☆";
      card.classList.toggle("is-favorite", nowFav);
    });

    badges.append(catBadge, statusBadge, favBtn);
    header.append(title, badges);

    const desc = document.createElement("p");
    desc.className = "cheat-description";
    desc.textContent = cheat.description;

    const codesWrap = document.createElement("div");
    codesWrap.className = "cheat-codes";

    const isSafeOrStory = cheat.category === "Safe Code" || cheat.category === "Story Code";
    const platformsToShow =
      activePlatform === "all"
        ? isSafeOrStory
          ? ["ps5", "phone"]
          : ["ps5", "xbox", "phone"]
        : [activePlatform];

    platformsToShow.forEach((key) => {
      const meta = PLATFORM_META[key];
      const row = document.createElement("div");
      row.className = "code-row";

      const tag = document.createElement("span");
      tag.className = `platform-tag ${meta.className}`;
      if (isSafeOrStory && activePlatform === "all") {
        tag.textContent = key === "ps5" ? "Code (PS5 & Xbox)" : "Location / Mission";
      } else {
        tag.textContent = meta.label;
      }

      let value = cheat[key];
      if (key === "phone" && !isSafeOrStory) {
        value = cheat.verified
          ? `Phone (↑) + L1/LB & R1/RB · ${cheat.phone}`
          : `Progress → Cheats · ${cheat.phone}`;
      }

      const sequence = buildCodeSequence(value, key === "phone");
      row.append(tag, sequence);
      codesWrap.appendChild(row);
    });

    card.append(header, desc, codesWrap);
    return card;
  }

  function renderCheats() {
    const query = state.search.trim().toLowerCase();
    const isSafesCategory = state.category === "Safes";
    const isFavoritesCategory = state.category === "Favorites";

    const filteredCheats = isSafesCategory
      ? []
      : cheatsData
          .filter((item) => {
            const matchesCategory =
              state.category === "All" ||
              (isFavoritesCategory ? favoritesSet.has(item._favId) : item.category === state.category);
            const matchesPlatform = state.platform === "all" || Boolean(item[state.platform]);
            const matchesSearch =
              !query ||
              item.title.toLowerCase().includes(query) ||
              item.description.toLowerCase().includes(query) ||
              (item.phone && item.phone.toLowerCase().includes(query));

            return matchesCategory && matchesPlatform && matchesSearch;
          })
          .sort((a, b) => Number(b.verified) - Number(a.verified));

    const matchingSafeCodes = isSafesCategory
      ? SAFE_CODES_SEARCH_DATA.filter((item) => {
          if (!query) return true;
          const codeNormalized = item.ps5.replace(/[^a-z0-9]/gi, "").toLowerCase();
          return (
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.phone.toLowerCase().includes(query) ||
            (codeNormalized && codeNormalized.includes(query))
          );
        })
      : isFavoritesCategory
      ? SAFE_CODES_SEARCH_DATA.filter((item) => {
          if (!favoritesSet.has(item._favId)) return false;
          if (!query) return true;
          const codeNormalized = item.ps5.replace(/[^a-z0-9]/gi, "").toLowerCase();
          return (
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.phone.toLowerCase().includes(query) ||
            (codeNormalized && codeNormalized.includes(query))
          );
        })
      : query
      ? SAFE_CODES_SEARCH_DATA.filter((item) => {
          const codeNormalized = item.ps5.replace(/[^a-z0-9]/gi, "").toLowerCase();
          return (
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.phone.toLowerCase().includes(query) ||
            (codeNormalized && codeNormalized.includes(query)) ||
            query.includes("safe") ||
            query.includes("door code") ||
            query.includes("keypad")
          );
        })
      : [];

    const filtered = isFavoritesCategory
      ? [...filteredCheats, ...matchingSafeCodes]
      : [...matchingSafeCodes, ...filteredCheats];

    gridEl.textContent = "";

    const emptyTitleEl = emptyStateEl ? emptyStateEl.querySelector("h2") : null;
    const emptyDescEl = emptyStateEl ? emptyStateEl.querySelector("p") : null;

    if (filtered.length === 0) {
      emptyStateEl.hidden = false;
      if (isFavoritesCategory && !query) {
        if (emptyTitleEl) emptyTitleEl.textContent = "No saved favorites yet";
        if (emptyDescEl) {
          emptyDescEl.textContent =
            "Tap the star (☆) in the top-right corner of any cheat or safe code card to save your go-to codes right here.";
        }
        resultsCountEl.textContent = "0 saved favorites";
      } else {
        if (emptyTitleEl) emptyTitleEl.textContent = "No cheat codes matched your search";
        if (emptyDescEl) {
          emptyDescEl.textContent =
            "Try a different keyword or reset the filters to view all 61 GTA 6 cheats.";
        }
        resultsCountEl.textContent = "0 codes found";
      }
      return;
    }

    emptyStateEl.hidden = true;
    const verifiedCount = cheatsData.filter((c) => c.verified).length;
    resultsCountEl.textContent =
      !query && state.category === "All" && state.platform === "all"
        ? verifiedCount === cheatsData.length
          ? `Showing all ${cheatsData.length} GTA 6 cheats (100% – all ${verifiedCount} D-Pad codes verified!)`
          : `Showing all ${cheatsData.length} GTA 6 cheats (${verifiedCount} verified D-Pad codes first + ${cheatsData.length - verifiedCount} unlock requirements)`
        : isFavoritesCategory && !query
        ? `Showing your ${filtered.length} saved favorite codes (saved automatically on this device)`
        : isSafesCategory && !query
        ? `Showing all ${filtered.length} verified safe & door codes (Story Mode)`
        : `Showing ${filtered.length} matching results`;

    const fragment = document.createDocumentFragment();
    filtered.forEach((cheat) => {
      fragment.appendChild(createCheatCard(cheat, state.platform));
    });

    gridEl.appendChild(fragment);
  }

  function setActiveButton(container, clickedBtn) {
    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn === clickedBtn);
    });
  }

  let searchDebounceTimer = null;
  searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    clearSearchBtn.hidden = state.search.length === 0;
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      renderCheats();
    }, 250);
  });

  clearSearchBtn.addEventListener("click", () => {
    clearTimeout(searchDebounceTimer);
    searchInput.value = "";
    state.search = "";
    clearSearchBtn.hidden = true;
    searchInput.focus();
    renderCheats();
  });

  platformFilters.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;
    state.platform = btn.dataset.platform || "all";
    setActiveButton(platformFilters, btn);
    renderCheats();
  });

  categoryFilters.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;
    state.category = btn.dataset.category || "All";
    setActiveButton(categoryFilters, btn);
    renderCheats();
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.search = "";
    state.platform = "all";
    state.category = "All";
    searchInput.value = "";
    clearSearchBtn.hidden = true;

    const defaultPlatformBtn = platformFilters.querySelector('[data-platform="all"]');
    const defaultCategoryBtn = categoryFilters.querySelector('[data-category="All"]');
    if (defaultPlatformBtn) setActiveButton(platformFilters, defaultPlatformBtn);
    if (defaultCategoryBtn) setActiveButton(categoryFilters, defaultCategoryBtn);

    renderCheats();
  });

  if (closeStickyBtn && stickyBottomAd) {
    closeStickyBtn.addEventListener("click", () => {
      stickyBottomAd.hidden = true;
      if (siteFooter) {
        siteFooter.classList.remove("has-bottom-ad");
        siteFooter.classList.add("banner-dismissed");
      }
    });
  }

  function syncAdContainer(ins) {
    const container = ins.closest(
      ".ad-banner-top-wrap, .ad-rectangle-wrap, .infeed-ad-card, #sticky-bottom-ad, .ad-rail"
    );
    if (!container) return;

    const status = ins.getAttribute("data-ad-status");
    if (status === "filled") {
      container.classList.remove("ad-unfilled");
      container.classList.add("ad-filled");
    } else {
      container.classList.remove("ad-filled");
    }
  }

  function observeAdSlots() {
    document.querySelectorAll("ins.adsbygoogle").forEach(syncAdContainer);

    if (typeof MutationObserver !== "function") return;
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          mutation.target instanceof HTMLElement &&
          mutation.target.matches("ins.adsbygoogle")
        ) {
          syncAdContainer(mutation.target);
        } else if (mutation.type === "childList") {
          mutation.addedNodes.forEach((node) => {
            if (!(node instanceof HTMLElement)) return;
            if (node.matches("ins.adsbygoogle")) {
              syncAdContainer(node);
            } else {
              node.querySelectorAll("ins.adsbygoogle").forEach(syncAdContainer);
            }
          });
        }
      });
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-ad-status"],
      childList: true,
      subtree: true
    });
  }

  function activateSafesFilter() {
    state.category = "Safes";
    const safeBtn = categoryFilters.querySelector('[data-category="Safes"]');
    if (safeBtn) setActiveButton(categoryFilters, safeBtn);
    renderCheats();
  }

  function syncHashFilter() {
    if (window.location.hash === "#safe-codes") {
      activateSafesFilter();
    }
  }

  document.querySelectorAll('a[href="#safe-codes"]').forEach((link) => {
    link.addEventListener("click", () => {
      activateSafesFilter();
    });
  });

  document.querySelectorAll('a[href="#cheats-section"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (state.category === "Safes" || state.category === "Favorites") {
        state.category = "All";
        const allBtn = categoryFilters.querySelector('[data-category="All"]');
        if (allBtn) setActiveButton(categoryFilters, allBtn);
        renderCheats();
      }
    });
  });

  window.addEventListener("hashchange", syncHashFilter);

  observeAdSlots();
  if (window.location.hash === "#safe-codes") {
    syncHashFilter();
  } else {
    renderCheats();
  }
});
