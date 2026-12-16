/**
 * Local content for the service-area (town) pages.
 *
 * Each entry is rendered by <LocalAreaContent slug="..." /> on that town's page.
 * To add or expand a town:
 *   1. Add/edit an entry below keyed by the page's URL slug.
 *   2. Make sure the town page renders <LocalAreaContent slug="<slug>" />.
 *
 * Fields:
 *   name       Display name used in headings.
 *   heading    H2 for the section.
 *   paragraphs Local, specific copy. Keep it factual: housing age, geography,
 *              the problems we actually see there. Avoid claims we can't back up
 *              (response times, prices, "best in town").
 *   services   Links to the service pages most relevant to this town.
 */

const S = {
  emergency: { label: 'Emergency Plumbing', href: '/services/emergency-services' },
  drain: { label: 'Drain Cleaning', href: '/services/drain-cleaning' },
  sewer: { label: 'Sewer Line Repair', href: '/services/sewer-line-repair' },
  camera: { label: 'Camera Inspections', href: '/services/camera-inspections' },
  trenchless: { label: 'Trenchless Repair', href: '/services/trenchless' },
  hydro: { label: 'Hydro Jetting', href: '/services/hydro-jetting' },
  sump: { label: 'Sump Pumps', href: '/services/sump-pump' },
  waterHeaters: { label: 'Water Heaters', href: '/services/water-heaters' },
  waterHeaterInstall: { label: 'Water Heater Installation', href: '/services/water-heater-installation' },
  leak: { label: 'Leak Detection', href: '/services/leak-detection' },
  gas: { label: 'Gas Lines', href: '/services/gas-lines' },
  commercial: { label: 'Commercial Plumbing', href: '/services/commercial' },
  residential: { label: 'Residential Plumbing', href: '/services/residential' },
  backflow: { label: 'Backflow Testing', href: '/services/backflow-testing' },
  excavation: { label: 'Excavation', href: '/services/excavation' },
  toilets: { label: 'Toilet Repair', href: '/services/toilets' },
};

const serviceAreaContent = {
  pittsburgh: {
    name: 'Pittsburgh',
    heading: 'Plumbing in Pittsburgh’s Older Homes',
    paragraphs: [
      'A large share of Pittsburgh’s housing was built before the Second World War: brick rowhouses in Lawrenceville and the South Side, foursquares in Brookline and Greenfield, and big Victorian homes on the North Side. Behind the walls that usually means cast-iron drain stacks, galvanized steel supply pipes and clay or terra-cotta sewer laterals, all of which are well past their expected lifespan. Rusty water, low pressure upstairs and slow basement floor drains are the symptoms we see most often.',
      'The city’s hills and its combined sewer system add their own problems. Heavy rain can push water back up through basement drains, and tree roots find their way into older laterals running under steep front yards. We run a camera through the line before recommending a repair, so you know whether you’re looking at a root problem that cleaning will fix or a cracked pipe that needs replacing.',
    ],
    services: [S.sewer, S.camera, S.drain, S.emergency],
  },

  oakdale: {
    name: 'Oakdale',
    heading: 'Oakdale Is Home Base',
    paragraphs: [
      'Our shop is right here in Oakdale, so Oakdale and the surrounding parts of North Fayette and Collier are the areas we can reach the fastest. Most of our trucks start and end the day here, which matters most when a pipe bursts at night or a water heater fails on a weekend.',
      'Oakdale’s housing ranges from older homes in the borough itself to newer construction in the surrounding townships, and we work on both every week. In the older homes that usually means aging water heaters, worn supply lines and drain lines that need cleaning or replacing. In newer homes it is more often sump pumps, fixture upgrades and water heater replacements as the original equipment reaches the end of its life.',
    ],
    services: [S.emergency, S.waterHeaters, S.sump, S.drain],
  },

  'moon-township': {
    name: 'Moon Township',
    heading: 'Plumbing Across Moon Township',
    paragraphs: [
      'Moon Township is a mix of established neighborhoods from the 1950s through the 1970s and a steady stream of newer subdivisions, along with the commercial properties that come with Pittsburgh International Airport and Robert Morris University nearby. That spread means one day we are replacing original galvanized lines in a 60-year-old ranch, and the next we are servicing a tankless water heater in a home built ten years ago.',
      'Water heaters reaching the end of their 10- to 15-year life are one of the most common calls we get in Moon, along with sump pumps in finished basements and drain lines slowed by tree roots in the older neighborhoods. For businesses near the airport corridor we also handle backflow testing and commercial service.',
    ],
    services: [S.waterHeaters, S.sump, S.drain, S.backflow],
  },

  'robinson-township': {
    name: 'Robinson Township',
    heading: 'Homes and Businesses in Robinson',
    paragraphs: [
      'Robinson Township is known for its shopping around The Mall at Robinson and Settlers Ridge, but most of the township is residential, with neighborhoods built from the 1960s onward. We work on both sides: restaurants, offices and retail spaces that cannot afford downtime, and family homes with the usual water heater, drain and fixture issues.',
      'For commercial customers in Robinson we handle backflow testing, grease-related drain problems, and scheduled maintenance that keeps small problems from closing a business for a day. For homeowners, the most common calls are water heater replacements, clogged main lines and sump pumps that fail during spring storms.',
    ],
    services: [S.commercial, S.backflow, S.hydro, S.waterHeaters],
  },

  sewickley: {
    name: 'Sewickley',
    heading: 'Plumbing for Sewickley’s Historic Homes',
    paragraphs: [
      'Sewickley’s Victorian and early 20th-century homes are a big part of the village’s character, and they come with plumbing that needs careful handling. Many still have original cast-iron drains, galvanized supply lines or clay sewer laterals running under mature trees. Replacing them without damaging plaster walls, original woodwork or landscaped yards takes planning.',
      'Where it makes sense we recommend trenchless options for sewer laterals so a front lawn or brick walk doesn’t have to be dug up, and we inspect the line with a camera first so the repair covers only what actually needs fixing. Homes nearer the Ohio River also tend to need reliable sump pumps and backflow protection in their basements.',
    ],
    services: [S.trenchless, S.camera, S.sewer, S.sump],
  },

  carnegie: {
    name: 'Carnegie',
    heading: 'Carnegie Plumbing and Flood Protection',
    paragraphs: [
      'Carnegie sits along Chartiers Creek, and anyone who was here for the 2004 flood from Hurricane Ivan knows what high water can do to a basement. A working sump pump, a battery backup and a backwater valve on the sewer line are some of the best protection a Carnegie home can have, and we install and service all three.',
      'Much of the borough’s housing dates to the early 1900s, so we also see a lot of aging sewer laterals, cast-iron drain stacks and galvanized water lines. When a main line backs up we start with a camera inspection to find out whether it is roots, a collapsed section or simply buildup, then recommend the least disruptive fix.',
    ],
    services: [S.sump, S.sewer, S.camera, S.drain],
  },

  coraopolis: {
    name: 'Coraopolis',
    heading: 'Plumbing in Coraopolis',
    paragraphs: [
      'Coraopolis grew up along the Ohio River as a railroad town, and many of its homes were built in the late 1800s and early 1900s. That age shows up in the plumbing: old cast-iron and clay drain lines, galvanized supply pipes that have narrowed with rust, and basements that take on water when the river and the storm sewers run high.',
      'The repairs we do most often here are sewer line repairs and replacements, sump pump installs and water line upgrades. Being just a few miles from our Oakdale base, Coraopolis is also an area we can usually get to quickly when something goes wrong.',
    ],
    services: [S.sewer, S.sump, S.leak, S.emergency],
  },

  bridgeville: {
    name: 'Bridgeville',
    heading: 'Bridgeville Plumbing Service',
    paragraphs: [
      'Bridgeville is another Chartiers Creek community that knows flooding firsthand, so basement water protection is a big part of the work we do here. We install sump pumps with battery backups, check and replace failing check valves, and add backwater protection to sewer lines where backups have been a problem.',
      'The borough’s older homes near Washington Avenue often have original drain lines and water heaters that have been patched more than once. We also serve the newer neighborhoods in South Fayette and Collier just outside the borough, where the calls lean toward water heater replacements, fixture work and the occasional slab or supply-line leak.',
    ],
    services: [S.sump, S.drain, S.waterHeaters, S.leak],
  },

  'mt-lebanon': {
    name: 'Mt. Lebanon',
    heading: 'Plumbing in Mt. Lebanon',
    paragraphs: [
      'Most of Mt. Lebanon was built in the 1920s and 1930s as one of Pittsburgh’s first streetcar suburbs, and its brick and stone homes still have a lot of their original plumbing. Terra-cotta sewer laterals are common, and after 90 years the joints let in roots from the mature street trees the community is known for. Slow drains and recurring basement backups are often the first sign.',
      'We inspect laterals with a camera, clear roots with cabling or hydro jetting, and recommend trenchless lining or replacement when the pipe itself is failing, which avoids tearing up a landscaped yard or a stone retaining wall. Inside the house we regularly replace galvanized supply lines and old water heaters tucked into tight basement spaces.',
    ],
    services: [S.camera, S.hydro, S.trenchless, S.sewer],
  },

  'upper-st-clair': {
    name: 'Upper St. Clair',
    heading: 'Plumbing in Upper St. Clair Homes',
    paragraphs: [
      'Upper St. Clair is mostly larger single-family homes built from the 1950s through the 1990s, many with finished basements, several bathrooms and higher hot-water demand than older homes. That makes water heater sizing, sump pump reliability and leak prevention the areas where good plumbing work pays off most.',
      'Common projects here include upgrading to high-capacity or tankless water heaters, replacing sump pumps before they fail under a finished basement, and tracking down hidden leaks before they damage drywall and flooring. We also handle full bathroom plumbing for remodels.',
    ],
    services: [S.waterHeaterInstall, S.sump, S.leak, S.residential],
  },

  'peters-township': {
    name: 'Peters Township',
    heading: 'Plumbing in Peters Township',
    paragraphs: [
      'Peters Township has grown quickly over the last few decades, and many of its homes were built from the 1980s on. Homes of that age are now reaching the point where original water heaters, sump pumps, supply lines and fixtures start to fail, often all within a few years of each other.',
      'We help homeowners stay ahead of that by replacing equipment on a schedule instead of in an emergency, sizing water heaters for larger households, and installing gas lines for generators, outdoor kitchens and fire pits. When something does fail, we offer 24/7 emergency service across the township.',
    ],
    services: [S.waterHeaterInstall, S.sump, S.gas, S.emergency],
  },

  mcmurray: {
    name: 'McMurray',
    heading: 'Plumbing in McMurray',
    paragraphs: [
      'McMurray covers much of the Route 19 corridor in Peters Township, with a mix of established neighborhoods and newer subdivisions alongside the shops and offices on Washington Road. Homeowners here call us most often for water heater replacements, sump pumps and fixture upgrades as homes from the 1980s and 1990s age.',
      'We also serve the businesses along Route 19, from routine repairs to backflow testing and drain maintenance, and we offer gas line installation for homeowners adding generators, ranges or outdoor living spaces.',
    ],
    services: [S.waterHeaters, S.sump, S.gas, S.commercial],
  },

  canonsburg: {
    name: 'Canonsburg',
    heading: 'Plumbing in Canonsburg',
    paragraphs: [
      'Canonsburg combines an older borough, where many homes date to the early 1900s, with fast-growing neighborhoods in North Strabane and around Southpointe. In the borough that means aging sewer laterals, cast-iron drains and galvanized water lines; in the newer developments it is more often water heaters, sump pumps and new gas lines.',
      'We also work with the businesses in and around Southpointe on commercial plumbing and backflow testing. Wherever you are in the Canonsburg area, we inspect before we recommend, so you only pay for the repair you actually need.',
    ],
    services: [S.sewer, S.waterHeaters, S.commercial, S.backflow],
  },

  'bethel-park': {
    name: 'Bethel Park',
    heading: 'Plumbing in Bethel Park',
    paragraphs: [
      'Much of Bethel Park was built in the 1950s through the 1970s, and those homes are now 50 to 70 years old. Original sewer laterals, galvanized supply lines and decades-old drain stacks are common, and the mature trees on many lots mean roots are a frequent cause of main-line backups.',
      'We clear and inspect sewer lines, replace failing laterals with trenchless methods where we can, and handle the everyday work too: water heater replacements, sump pumps and fixture repairs. Bethel Park is part of the South Hills area we serve regularly, with 24/7 emergency service available.',
    ],
    services: [S.drain, S.camera, S.trenchless, S.waterHeaters],
  },

  dormont: {
    name: 'Dormont',
    heading: 'Plumbing in Dormont',
    paragraphs: [
      'Dormont is one of the most densely built boroughs in Allegheny County, with homes packed close together on small lots, most of them built in the 1910s and 1920s. Tight basements, narrow side yards and century-old plumbing make even routine jobs here a little more involved.',
      'We see a lot of aging cast-iron drain stacks, galvanized water lines and clay sewer laterals in Dormont. Because there is so little yard space, trenchless sewer repair is often the best way to replace a lateral without excavating close to the foundation or a neighbor’s property.',
    ],
    services: [S.trenchless, S.sewer, S.leak, S.drain],
  },

  imperial: {
    name: 'Imperial',
    heading: 'Plumbing in Imperial',
    paragraphs: [
      'Imperial is a short drive from our Oakdale base, so it is one of the areas we can reach most quickly. The community mixes older homes with newer developments in North Fayette and Findlay, and the calls we get reflect both: aging water heaters and supply lines in established homes, and sump pump, fixture and gas line work in newer ones.',
      'Many homes here have larger lots and longer runs between the house and the street, so locating a leak or a sewer problem precisely matters. We use camera inspections and leak detection equipment to find the problem first, which keeps digging to a minimum.',
    ],
    services: [S.leak, S.camera, S.waterHeaters, S.gas],
  },

  'findlay-township': {
    name: 'Findlay Township',
    heading: 'Plumbing in Findlay Township',
    paragraphs: [
      'Findlay Township is one of the more rural communities we serve, covering Clinton, part of Imperial and much of the land around Pittsburgh International Airport. Homes here are spread out, with longer water and sewer runs and more variety in how each property is plumbed than in the denser boroughs closer to the city.',
      'We handle everything from water heater replacements and sump pumps to excavation for water and sewer line repairs on larger properties. We are based nearby in Oakdale, so Findlay is well within our regular service area, with 24/7 emergency service when it is needed.',
    ],
    services: [S.excavation, S.waterHeaters, S.sump, S.emergency],
  },
};

export default serviceAreaContent;
