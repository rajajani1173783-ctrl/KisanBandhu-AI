/* Expanded KisanBandhu crop library.
   Crop guides are general learning material. Chemical doses are intentionally not guessed. */
(function(){
  const extraCrops = [
    ["Quince","fruit","Temperate pome fruit; choose a locally adapted cultivar and well-drained site.","Train a balanced canopy, avoid waterlogging and harvest when fruit reaches cultivar-specific maturity.","Fire blight-like symptoms, leaf spots and fruit rots","Aphids, scale insects and codling-moth-type fruit pests"],
    ["Mulberry","fruit","Temperate to subtropical tree fruit; local species and use differ.","Establish healthy plants, prune to the intended tree form and harvest ripe fruit frequently.","Leaf spot, powdery mildew and fruit rots","Mealybugs, scale insects and defoliating caterpillars"],
    ["Fig","fruit","Warm-site fruit crop; young plants are frost-sensitive.","Choose a warm, sheltered site, ensure drainage and avoid excessive nitrogen.","Rust, anthracnose and fruit souring","Fig borers, scale insects and fruit flies"],
    ["Persimmon","fruit","Temperate fruit tree; cultivar astringency and ripening behaviour vary.","Select suitable cultivars, protect young trees and harvest at the correct maturity stage.","Anthracnose, leaf spot and fruit rots","Scale insects, mealybugs and fruit-feeding insects"],
    ["Blueberry","fruit","Acid-soil berry crop; requires a suitable low-pH root zone.","Test soil pH, use an appropriate acidic growing medium, mulch shallow roots and maintain even moisture.","Root rot, mummy berry and cane blights","Mites, aphids and fruit-feeding birds/insects"],
    ["Raspberry","fruit","Temperate cane berry; summer- and autumn-bearing types differ.","Use clean planting stock, trellis canes, remove spent floricanes and maintain airflow.","Botrytis grey mould, cane blight and root rot","Aphids, mites and cane-boring insects"],
    ["Blackberry","fruit","Cane berry suited to temperate and mild climates.","Provide trellis support, prune old canes and avoid dense, wet canopy conditions.","Anthracnose, cane blight and grey mould","Aphids, mites and fruit flies"],
    ["Currant","fruit","Temperate berry shrub; black, red and white types differ.","Plant in cool, well-drained sites, prune for renewal and protect flowers from late frost.","Powdery mildew, leaf spot and cane dieback","Aphids, scale insects and currant clearwing-type borers"],
    ["Gooseberry","fruit","Hardy temperate berry shrub.","Maintain an open bush, remove old wood and avoid overhead irrigation where disease pressure is high.","Powdery mildew, leaf spot and fruit rots","Sawfly larvae, aphids and mites"],
    ["Litchi","fruit","Subtropical evergreen fruit; needs warm, humid conditions.","Plant only in suitable warm locations, maintain moisture during fruit development and protect from frost.","Anthracnose, root rot and fruit rots","Litchi mite, bark-eating caterpillars and fruit borers"],
    ["Olive","fruit","Mediterranean evergreen tree; cultivar and winter tolerance matter.","Choose a suitable site, ensure drainage, plan pollination and prune for light penetration.","Peacock spot, anthracnose and verticillium wilt","Olive psyllid, scale insects and fruit fly"],
    ["Dragon fruit","fruit","Warm-climate climbing cactus; frost-sensitive.","Use strong posts, well-drained soil, controlled irrigation and compatible pollination arrangements.","Stem canker, anthracnose and soft rot","Mealybugs, scale insects and ants"],
    ["Amla","fruit","Hardy subtropical fruit tree.","Use healthy grafted plants, establish during suitable season and avoid waterlogging.","Rust, fruit rot and leaf spots","Bark-eating caterpillars and fruit borers"],
    ["Ber","fruit","Drought-tolerant arid and subtropical fruit.","Select adapted cultivars, train canopy, conserve moisture and prune appropriately.","Powdery mildew and fruit rot","Fruit fly, bark-eating caterpillars and scale insects"],
    ["Custard apple","fruit","Subtropical fruit; sensitive to prolonged cold and waterlogging.","Provide drainage, maintain canopy and support pollination where natural set is poor.","Anthracnose and fruit rots","Mealybugs, scale insects and fruit borers"],
    ["Lemon","fruit","Citrus species; protect from frost and waterlogging.","Use certified disease-free plants, maintain mulch away from trunk and monitor micronutrient symptoms.","Citrus canker, gummosis and root rot","Citrus leaf miner, psylla, aphids and scales"],
    ["Orange","fruit","Citrus fruit tree; climate and rootstock determine suitability.","Use certified planting stock, ensure drainage and maintain balanced nutrition based on soil/leaf tests.","Citrus canker, tristeza symptoms and gummosis","Psylla, leaf miner, scales and mites"],
    ["Kinnow","fruit","Mandarin hybrid grown in suitable subtropical areas.","Use healthy budded plants, manage canopy and irrigation, and remove fallen/infested fruit.","Alternaria brown spot, gummosis and fruit rots","Citrus psylla, leaf miner, mites and fruit fly"],
    ["Sweet corn","vegetable","Warm-season cereal vegetable; sow after soil warms.","Use quality seed, maintain uniform stand, irrigate around tasselling/silking and harvest at milk stage.","Rust, leaf blights and smuts","Fall armyworm, stem borers and cutworms"],
    ["Maize","vegetable","Field and green-cob crop; variety and purpose differ.","Use locally recommended seed, rotate crops, manage weeds early and avoid water stress at flowering.","Turcicum leaf blight, rust and stalk rots","Fall armyworm, stem borers and cutworms"],
    ["Beetroot","vegetable","Cool-season root vegetable.","Direct sow in fine soil, thin plants and maintain even moisture for uniform roots.","Cercospora leaf spot, damping-off and root rots","Leaf miners, aphids and flea beetles"],
    ["Celery","vegetable","Cool-season leafy/stalk vegetable needing steady moisture.","Use healthy transplants, fertile soil and consistent irrigation; avoid heat stress.","Early blight, Septoria leaf spot and damping-off","Aphids, leaf miners and cutworms"],
    ["Kale","vegetable","Hardy cool-season leafy brassica.","Use healthy seedlings, rotate brassica crops and harvest outer leaves regularly.","Downy mildew, black rot and Alternaria leaf spot","Aphids, diamondback moth and cabbage white caterpillars"],
    ["Kohlrabi","vegetable","Cool-season brassica grown for swollen stem.","Transplant at the correct age, keep moisture even and harvest before stems become woody.","Black rot, downy mildew and clubroot","Cabbage butterfly, diamondback moth and aphids"],
    ["Knol-khol","vegetable","Kashmir-relevant cool-season brassica; also called kohlrabi.","Use season-appropriate varieties, transplant healthy seedlings and maintain steady moisture.","Black rot, downy mildew and clubroot","Diamondback moth, cabbage butterfly and aphids"],
    ["Mustard greens","vegetable","Cool-season leafy brassica.","Direct sow or transplant, avoid overcrowding and harvest leaves young.","Downy mildew, Alternaria blight and white rust","Mustard aphid, flea beetles and leaf-feeding caterpillars"],
    ["Fenugreek","vegetable","Cool-season leafy and seed legume.","Sow in a fine seedbed, avoid excess nitrogen and harvest leaves before flowering as desired.","Powdery mildew, root rot and leaf spot","Aphids, leaf miners and pod borers"],
    ["Coriander","vegetable","Cool-season herb grown for leaves and seed.","Succession sow, use well-drained soil and avoid waterlogging; harvest leaves before bolting.","Stem gall, powdery mildew and damping-off","Aphids, cutworms and seed-feeding insects"],
    ["Mint","vegetable","Perennial aromatic herb spreading by runners.","Grow in contained beds, maintain moisture and renew beds to prevent overcrowding.","Rust, leaf spot and root rot","Aphids, flea beetles and cutworms"],
    ["Parsley","vegetable","Cool-season leafy herb; germination can be slow.","Use fresh seed, keep seedbed moist during emergence and harvest outer leaves.","Leaf spot, powdery mildew and damping-off","Aphids, leaf miners and caterpillars"],
    ["Leek","vegetable","Cool-season allium grown for blanched stems.","Transplant seedlings, earth up gradually if desired and rotate away from onion/garlic.","Rust, downy mildew and white rot","Thrips, onion maggot and leaf miners"],
    ["Spring onion","vegetable","Short-duration allium harvested green.","Use healthy sets or seedlings, maintain moisture and harvest before bulbs mature.","Downy mildew, purple blotch and basal rot","Thrips and onion maggot"],
    ["Sweet pepper","vegetable","Warm-season capsicum crop; protected cultivation can extend harvest.","Use healthy transplants, stake plants and maintain even irrigation to reduce fruit disorders.","Bacterial leaf spot, anthracnose and damping-off","Thrips, aphids, whiteflies and mites"],
    ["Zucchini","vegetable","Warm-season summer squash.","Sow in warm soil, provide pollinator access and harvest fruits young and frequently.","Powdery mildew, downy mildew and fruit rots","Cucumber beetles, aphids and fruit flies"],
    ["Bottle squash","vegetable","Warm-season climbing cucurbit; local cultivars vary.","Provide trellis, steady water and pollination; harvest tender fruits regularly.","Powdery mildew, downy mildew and mosaic viruses","Fruit fly, aphids and red pumpkin beetle"],
    ["Ridge gourd","vegetable","Warm-season climbing cucurbit.","Train on a strong trellis, maintain drainage and harvest tender fruits frequently.","Powdery mildew, downy mildew and mosaic viruses","Fruit fly, red pumpkin beetle and aphids"],
    ["Sponge gourd","vegetable","Warm-season climbing cucurbit.","Use healthy seed, trellis vines and maintain even moisture; remove malformed fruits.","Powdery mildew, downy mildew and fruit rots","Fruit fly, red pumpkin beetle and aphids"],
    ["Snake gourd","vegetable","Warm-season climbing cucurbit.","Provide strong support, encourage pollination and harvest at tender stage.","Powdery mildew, downy mildew and mosaic viruses","Fruit fly, red pumpkin beetle and aphids"],
    ["Watermelon","vegetable","Warm-season cucurbit requiring heat and space.","Use well-drained soil, rotate cucurbits and avoid irregular watering during fruit expansion.","Fusarium wilt, anthracnose and powdery mildew","Aphids, whiteflies and fruit flies"],
    ["Muskmelon","vegetable","Warm-season melon crop.","Use clean seed, maintain even moisture and avoid overhead irrigation late in the day.","Powdery mildew, downy mildew and fusarium wilt","Aphids, whiteflies and fruit flies"],
    ["Sweet potato","vegetable","Warm-season root crop propagated by healthy slips.","Plant disease-free slips in loose soil, earth up as needed and rotate fields.","Scurf, black rot and soft rots","Sweet potato weevils, wireworms and white grubs"],
    ["Taro","vegetable","Moisture-loving tropical/subtropical corm crop.","Use healthy cormels, maintain moisture without stagnant water and harvest mature corms.","Leaf blight, corm rot and root rot","Aphids, mites and corm-feeding insects"],
    ["Yam","vegetable","Warm-season tuber crop needing deep, loose soil.","Use healthy setts, provide support for climbing types and avoid waterlogging.","Anthracnose, tuber rots and viruses","Yam beetles, nematodes and scale insects"],
    ["Lentil","vegetable","Cool-season pulse crop.","Use clean seed, inoculate where recommended, rotate crops and avoid excessive irrigation.","Rust, wilt and root rots","Aphids, pod borer and cutworms"],
    ["Chickpea","vegetable","Cool-season pulse crop; desi and kabuli types differ.","Sow at locally recommended time, use clean seed and avoid excess irrigation during maturity.","Fusarium wilt, Ascochyta blight and root rot","Gram pod borer, cutworms and aphids"],
    ["Broad bean","vegetable","Cool-season legume suited to cool conditions.","Use healthy seed, support tall plants and maintain drainage.","Chocolate spot, rust and root rot","Black bean aphid and pod borers"],
    ["Amaranth","vegetable","Warm-season leafy vegetable and grain crop.","Direct sow shallowly, thin seedlings and harvest leaves young for tenderness.","Leaf spots, damping-off and downy mildew","Aphids, leaf miners and flea beetles"],
    ["Swiss chard","vegetable","Leafy beet relative harvested repeatedly.","Use fertile soil, steady moisture and harvest outer leaves to encourage regrowth.","Cercospora leaf spot and downy mildew","Leaf miners, aphids and flea beetles"],
    ["Asparagus","vegetable","Perennial vegetable requiring a long establishment period.","Prepare a permanent well-drained bed, allow crowns to establish and avoid heavy early harvest.","Rust, Fusarium crown/root rot and purple spot","Asparagus beetles and cutworms"],
    ["Mushroom","vegetable","Fungal crop grown on prepared substrate, not field soil.","Use pasteurised substrate, clean spawn, hygienic rooms and controlled temperature/humidity.","Green mould, cobweb disease and bacterial blotch","Sciarid flies, phorid flies and mites"]
  ];
  const existing = new Set(cropLibrary.map(x=>x.name.toLowerCase()));
  const profileMap = {};
  for(const [name,type,season,guide,disease,pest] of extraCrops){
    if(!existing.has(name.toLowerCase())){
      cropLibrary.push({name,type,season,guide});
      existing.add(name.toLowerCase());
    }
    profileMap[name.toLowerCase()] = {
      fert:"Use soil testing and a crop-specific package of practices. Match nutrient source, dose and timing to soil status, crop age and growth stage; avoid blanket fertilizer doses.",
      disease:disease+". Confirm symptoms on more than one plant and distinguish disease from nutrient, weather or herbicide injury.",
      pest:pest+". Scout regularly, identify the insect and life stage, conserve beneficial organisms and use integrated pest management.",
      calendar:"Before planting: rotate crops and use healthy seed/planting material. Establishment: manage weeds, drainage and moisture. Active growth: scout weekly and follow local advisories. Harvest: pick at the correct maturity and remove diseased residues as advised."
    };
  }
  // Crop-specific profiles for the core catalogue (monitoring guidance, not spray prescriptions).
  const coreProfiles = {
    apple:["Apple scab, powdery mildew, Alternaria leaf blotch, collar/root rot","Aphids, European red mite, woolly apple aphid, leaf rollers and borers"],
    pear:["Pear scab, fire blight-like symptoms, leaf spot and fruit rots","Pear psylla, aphids, scale insects and codling-moth-type fruit pests"],
    peach:["Peach leaf curl, brown rot, shot-hole and bacterial canker","Aphids, peach twig borer, fruit flies and mites"],
    plum:["Brown rot, plum leaf spot, cankers and fruit rots","Aphids, plum fruit moth, scale insects and borers"],
    cherry:["Bacterial canker, leaf spot, brown rot and fruit cracking-associated rots","Cherry fruit fly, aphids, mites and fruit-feeding birds"],
    apricot:["Brown rot, shot-hole, bacterial canker and gummosis","Aphids, fruit borers, mites and fruit flies"],
    walnut:["Walnut blight, anthracnose, root rot and leaf spot","Aphids, walnut husk fly, bark beetles and defoliating caterpillars"],
    almond:["Shot-hole, blossom blight, brown rot and bacterial canker","Aphids, mites, borers and navel orangeworm-type kernel pests"],
    grape:["Downy mildew, powdery mildew, Botrytis bunch rot and anthracnose","Thrips, mealybugs, mites and grape berry moth-type pests"],
    strawberry:["Grey mould, powdery mildew, anthracnose and crown/root rot","Two-spotted spider mites, aphids, thrips and slugs"],
    potato:["Late blight, early blight, black scurf and bacterial wilt","Aphids, cutworms, potato tuber moth and hadda beetle"],
    tomato:["Early blight, late blight, bacterial wilt, leaf curl virus and fruit rot","Fruit borer, whiteflies, aphids, thrips and leaf miners"],
    onion:["Purple blotch, downy mildew, Stemphylium blight and basal rot","Thrips, onion maggot and cutworms"],
    garlic:["Purple blotch, rust, downy mildew and basal rot","Thrips, mites and onion maggot"],
    cabbage:["Black rot, clubroot, downy mildew and Alternaria leaf spot","Diamondback moth, cabbage butterfly, aphids and cutworms"],
    cauliflower:["Black rot, clubroot, downy mildew and damping-off","Diamondback moth, cabbage butterfly, aphids and cutworms"],
    broccoli:["Downy mildew, black rot, Alternaria leaf spot and clubroot","Diamondback moth, cabbage butterfly, aphids and flea beetles"],
    peas:["Powdery mildew, downy mildew, Ascochyta blight and root rot","Pea aphid, pod borer, leaf miner and cutworms"],
    "french bean":["Anthracnose, bacterial blight, rust and bean common mosaic symptoms","Aphids, whiteflies, pod borers and spider mites"],
    carrot:["Alternaria leaf blight, cavity spot and soft rot","Carrot rust fly, aphids and root-knot nematodes"],
    cucumber:["Downy mildew, powdery mildew, angular leaf spot and mosaic virus symptoms","Aphids, whiteflies, cucumber beetles and spider mites"],
    brinjal:["Phomopsis blight, bacterial wilt and fruit rot","Shoot and fruit borer, jassids, whiteflies and mites"],
    capsicum:["Anthracnose, Phytophthora blight, bacterial spot and blossom-end rot","Thrips, aphids, whiteflies and mites"],
    chilli:["Anthracnose/fruit rot, leaf curl virus, powdery mildew and damping-off","Thrips, mites, aphids, whiteflies and fruit borers"]
  };
  for(const [name, pair] of Object.entries(coreProfiles)){
    profileMap[name] = {
      fert:"Use soil testing and the current crop-specific SKUAST-K package of practices. Adjust nutrient source, dose and timing to soil status, crop age and growth stage; avoid blanket fertilizer doses.",
      disease:pair[0]+". Compare several plants, inspect both leaf surfaces and note recent weather; confirm diagnosis before treatment.",
      pest:pair[1]+". Scout regularly, identify the insect and life stage, conserve beneficial organisms and use integrated pest management.",
      calendar:"Before planting: rotate crops and use healthy seed or planting material. Establishment: manage weeds, drainage and moisture. Active growth: inspect crops at least weekly and follow local advisories. Harvest: pick at correct maturity and remove diseased residues as advised."
    };
  }
  const oldDetails = cropDetailsFor;
  cropDetailsFor = function(x){
    const specific = profileMap[(x.name||"").toLowerCase()];
    return specific || oldDetails(x);
  };
  function commonsImage(name){
    const url="https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch="+encodeURIComponent(name+" plant fruit vegetable")+"&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=640&format=json&origin=*";
    return fetch(url).then(r=>{if(!r.ok)throw new Error("image search failed");return r.json();}).then(j=>{
      const pages=Object.values(j.query?.pages||{});
      const info=pages[0]?.imageinfo?.[0];
      return info?.thumburl||info?.url||null;
    });
  }
  async function loadCropImages(){
    const imgs=Array.from(document.querySelectorAll("#cropGrid img, #cropDetail img"));
    await Promise.all(imgs.map(async img=>{
      const name=img.alt;
      if(!name||img.dataset.commonsLoaded==="1")return;
      img.dataset.commonsLoaded="1";
      try{const src=await commonsImage(name);if(src)img.src=src;else img.style.display="none";}
      catch(e){img.style.display="none";}
    }));
  }
  const oldRender=renderCropLibrary;
  renderCropLibrary=function(){oldRender();loadCropImages();};
  const oldShow=showCropDetail;
  showCropDetail=function(i){oldShow(i);loadCropImages();};
  renderCropLibrary();
  const note=document.createElement("p");
  note.className="small";
  note.textContent="Expanded crop catalogue loaded. Crop photos are retrieved from Wikimedia Commons where available; image identification and usage remain subject to the source page.";
  const grid=document.getElementById("cropGrid");
  if(grid?.parentNode)grid.parentNode.insertBefore(note,grid.nextSibling);
})();