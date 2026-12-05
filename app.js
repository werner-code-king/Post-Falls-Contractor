/* Post Falls Contractor Network — app logic */
(function () {
  'use strict';

  var SEED_CONTRACTORS = [{"category": "Landscaping & Lawn Care", "name": "All Terrain Lawncare", "phone": null, "website": null, "address": "PO Box 1586, Post Falls, ID (mailing address; no public street address found)", "zip": "83877", "rating": {"value": 4.6, "count": 85}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.AllTerrainLawncare.34293326.html"}, {"type": "listing", "url": "https://angi.com/companylist/us/id/post-falls/all-terrain-lawncare-reviews-1.htm"}, {"type": "listing", "url": "https://www.experience.com/reviews/all-22649903"}], "note": "One HomeAdvisor-linked search result cited a 4.8 rating with '14 years experience' but no review count, while another cited 4.6 from 85 reviews; used the figure with an explicit review count as more reliable. A HomeAdvisor profile lists a self-reported Idaho trade license (RCE-67096) with a listed expiration of 07/21/2026 that has already passed \u2014 this is a self-reported/unverified claim, not a confirmed active license. No phone number could be found in available sources; only a PO Box mailing address was found, not a service street address.", "desc": "Residential and commercial lawn care and landscaping company based in Post Falls, offering mowing, tree removal/trimming, and general yard maintenance.", "rank": 1, "groupSize": 8, "id": "pf1"}, {"category": "Landscaping & Lawn Care", "name": "Nova Landworks LLC", "phone": null, "website": null, "address": "Serves Coeur d'Alene, Post Falls, Sagle, and the surrounding North Idaho area (no public street address found)", "zip": null, "rating": {"value": 5.0, "count": 17}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://match.angi.com/rated.NovaLandworksLLC.126927502.html"}], "note": "Reviews referenced customers in Sagle, ID and Post Falls, ID, supporting coverage of the Kootenai County area. No phone number or street address was found; do not confuse with similarly-named 'Northwest Landworks LLC' or 'Panhandle Landworks,' which are separate companies.", "desc": "Landscaping contractor offering pavers, driveways, and landscape lighting installation in the Coeur d'Alene/North Idaho area.", "rank": 2, "groupSize": 8, "id": "pf2"}, {"category": "Landscaping & Lawn Care", "name": "Solterra LLC", "phone": null, "website": null, "address": "Serves the Post Falls, ID area (no public street address found)", "zip": null, "rating": {"value": 5.0, "count": 16}, "ratingSource": "Google", "sources": [{"type": "listing", "url": "https://business.google.com/v/solterra-llc/015184084862265702287/5f24/_"}], "note": "Rating is explicitly attributed to the company's Google Business Profile, so labeled 'Google' rather than a generic aggregator. Only 16 reviews behind the 5.0, a moderate but not large sample.", "desc": "Grading, regrading, and landscaping service provider serving the Post Falls area.", "rank": 3, "groupSize": 8, "id": "pf3"}, {"category": "Landscaping & Lawn Care", "name": "Northland Nursery", "phone": "208-773-3247", "website": "nurserybynorthland.com", "address": "8093 W Prairie Ave, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 4.3, "count": 23}, "ratingSource": "Birdeye", "sources": [{"type": "listing", "url": "https://reviews.birdeye.com/northland-nursery-149254112521050"}, {"type": "listing", "url": "https://cars.superpages.com/post-falls-id/bpp/northland-nursery-6738089"}, {"type": "listing", "url": "https://startpage.mapquest.com/us/idaho/northland-nursery-289204047"}], "note": "A BBB listing also showed a second address (6075 E Commerce Loop, Post Falls) that may belong to a different/related entity \u2014 used the main nursery address (8093 W Prairie Ave) as primary. MapQuest also cites a Yelp figure of 22 reviews (no star value given), roughly consistent with the Birdeye count. Better suited to plant/shrub/mulch/landscape-material needs than routine mowing.", "desc": "Long-running (30+ years) garden center and nursery in Post Falls selling trees, shrubs, perennials, and landscape materials, also offering landscape planning help.", "rank": 4, "groupSize": 8, "id": "pf4"}, {"category": "Landscaping & Lawn Care", "name": "Nichols Landscape and Construction", "phone": null, "website": null, "address": "621 North Corbin Road, Hayden, ID 83835", "zip": "83835", "rating": {"value": 5.0, "count": 2}, "ratingSource": "LawnStarter", "sources": [{"type": "listing", "url": "https://lawnstarter.com/hayden-id-landscaping"}], "note": "Rating is based on only 2 ratings, a very small sample, so it is ranked below businesses with similar or lower scores but much larger review counts. Owners listed as Josh and Melissa Nichols. No phone number found.", "desc": "Landscaping and construction company based in Hayden, ID, serving the greater Coeur d'Alene area.", "rank": 5, "groupSize": 8, "id": "pf5"}, {"category": "Landscaping & Lawn Care", "name": "K2 Landscaping", "phone": null, "website": null, "address": "Serves Coeur d'Alene, ID (no public street address found)", "zip": null, "rating": {"value": 5.0, "count": 3}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/coeur-dalene/k2-landscaping-reviews-1.htm"}, {"type": "listing", "url": "https://match.angi.com/rated.K2Landscaping.119309345.html"}], "note": "Only 3 reviews behind the perfect score, so this carries little statistical weight despite the high rating value \u2014 ranked near the bottom of the category for that reason.", "desc": "Small landscaping contractor serving Coeur d'Alene, ID.", "rank": 6, "groupSize": 8, "id": "pf6"}, {"category": "Landscaping & Lawn Care", "name": "Taylor-Made Lawn Care", "phone": null, "website": null, "address": "Serves Post Falls and the Kootenai County area of North Idaho (no public street address found)", "zip": null, "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/post-falls/taylor-made-lawn-care-reviews-9202718.htm"}, {"type": "listing", "url": "https://www.experience.com/reviews/taylor-22659797"}], "note": "Reviews found describe the business positively (one reviewer said their yard 'became the best on the block'), but no aggregate numeric star rating or review count could be confirmed from available sources, so rating is left null rather than guessed. The Experience.com profile is marked unclaimed.", "desc": "Family owned and operated full-service lawn care business serving Kootenai County, in business since 2013.", "rank": 7, "groupSize": 8, "id": "pf7"}, {"category": "Landscaping & Lawn Care", "name": "Loreto Landscaping Design & Build", "phone": "(208) 215-6343", "website": null, "address": "Post Falls, ID 83877 (exact street address not published; service area covers Post Falls, Coeur d'Alene, Hayden, and Rathdrum)", "zip": "83877", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://business.google.com/v/loreto-landscaping-design-build/04800645753043107721/c61b/_"}, {"type": "listing", "url": "https://www.houzz.com/professionals/design-build-firms/loreto-landscaping-design-and-build-pfvwus-pf~1514677978"}], "note": "One search pass reported a Google rating in the 4.8 range from roughly 16-17 reviews attached to this profile, but the figure could not be reliably re-confirmed as distinct from Solterra's listing in the same result set, so rating is left null here rather than risk misattributing it. Treat any 4.8-ish figure for this business as unconfirmed until verified directly on its Google Business Profile.", "desc": "Design-build landscaping company offering hardscaping, outdoor kitchens, and landscape design across North Idaho including Post Falls, Coeur d'Alene, Hayden, and Rathdrum.", "rank": 8, "groupSize": 8, "id": "pf8"}, {"category": "Roofing", "name": "Western Construction & Roofing LLC", "phone": "208-551-1490", "website": "westernroofingusa.com", "address": "2115 E Sherman Ave Ste 201, Coeur d'Alene, ID 83814", "zip": "83814", "rating": {"value": 5.0, "count": 53}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.WESTERNCONSTRUCTION.116322425.html"}, {"type": "listing", "url": "https://angi.com/companylist/us/id/post-falls/western-construction-roofing-llc-reviews-1.htm"}, {"type": "listing", "url": "https://locations.veluxusa.com/id/coeur-d-alene/western-construction-and-roofing"}], "note": "Address conflicts across sources: BBB listings show two different Coeur d'Alene addresses (2115 E Sherman Ave Ste 201 vs. 2877 W Masters Dr), and a Velux locator lists a third (2900 N Government Way, Suite 27) tied to the phone number used here. Used the BBB Sherman Ave address as primary and flagged the conflict. Reported HomeAdvisor Super Service Award is a self-reported/platform badge, not independently verified.", "desc": "Roofing and construction contractor serving Coeur d'Alene and Post Falls, offering roof installation/repair and skylight work.", "rank": 1, "groupSize": 8, "id": "pf9"}, {"category": "Roofing", "name": "D G Contracting, LLC", "phone": "(509) 209-1894", "website": "dgcontractingspokanellc.com", "address": "4515 E La Dolce Rd, Colbert, WA 99005 (serves Spokane, Coeur d'Alene, and surrounding areas)", "zip": "99005", "rating": {"value": 4.9, "count": 73}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.DGContractingLLC.52660401.html"}, {"type": "listing", "url": "https://www.buildzoom.com/contractor/dg-contracting-llc"}, {"type": "listing", "url": "https://www.zoominfo.com/c/dg-contracting/1226839214"}], "note": "Based just across the state line in Colbert, WA (north of Spokane), but its own listings explicitly describe serving Coeur d'Alene and the surrounding area, meeting the cross-border allowance.", "desc": "Roofing contractor based near Spokane, WA that serves the Spokane and Coeur d'Alene/Kootenai County market.", "rank": 2, "groupSize": 8, "id": "pf10"}, {"category": "Roofing", "name": "Keep It Simple Roofing & Construction", "phone": null, "website": null, "address": "Serves Coeur d'Alene, ID (no public street address found)", "zip": null, "rating": {"value": 4.8, "count": 21}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/coeur-dalene/keep-it-simple-roofing-construction-reviews-1.htm"}], "note": "Review count is moderate (21); no phone or street address could be confirmed from available sources.", "desc": "Roofing and general construction contractor serving the Coeur d'Alene area.", "rank": 3, "groupSize": 8, "id": "pf11"}, {"category": "Roofing", "name": "Apex Roofing, LLC", "phone": null, "website": null, "address": "Serves Coeur d'Alene, ID and surrounding areas (no public street address found)", "zip": null, "rating": {"value": 4.7, "count": 53}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://match.angi.com/rated.ApexRoofingLLC.151414482.html"}], "note": "One listing showed 53 reviews and 'in business since 2017'; another showed 57 reviews and 'since 2018' for the same company \u2014 minor discrepancy likely from snapshot timing, flagged rather than resolved. No phone/address found.", "desc": "Roofing contractor serving Coeur d'Alene, ID and the surrounding Spokane/North Idaho region.", "rank": 4, "groupSize": 8, "id": "pf12"}, {"category": "Roofing", "name": "New Heights Roofing, LLC", "phone": "(208) 758-3161", "website": null, "address": "2785 W Seltice Way, Suite A, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 4.64, "count": 80}, "ratingSource": "ProvenExpert (aggregated score pooling Yelp, Bark, HomeStars, Thumbtack, and other platforms)", "sources": [{"type": "listing", "url": "https://www.provenexpert.com/en-us/new-heights-roofing/"}, {"type": "listing", "url": "https://www.buildzoom.com/contractor/new-heights-roofing-wa"}, {"type": "listing", "url": "https://www.levelset.com/subcontractors/idaho/post-falls/roofers/new-heights-roofing-id/"}], "note": "Phone number conflicts significantly across sources: BuildZoom lists (208) 758-3161, LevelSet lists (855) 766-3278, Cortera lists (208) 559-6442, a Velux locator lists (208) 415-1846, and a company landing page lists (208) 427-9805. Used the BuildZoom number as primary since it was the most directly tied to a business registration record, but this should be reconfirmed before publishing. Some sources also note the company operates out of both Post Falls, ID and Spokane Valley, WA.", "desc": "Roofing contractor based in Post Falls offering residential and commercial roof installation and repair.", "rank": 5, "groupSize": 8, "id": "pf13"}, {"category": "Roofing", "name": "Glacier Property Solutions", "phone": null, "website": null, "address": "Serves Coeur d'Alene, ID (no public street address found)", "zip": null, "rating": {"value": 4.6, "count": 51}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://match.angi.com/rated.GlacierPropertySolution.146420931.html"}], "note": "No phone or address could be confirmed from available sources.", "desc": "Roofing and property services contractor serving the Coeur d'Alene area.", "rank": 6, "groupSize": 8, "id": "pf14"}, {"category": "Roofing", "name": "Point Roofing & Restoration, LLC", "phone": null, "website": null, "address": "300 N Legend Tree Dr, Liberty Lake, WA 99019 (also operates under a Boise, ID corporate BBB profile)", "zip": "99019", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://bbb.org/us/wa/liberty-lake/category/roofing-contractors"}, {"type": "listing", "url": "https://prod.bbb.org/us/id/boise/profile/commercial-roofing/point-roofing-restoration-llc-1296-1000015043/customer-reviews"}], "note": "BBB gives this business an A+ accreditation grade (a letter-grade accreditation rating, not a 1-5 star customer rating), so numeric `rating` is left null rather than converting the letter grade into a star value. A customer review on its Boise-headquartered BBB profile referenced a Coeur d'Alene location, supporting North Idaho service, consistent with the cross-border allowance for Liberty Lake, WA. No phone number was found.", "desc": "Roofing and restoration contractor with a Liberty Lake, WA location serving the Coeur d'Alene/Post Falls area; part of a larger multi-location roofing company headquartered in Boise, ID.", "rank": 7, "groupSize": 8, "id": "pf15"}, {"category": "Roofing", "name": "The Roofing Center, LLC", "phone": null, "website": null, "address": "Coeur d'Alene, ID 83814 (exact street address not confirmed)", "zip": "83814", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://bbb.org/us/id/coeur-d-alene/category/metal-roofing-contractors"}], "note": "Only found as a BBB category listing showing an A+ accreditation grade (letter grade, not a star rating) under Metal Roofing Contractors in Coeur d'Alene; no phone number or confirmed street address was found, so numeric rating is left null.", "desc": "Metal roofing contractor based in Coeur d'Alene, ID.", "rank": 8, "groupSize": 8, "id": "pf16"}, {"category": "HVAC & Furnace", "name": "J.A. Bertsch Heating and Cooling", "phone": "(208) 635-5480", "website": null, "address": "3645 N Government Way, Coeur d'Alene, ID 83815", "zip": "83815", "rating": {"value": 4.9, "count": 2080}, "ratingSource": "Birdeye", "sources": [{"type": "listing", "url": "https://birdeye.com/ja-bertsch-heating-and-cooling-175710298768861"}, {"type": "listing", "url": "https://www.carrier.com/residential/en/us/dealers/id/coeur-d-alene/3645-n-government-way-153444-loc"}, {"type": "listing", "url": "https://business.cdachamber.com/member-directory/Details/j-a-bertsch-heating-cooling-4502367"}], "note": "Phone number conflicts across sources: Coeur d'Alene Chamber of Commerce lists (208) 635-5480 (used here), Carrier's dealer directory lists (208) 635-0414, and a Birdeye staff contact line lists a different number again \u2014 recommend confirming directly. Birdeye review count has shifted between snapshots (2,080 vs. an earlier 1,931), reflecting an actively growing review base rather than a true conflict. Family-owned, founded 2005 by Joel and Kim Bertsch; a local newspaper reported it moved to its current Government Way location in 2019.", "desc": "Family-owned HVAC and electrical company founded in 2005, serving Coeur d'Alene, Post Falls, Hayden, Rathdrum, and Sandpoint with furnace, heat pump, and AC installation/repair; a Carrier Factory Authorized Dealer.", "rank": 1, "groupSize": 7, "id": "pf17"}, {"category": "HVAC & Furnace", "name": "Liberty Heating and Cooling", "phone": "(208) 290-4744", "website": "libertyheatandac.com", "address": "8557 W David St, Rathdrum, ID 83858 (a separate source lists 8138 Montana St, Rathdrum, ID 83858, for the same business \u2014 unresolved conflict)", "zip": "83858", "rating": {"value": 5.0, "count": 101}, "ratingSource": "Google", "sources": [{"type": "listing", "url": "https://business.google.com/v/liberty-heating-and-cooling/02246470335333457561/d971/_"}, {"type": "listing", "url": "https://www.ibegin.com/directory/visit/19111257"}], "note": "Rating is explicitly from the business's own Google Business Profile, so labeled 'Google.' Street address is in conflict between two directory sources (David St vs. Montana St, both in Rathdrum); flagged rather than silently resolved. Owners referenced in reviews as Todd and Lauren.", "desc": "HVAC contractor based in Rathdrum offering furnace, heat pump, ductless mini-split, and air conditioning installation/repair for Rathdrum, Hayden, and the greater Coeur d'Alene area.", "rank": 2, "groupSize": 7, "id": "pf18"}, {"category": "HVAC & Furnace", "name": "Mainstream Electric, Heating, Cooling & Plumbing", "phone": "(208) 777-7766", "website": null, "address": "12822 E Indiana Ave, Spokane Valley, WA 99216 (explicitly serves Post Falls, Coeur d'Alene, and surrounding areas)", "zip": "99216", "rating": {"value": 4.4, "count": 44}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://business.cdachamber.com/member-directory/Details/mainstream-electric-heating-cooling-plumbing-4502370"}, {"type": "listing", "url": "https://angi.com/companylist/us/wa/spokane-valley/mainstream-electric-heating-cooling-plumbing-reviews-1.htm"}], "note": "Based in Spokane Valley, WA but explicitly advertises serving Post Falls and Coeur d'Alene, meeting the cross-border allowance; it is also listed in the Coeur d'Alene Chamber of Commerce directory, indicating an established local presence. HomeAdvisor profile also claims a Super Service Award (self-reported platform badge).", "desc": "Multi-service electrical, HVAC, and plumbing company based in Spokane Valley, WA, serving Post Falls, Coeur d'Alene, and the broader Spokane/North Idaho area.", "rank": 3, "groupSize": 7, "id": "pf19"}, {"category": "HVAC & Furnace", "name": "Comfort Heating, Cooling & Electrical", "phone": "(208) 263-9057", "website": null, "address": "3620 E Covington Ave, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 4.5, "count": 19}, "ratingSource": "Yelp", "sources": [{"type": "listing", "url": "https://startpage.mapquest.com/us/idaho/comfort-heating-and-air-375948415"}, {"type": "listing", "url": "https://directory.yext.com/en/comfort-heating-cooling-electrical-plumbing-369387407"}, {"type": "listing", "url": "https://match.angi.com/rated.JTWEnterprisesLLC.135037641.html"}], "note": "Significant rating conflicts across sources: a Yext directory page claims 4.9 from 1,121 reviews and a Voolt listing claims 4.9 from 1,404 reviews, both without a clearly identified underlying review platform; a HomeAdvisor profile claims '5.0 overall' with no review count; Mapquest's Yelp-sourced figure (4.5 from 19 reviews) was the only one tied to a named, checkable platform with a concrete count, so it was used here, but the much larger claimed figures should be treated with caution. Phone number also varies by source. In business since 1993 per several listings; name also appears as 'Comfort Heating, Cooling, Electrical & Plumbing' and 'Comfort Heating and Air' across directories.", "desc": "Long-running (since 1993) heating, cooling, and electrical company based in Post Falls, offering furnace and AC installation, repair, and electrical services.", "rank": 4, "groupSize": 7, "id": "pf20"}, {"category": "HVAC & Furnace", "name": "Advanced Heating and Air Conditioning", "phone": null, "website": null, "address": "Serves Hayden, ID (no public street address found)", "zip": null, "rating": {"value": 5.0, "count": 7}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/hayden/advanced-heating-and-air-cond-reviews-4884175.htm"}], "note": "Only 7 reviews behind the perfect score \u2014 a small sample, so ranked below larger-sample competitors despite the top rating value. No phone/address confirmed.", "desc": "HVAC contractor based in Hayden, ID offering furnace and AC repair/installation.", "rank": 5, "groupSize": 7, "id": "pf21"}, {"category": "HVAC & Furnace", "name": "Andy's Heating and Cooling and Stove Shoppe", "phone": null, "website": null, "address": "7800 N Government Way, Coeur d'Alene, ID 83815", "zip": "83815", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://www.carrier.com/us/en/residential/dealers/id/coeur-d-alene/7800-n-government-way-3226-loc"}, {"type": "listing", "url": "https://www.experience.com/reviews/andys-22662642"}], "note": "An Experience.com profile shows a large volume of customer reviews (861) with overwhelmingly positive snippets (naming technicians Tim and Drew favorably), but the profile is marked 'unclaimed' and no overall star average was visible in available results, so rating is left null rather than estimated. No phone number found; address is from Carrier's dealer locator.", "desc": "Carrier Factory Authorized HVAC dealer in Coeur d'Alene offering furnace, heat pump, and air conditioner installation, repair, and maintenance, plus a wood/gas stove retail shop.", "rank": 6, "groupSize": 7, "id": "pf22"}, {"category": "HVAC & Furnace", "name": "Building Comfort, LLC", "phone": null, "website": null, "address": "PO Box 2793, Post Falls, ID 83877 (mailing address; no public street address found)", "zip": "83877", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/post-falls/building-comfort-llc-reviews-4899079.htm"}], "note": "Angi's listing shows an overall rating described as '5 out of 5' with 5.0 sub-scores for quality and value, but no review count was visible in available results, so the numeric rating is left null rather than reported without a count behind it (per sourcing rules).", "desc": "HVAC installation and service company based in Post Falls, offering heating and air conditioning equipment installation and service during standard business hours (no emergency service per its own listing).", "rank": 7, "groupSize": 7, "id": "pf23"}, {"category": "Electrical", "name": "Reliable Electric", "phone": "(208) 772-2490", "website": "http://reliableelectricid.com", "address": "10118 N Taryne St, Hayden, ID 83835", "zip": "83835", "rating": {"value": 4.7, "count": 32}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/hayden/reliable-electric-reviews-4884640.htm"}, {"type": "listing", "url": "https://local.yahoo.com/info-19866931"}, {"type": "listing", "url": "https://levelset.com/subcontractors/idaho/hayden/electricians/reliable-electric-id"}], "note": "Address conflicts across sources: a Voolt aggregator listing gives a different address that appears to mix in an unrelated Olympia, WA address. The Taryne Street address and phone are corroborated by two independent directories (Yahoo Local, LevelSet) and are treated as authoritative here.", "desc": "Residential electrical contractor based in Hayden serving the greater Coeur d'Alene/Post Falls area, offering panel upgrades, wiring, and general electrical repair.", "rank": 1, "groupSize": 7, "id": "pf24"}, {"category": "Electrical", "name": "Scotty's Electric Company", "phone": "(208) 659-0391", "website": null, "address": "Service area: Post Falls, Hayden, and Rathdrum, ID (no public street address found)", "zip": null, "rating": {"value": 4.5, "count": 117}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://www.angi.com/companylist/us/id/post-falls/electrical.htm"}, {"type": "listing", "url": "https://angi.com/companylist/us/id/hayden/scottys-electric-company-reviews-1.htm"}, {"type": "search", "url": "https://www.promptloop.com/directory/spokane-99201-electricians"}], "note": "Phone number sourced from a third-party aggregator and not independently confirmed via the company's own site. No verified street address found; appears to operate as a service-area business rather than a storefront.", "desc": "Electrical contractor serving Post Falls and the greater Kootenai County area; in business since 1998 per HomeAdvisor.", "rank": 2, "groupSize": 7, "id": "pf25"}, {"category": "Electrical", "name": "Resurrection Electric", "phone": null, "website": "http://resurrection-electric.com", "address": "4451 W Seltice Way #2, Coeur d'Alene, ID 83814", "zip": "83814", "rating": {"value": 5.0, "count": 10}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/coeur-dalene/resurrection-electric-reviews-1.htm"}, {"type": "listing", "url": "https://www.homeadvisor.com/rated.ResurrectionElectric.143030779.html"}], "note": "In business since 2023 per HomeAdvisor. Listings conflict on whether it offers emergency service; unresolved. No phone number found in available listings.", "desc": "Residential and commercial electrical contractor in Coeur d'Alene offering wiring, panel, and repair services; described as veteran owned & operated on its Angi profile.", "rank": 3, "groupSize": 7, "id": "pf26"}, {"category": "Electrical", "name": "Rady's Electrical LLC", "phone": "(208) 659-0212", "website": null, "address": "11630 N Summit Loop, Hauser, ID 83854", "zip": "83854", "rating": {"value": 4.9, "count": 7}, "ratingSource": "Yext", "sources": [{"type": "listing", "url": "https://directory.yext.com/en/rady-s-electrical-llc-2653211841"}, {"type": "listing", "url": "https://naicslist.com/company-profile/radys-electrical-llc-post-falls-id-83854"}, {"type": "listing", "url": "https://www.bbb.org/us/id/hauser/category/electrician"}], "note": "A separate MapQuest listing for 'Rady's Electric' may be the same business operating under a slightly different name, but this could not be confirmed.", "desc": "Residential and commercial electrical contractor based in Hauser, serving the Post Falls/Kootenai County area.", "rank": 4, "groupSize": 7, "id": "pf27"}, {"category": "Electrical", "name": "Glacier Bay Electric, LLC", "phone": null, "website": null, "address": "Service area: Post Falls and Hayden, ID (no confirmed street address)", "zip": null, "rating": {"value": 4.5, "count": 20}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/hayden/glacier-bay-electric-llc-reviews-1.htm"}], "note": "Owner Roy Woodrum reported 34+ years of electrical experience per Angi; in business since 2015. No phone number or confirmed street address found in available listings.", "desc": "Electrical contractor serving Post Falls and Hayden, Idaho, offering free estimates on residential electrical work.", "rank": 5, "groupSize": 7, "id": "pf28"}, {"category": "Electrical", "name": "North Idaho Electrical", "phone": null, "website": null, "address": "Service area: Coeur d'Alene and Kootenai County, ID (no confirmed street address)", "zip": null, "rating": {"value": 5.0, "count": 5}, "ratingSource": "Thumbtack", "sources": [{"type": "listing", "url": "https://www.thumbtack.com/id/coeur-d-alene/circuit-breaker-companies/north-idaho-electrical/service/578118022772563977"}], "note": "Small review sample (5 reviews). Some reviews on its Thumbtack profile are noted as imported from Google, but there is no confirmed standalone Google rating for this business.", "desc": "Licensed electrical contractor providing code-compliant residential and small-business electrical work throughout Coeur d'Alene and Kootenai County.", "rank": 6, "groupSize": 7, "id": "pf29"}, {"category": "Electrical", "name": "E & E Electric LLC", "phone": null, "website": null, "address": "Post Falls, ID (service area; no confirmed street address)", "zip": null, "rating": {"value": 5.0, "count": 2}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.EEElectric.141446150.html"}, {"type": "listing", "url": "https://angi.com/companylist/us/id/post-falls/e-e-electric-llc-reviews-1.htm"}], "note": "Perfect rating is based on only two visible reviews, so despite the 5.0 score it is ranked last among these businesses given the very small sample size.", "desc": "Electrical contractor serving Post Falls, Idaho, with weekday service hours and free project estimates.", "rank": 7, "groupSize": 7, "id": "pf30"}, {"category": "Plumbing", "name": "A River City Plumbing Service", "phone": "(208) 659-6565", "website": "http://arivercityplumbingservice.com", "address": "5425 E Poleline Ave, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 4.9, "count": 458}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.buildzoom.com/contractor/a-river-city-plumbing-service"}, {"type": "listing", "url": "https://www.homeadvisor.com/rated.ARiverCityPlumbing.111187769.html"}, {"type": "search", "url": "https://www.promptloop.com/directory/spokane-99201-plumbing-contractors"}], "note": "Street address conflicts across directories: BuildZoom lists a different address while another aggregator lists this one with the same phone number, and a BBB snippet shows a PO Box mailing address. The Poleline Ave address paired with the consistently-repeated phone number is used here; confirm before relying on it.", "desc": "Full-service residential and commercial plumbing company in Post Falls operating 24 hours, with an owner reporting over 23 years of experience.", "rank": 1, "groupSize": 7, "id": "pf31"}, {"category": "Plumbing", "name": "Ridgeline Plumbing And Rooter LLC", "phone": null, "website": "https://ridgelineplumbingandrooter.com", "address": "6191 W Irish Cir, Rathdrum, ID 83858", "zip": "83858", "rating": {"value": 5.0, "count": 113}, "ratingSource": "Trustindex", "sources": [{"type": "listing", "url": "https://www.trustindex.io/reviews/ridgelineplumbingandrooter.com/fi"}, {"type": "listing", "url": "https://contractorfinder.bradfordwhite.com/contractors/ridgeline-plumbing-and-rooter-48873-rathdrum-id"}], "note": "The company's own marketing claims it was 'voted Best Plumbing Company in North Idaho for 2025' \u2014 a self-reported claim, not an independently verified award. No phone number found in available listings.", "desc": "Residential and commercial plumbing company based in Rathdrum, serving the greater Coeur d'Alene/Kootenai County area.", "rank": 2, "groupSize": 7, "id": "pf32"}, {"category": "Plumbing", "name": "My Guy Plumbing & Service, Inc.", "phone": null, "website": null, "address": "Post Falls, ID (service area; no confirmed street address)", "zip": null, "rating": {"value": 4.9, "count": 38}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.MyGuyPlumbing.53534756.html"}, {"type": "listing", "url": "https://match.angi.com/rated.MyGuyPlumbing.53534756.html"}], "note": "BBB lists this business as A+ accredited. Individual reviews visible on the HomeAdvisor page are all 5.0 but dated 2016-2019. Not to be confused with an unrelated national chain of a similar name.", "desc": "Plumbing company serving Post Falls and the Coeur d'Alene area.", "rank": 3, "groupSize": 7, "id": "pf33"}, {"category": "Plumbing", "name": "Method Plumbing & Drains LLC", "phone": null, "website": null, "address": "Post Falls, ID (service area; no confirmed street address)", "zip": null, "rating": {"value": 5.0, "count": 11}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://thumbtack.com/id/post-falls/water-heater-installation/method-plumbing/service/496283146135617542"}, {"type": "listing", "url": "https://www.bbb.org/us/id/post-falls/category/plumber"}], "note": "In business since 2021; small review sample (11 reviews). A BBB listing snippet placed a street address near this business's entry, but it could not be confirmed as Method's own address, so it is omitted.", "desc": "Full-service residential and commercial plumbing and drain repair/installation company serving the Coeur d'Alene/Post Falls area.", "rank": 4, "groupSize": 7, "id": "pf34"}, {"category": "Plumbing", "name": "Providence Plumbing", "phone": null, "website": null, "address": "Rathdrum, ID (service area; no confirmed street address)", "zip": null, "rating": {"value": 5.0, "count": 11}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/rathdrum/providence-plumbing-reviews-9107300.htm"}], "note": "Based in Rathdrum, just outside Post Falls proper, but serves the Kootenai County area. Small review sample (11 reviews), tied with Method Plumbing & Drains; ordered after it somewhat arbitrarily given otherwise-identical rating/count.", "desc": "Plumbing company based in Rathdrum offering residential plumbing repair and installation to the Kootenai County area.", "rank": 5, "groupSize": 7, "id": "pf35"}, {"category": "Plumbing", "name": "Mr. Rooter Plumbing of Coeur d'Alene", "phone": "(208) 668-0007", "website": "https://www.mrrooter.com/cda/", "address": "Coeur d'Alene, ID (service area within Kootenai County; no public street address found)", "zip": null, "rating": null, "ratingSource": null, "sources": [{"type": "website", "url": "https://www.mrrooter.com/cda/"}], "note": "The company's own website claims a total of 538 five-star reviews, but this is a self-reported figure on its own site, not an independent review platform aggregate, so no rating value is listed here. No independent Google, Yelp, or BBB star rating was found in available sources; BBB shows it as an A+ accredited business (not a star rating).", "desc": "Locally owned franchise location offering 24/7 emergency plumbing, drain cleaning, sewer, and commercial plumbing services in Coeur d'Alene and Kootenai County.", "rank": 6, "groupSize": 7, "id": "pf36"}, {"category": "Plumbing", "name": "TVG Plumbing & Inspections LLC", "phone": "(208) 770-0555", "website": null, "address": "PO Box 249, Post Falls, ID 83877", "zip": "83877", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://bbb.org/us/id/post-falls/category/plumber"}], "note": "BBB rating conflicts across pages \u2014 one BBB category page shows A+, another shows A- for this same business; no independent star rating (Google/Yelp/Angi) was found. Business is listed with a PO Box rather than a street address.", "desc": "Plumbing and inspection company serving a roughly 200-mile radius around Coeur d'Alene, Idaho.", "rank": 7, "groupSize": 7, "id": "pf37"}, {"category": "Handyman", "name": "Choice Marketing, Corp.", "phone": null, "website": null, "address": "Post Falls, ID (service area; no confirmed street address)", "zip": null, "rating": {"value": 4.9, "count": 65}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.americanassetmanagement.71721054.html"}], "note": "In business since 2007; largest review sample among the local handyman listings found. No phone number or address found in available listings. Business name is generic, so confirm identity before contacting.", "desc": "Handyman service in Post Falls offering smart home installation, small-project handyman work, and interior door installation, among other services.", "rank": 1, "groupSize": 7, "id": "pf38"}, {"category": "Handyman", "name": "TruBlue of North Idaho", "phone": "(208) 504-2581", "website": "https://trubluehousecare.com/north-idaho", "address": "Coeur d'Alene, ID (service area covering Coeur d'Alene, Post Falls, Hayden, Rathdrum, and Athol; no public street address found)", "zip": null, "rating": {"value": 4.9, "count": 22}, "ratingSource": "Thumbtack", "sources": [{"type": "listing", "url": "https://www.thumbtack.com/id/coeur-d-alene/handyman/trublue-north-idaho/service/431297129071173635"}, {"type": "search", "url": "https://www.prweb.com/releases/the-espinoza-family-brings-focus-on-the-customer-experience-to-new-trublue-franchise-in-north-idaho-854594113.html"}], "note": "BBB lists the business as A+ accredited (not a star rating). Phone number is sourced from a 2021 franchise-opening press release and should be confirmed as current before use.", "desc": "TruBlue total house care franchise offering handyman services, home maintenance, and senior-focused home safety work across North Idaho.", "rank": 2, "groupSize": 7, "id": "pf39"}, {"category": "Handyman", "name": "Top Shelf Handyman Pros", "phone": "(208) 428-5105", "website": null, "address": "405 N Greensferry Rd Unit 25, Post Falls, ID 83877", "zip": "83877", "rating": {"value": 5.0, "count": 27}, "ratingSource": "Voolt", "sources": [{"type": "listing", "url": "https://repairhit.com/biz/top-shelf-handyman-pros"}, {"type": "listing", "url": "https://voolt.pro/idaho/post-falls/home-construction/top-shelf-handyman-pros"}], "note": "Review count conflicts across directories: RepairHit shows 5.0 from 3 reviews while Voolt shows 5.0 from 27 reviews; both listings are marked unclaimed/unverified, so treat either figure cautiously. The business self-reports being fully insured and offering certified backflow testing \u2014 unverified self-reported claims.", "desc": "Handyman business serving Coeur d'Alene, Post Falls, and Hayden Lake, Idaho, as well as parts of eastern Spokane County, WA.", "rank": 3, "groupSize": 7, "id": "pf40"}, {"category": "Handyman", "name": "HomeTown Hero, LLC", "phone": null, "website": null, "address": "Kootenai County, ID (service area; no public street address found)", "zip": null, "rating": {"value": 5.0, "count": 14}, "ratingSource": "Google", "sources": [{"type": "listing", "url": "https://business.google.com/v/hometown-hero-llc/012694812648178529766/61c8/_/rev"}], "note": "This is an explicitly verified Google Business Profile listing, so the rating is attributed to Google. No phone number, street address, or website could be confirmed from available search results.", "desc": "Handyman and property maintenance business serving the Kootenai County area.", "rank": 4, "groupSize": 7, "id": "pf41"}, {"category": "Handyman", "name": "Northwest Home Repair and Inspections, LLC", "phone": null, "website": null, "address": "510 S Clearwater Loop, Suite 100, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 5.0, "count": 14}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://match.angi.com/rated.NorthwestHomeRepairand.125129452.html"}, {"type": "listing", "url": "https://angi.com/companylist/us/id/post-falls/northwest-home-repair-and-inspections-llc-reviews-1.htm"}], "note": "Address conflicts with a separate BBB listing showing a Rathdrum address; the Post Falls address from Angi is used here. The 5.0 figure reflects an Angi 'responsiveness' sub-score rather than a clearly-labeled single overall star rating, so treat it as approximate.", "desc": "Home repair and handyman company that also offers home inspection services in the Post Falls area.", "rank": 5, "groupSize": 7, "id": "pf42"}, {"category": "Handyman", "name": "Equity Builders of Columbia Basin", "phone": null, "website": "http://equitybuilderswa.com", "address": "1506 E Twistwood, Hayden Lake, ID 83835", "zip": "83835", "rating": {"value": 4.67, "count": 18}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/hayden-lake/equity-builders-of-columbia-basin-reviews-8453561.htm"}], "note": "Primarily operates as a general contractor; handyman work is one line of its broader service offering (also homebuilding, painting, flooring). No phone number found in available listings.", "desc": "General contracting company based in Hayden Lake offering handyman services alongside home building, painting, and flooring work.", "rank": 6, "groupSize": 7, "id": "pf43"}, {"category": "Handyman", "name": "Swan Beach Enterprises LLC", "phone": null, "website": null, "address": "Coeur d'Alene / Hayden, ID (service area; BBB listing details are inconsistent and no single confirmed street address was found)", "zip": null, "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://bbb.org/us/id/coeur-d-alene/category/general-contractor"}], "note": "BBB lists an A rating (a complaint-handling grade, not a star rating) for residential and commercial renovation/handyman work. Available BBB snippets were jumbled/ambiguous on address and phone; an 'other phone' tied to the owner is not clearly labeled as the business line, so it is omitted here.", "desc": "Renovation and remodeling company serving Coeur d'Alene, Post Falls, and Hayden, Idaho, with handyman services among its offerings.", "rank": 7, "groupSize": 7, "id": "pf44"}, {"category": "Windows & Doors", "name": "Renewal by Andersen of Eastern Washington", "phone": "509-960-5052", "website": "https://www.renewalbyandersen.com/locations/eastern-washington/spokane", "address": "10914 E. Montgomery Dr, Spokane Valley, WA 99206", "zip": "99206", "rating": {"value": 4.8, "count": 3887}, "ratingSource": "company website", "sources": [{"type": "website", "url": "https://www.renewalbyandersen.com/locations/eastern-washington/spokane"}, {"type": "website", "url": "https://www.renewalbyandersen.com/locations/eastern-washington"}, {"type": "listing", "url": "https://www.buildzoom.com/contractor/renewal-by-andersen-replacement-windows-id"}], "note": "This is a Spokane Valley, WA showroom whose territory page explicitly covers Eastern Washington and North Idaho. The 4.8 rating/review count is shown on the company's own site and appears to aggregate multiple review platforms (snapshots ranged 3,493-4,147 reviews), not a single independently verifiable source, so it is labeled 'company website' rather than Google. BuildZoom separately lists a Coeur d'Alene address with no reviews; could not be independently confirmed as current.", "desc": "National window and door replacement brand (an Andersen Corporation company) serving the Spokane/Coeur d'Alene/North Idaho market from its Spokane Valley showroom, offering custom vinyl-clad wood windows and patio/entry doors.", "rank": 1, "groupSize": 8, "id": "pf45"}, {"category": "Windows & Doors", "name": "Overhead Door Company Spokane-Coeur d'Alene", "phone": null, "website": null, "address": "420 E 5th Ave, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 4.89, "count": 45}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/post-falls/overhead-door-company-spokane-coeur-d'alene-reviews-2356179.htm"}, {"type": "listing", "url": "https://repairhit.com/biz/overhead-door-company-of-spokane-coeur-dalene"}], "note": "Primarily a garage door sales/service/installation business (not whole-home window/entry-door replacement), but it is a real, Post-Falls-addressed 'doors' company, so included here. Most visible reviews date 2017-2020, so recency is uncertain. No official company website or Google rating was found independently.", "desc": "Garage door dealer serving Kootenai County from a Post Falls address, offering sales, installation, repair and maintenance of residential and commercial garage doors, openers and accessories.", "rank": 2, "groupSize": 8, "id": "pf46"}, {"category": "Windows & Doors", "name": "DaBella (Spokane/Liberty Lake)", "phone": null, "website": null, "address": "23502 East Knox Avenue, Liberty Lake, WA 99019", "zip": "99019", "rating": {"value": 4.4, "count": 114}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.ReveExteriorsLLC.44053231.html"}, {"type": "listing", "url": "https://angi.com/companylist/us/wa/liberty-lake/dabella--spokane-reviews-8716886.htm"}, {"type": "listing", "url": "https://birdeye.com/dabella-170742428979924"}], "note": "Just across the state line in Liberty Lake, WA but serves the Spokane/North Idaho region including windows (also roofing/siding). Ratings conflict sharply by platform/snapshot across HomeAdvisor, Angi, and Birdeye. HomeAdvisor's figure is used as the most stable; recent reviews are mixed, with some complaints about product quality and warranty service alongside praise for the sales process.", "desc": "Large regional home-exteriors company (windows, roofing, siding, doors) operating out of Liberty Lake, WA and serving the greater Spokane/Coeur d'Alene/North Idaho area.", "rank": 3, "groupSize": 8, "id": "pf47"}, {"category": "Windows & Doors", "name": "Fireside Windows, LLC", "phone": null, "website": null, "address": "Service area: Post Falls, ID and surrounding area (based near Kellogg, ID)", "zip": null, "rating": {"value": 4.9, "count": 10}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://match.angi.com/rated.pteranodonimagescom.92927965.html"}, {"type": "listing", "url": "https://www.homeadvisor.com/rated.pteranodonimagescom.92927965.html"}], "note": "In business since about 2020. Angi's listing says it serves Post Falls and surrounding areas, while HomeAdvisor's version describes it as based near Kellogg, ID (30-40 miles east), so treat the exact base of operations as uncertain. Only 10 reviews. No phone, address, or website could be confirmed.", "desc": "Small window and siding replacement contractor advertising service to Post Falls, ID and the surrounding region.", "rank": 4, "groupSize": 8, "id": "pf48"}, {"category": "Windows & Doors", "name": "Modern Glass Company", "phone": "(208) 765-1644", "website": "https://modern-glass.com", "address": "3727 W. Industrial Loop, Coeur d'Alene, ID 83815", "zip": "83815", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://www.milgard.com/dealer-profile/idaho/coeur-dalene/modern-glass-co"}, {"type": "listing", "url": "https://angi.com/companylist/us/id/coeur-d-alene/modern-glass-company-reviews-2349277.htm"}, {"type": "listing", "url": "https://startpage.mapquest.com/us/idaho/modern-glass-company-10235614"}], "note": "Family-owned glazing business operating since 1947. Rating is set to null because the available figures conflict and lack reliable review counts across Angi/Yelp/EcoWatch. No Google Business rating could be confirmed.", "desc": "Long-established (since 1947) family-owned glass and glazing company in Coeur d'Alene offering windows, skylights, doors, glass showers, mirrors and egress windows.", "rank": 5, "groupSize": 8, "id": "pf49"}, {"category": "Windows & Doors", "name": "Window World of Spokane (serving Coeur d'Alene/Post Falls)", "phone": "208-664-2032", "website": null, "address": "2623 Seltice Way, Coeur d'Alene, ID 83814", "zip": "83814", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://governmentbidders.com/government-bidders/contractor-5016544-WINDOW-WORLD-OF-SPOKAN.htm"}, {"type": "listing", "url": "https://www.houzz.com/professionals/window-sales-and-installation/aandl-homes-window-world-pfvwus-pf~665179840"}, {"type": "search", "url": "https://www.ecowatch.com/windows/replacement/id/post-falls"}], "note": "National window franchise; the local operator appears in directories under two different entity names at the same phone number, so the entity name is unsettled. EcoWatch's roundup claims 'hundreds of positive reviews' generally but cites no platform or number, so no rating/count is reported here.", "desc": "Local franchise of the national Window World brand, offering vinyl replacement windows and doors to the Coeur d'Alene/Post Falls/Spokane area.", "rank": 6, "groupSize": 8, "id": "pf50"}, {"category": "Windows & Doors", "name": "Inland Window Replacement", "phone": "(208) 518-0482", "website": null, "address": "3810 S Bonnell Rd, Coeur d'Alene, ID 83814", "zip": "83814", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://www.buildzoom.com/contractor/inland-window-replacement-coeur-dalene"}, {"type": "listing", "url": "https://clutch.co/profile/inland-window-replacement-coeur-dalene-0"}], "note": "Describes itself as serving Northern Idaho and Eastern Washington since 1999. BuildZoom and Clutch both show no customer reviews on file, so rating/source are null. A separate page repeats the same phone number but looks like an unofficial/aggregator page rather than the company's real site, so no website is listed.", "desc": "Window and door replacement contractor based in Coeur d'Alene, describing itself as serving Northern Idaho and Eastern Washington homes since 1999.", "rank": 7, "groupSize": 8, "id": "pf51"}, {"category": "Windows & Doors", "name": "Coeur d'Alene Window Company, LLC", "phone": null, "website": null, "address": "3800 N. Sullivan Rd, Bldg. 18i, Spokane Valley, WA 99216", "zip": "99216", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://www.jlconline.com/manufacturer/coeur-dalene-window-co/"}, {"type": "listing", "url": "https://prod.bbb.org/us/wa/spokane/profile/windows/coeur-dalene-window-company-llc-1296-1000027831/complaints"}, {"type": "listing", "url": "https://www.thisoldhouse.com/near-me/idaho/coeur-dalene/window-replacement"}], "note": "Despite the name, its manufacturer listing places the company in Spokane Valley, WA (a division of McVay Brothers). The BBB profile is NOT accredited and shows at least one unresolved complaint about an order running roughly 8 weeks past its promised delivery date. Included only because it repeatedly surfaces as a 'Coeur d'Alene' window brand serving the area; verify current standing before recommending.", "desc": "Window manufacturer/replacement company marketed under the 'Coeur d'Alene Window Co.' name but apparently based in Spokane Valley, WA; not BBB-accredited and has at least one unresolved delivery-delay complaint on file.", "rank": 8, "groupSize": 8, "id": "pf52"}, {"category": "Painting", "name": "James Painting LLC", "phone": null, "website": null, "address": "Service area: Post Falls, ID", "zip": "83854", "rating": {"value": 5.0, "count": 84}, "ratingSource": "Google", "sources": [{"type": "listing", "url": "https://business.google.com/v/james-painting-llc/01188754547515292694/0e88/_"}, {"type": "listing", "url": "https://bbb.org/us/id/post-falls/category/painting-contractors"}], "note": "The Google Business Profile for this listing is shown under two names (James Painting LLC / Mitchell Brothers Painting), so confirm which name is currently in use before contacting. No street address or phone number could be independently confirmed beyond the BBB service-area listing.", "desc": "Residential painting contractor serving the Post Falls area, with reviewers describing the owner as responsive and the work as high quality.", "rank": 1, "groupSize": 6, "id": "pf53"}, {"category": "Painting", "name": "GB Painting LLC", "phone": "(208) 277-6502", "website": null, "address": "525 W Link Ln #101, Coeur d'Alene, ID 83815", "zip": "83815", "rating": {"value": 4.7, "count": 29}, "ratingSource": "Birdeye", "sources": [{"type": "listing", "url": "https://reviews.birdeye.com/gb-painting-167022715655527"}, {"type": "listing", "url": "https://bbb.org/us/id/post-falls/category/painting-contractors"}], "note": "Address conflict: Birdeye lists a Coeur d'Alene address while a BBB listing instead shows a Post Falls address. BBB shows this business with an A+ rating (a BBB letter grade, not a verified license/insurance claim). Company states it serves Coeur d'Alene, Post Falls, Hayden and Sandpoint, ID.", "desc": "Residential and commercial painting contractor based in the Coeur d'Alene/Post Falls area, BBB-listed with an A+ rating and serving North Idaho communities including Hayden and Sandpoint.", "rank": 2, "groupSize": 6, "id": "pf54"}, {"category": "Painting", "name": "Best Painting Company (Coeur d'Alene | Post Falls | Spokane)", "phone": null, "website": null, "address": "1142 N 5th St, Coeur d'Alene, ID 83814", "zip": "83814", "rating": {"value": 5.0, "count": 22}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/cda/best-painting-company-%7C-coeur-d%27alene-%7C-post-falls-%7C-spokane-reviews-10803796.htm"}, {"type": "listing", "url": "https://angi.com/companylist/us/id/coeur-d-alene/best-painting-companycoeur-dalenepost-falls-spokan-reviews-1.htm"}], "note": "Ratings conflict across what appear to be duplicate/overlapping listings for the same or a similarly-named business: one shows 5.0 from 22 reviews, another shows 4.25 from only 5, and yet another shows 4.2 overall. The 5.0/22 figure is used as the primary rating but treat it cautiously given these overlaps. In business since roughly 2016 per one listing.", "desc": "Painting contractor advertising interior, exterior and stucco painting services across Coeur d'Alene, Post Falls and the Spokane area.", "rank": 3, "groupSize": 6, "id": "pf55"}, {"category": "Painting", "name": "Five Star Painting of Coeur d'Alene", "phone": null, "website": "https://www.fivestarpainting.com/coeur-dalene", "address": "1424 East Sherman Avenue, Coeur d'Alene, ID 83814", "zip": "83814", "rating": {"value": 4.8, "count": 7}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.FiveStarPainting.39833411.html"}, {"type": "website", "url": "https://www.fivestarpainting.com/coeur-dalene"}, {"type": "listing", "url": "https://angi.com/companylist/us/id/coeur-d%27alene/five-star-painting-of-coeur-d%27alene%2C-id-reviews-10651908.htm"}], "note": "Significant rating/count conflict across sources: the company's own website claims 4.9/5 from 227 reviews (self-reported, aggregated), Angi shows 5.0 from only 5 reviews, and HomeAdvisor shows 4.77 from 7 reviews. The independently-sourced HomeAdvisor figure is used as the primary rating. The business also operates under the legal name S & R Contracting, LLC dba Five Star Painting of Coeur d'Alene.", "desc": "Local franchise of the national Five Star Painting brand, offering interior/exterior residential and commercial painting in the Coeur d'Alene area.", "rank": 4, "groupSize": 6, "id": "pf56"}, {"category": "Painting", "name": "Elite Painting & Construction", "phone": null, "website": null, "address": "1869 E Seltice Way #248, Post Falls, ID 83854", "zip": "83854", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://bbb.org/us/id/post-falls/category/painting-contractors"}], "note": "BBB lists this business as operated under the name Elite Painting and Construction by the entity Pressure Plus, LLC, serving Kootenai County, ID and Spokane County, WA. BBB reportedly shows an A+ letter grade (not a verified license/insurance claim), but no star rating, review count, or phone number could be confirmed from available sources.", "desc": "Painting contractor (operated under the Pressure Plus, LLC entity) serving Kootenai County, Idaho and Spokane County, Washington.", "rank": 5, "groupSize": 6, "id": "pf57"}, {"category": "Painting", "name": "Panhandle Painting LLC", "phone": null, "website": null, "address": "Service area: Coeur d'Alene, Post Falls and surrounding North Idaho (PO Box listed in Post Falls, ID)", "zip": "83854", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://bbb.org/us/id/post-falls/category/painting-contractors"}], "note": "BBB listing reportedly shows an A+ letter grade (not a verified license/insurance claim) and a Post Falls PO Box; a phone number seen near this entry could not be reliably confirmed as belonging to this business rather than an adjacent listing, so it is omitted. No independent star rating or review count was found.", "desc": "Small painting contractor advertising service to Coeur d'Alene, Idaho and the surrounding area.", "rank": 6, "groupSize": 6, "id": "pf58"}, {"category": "Pressure Washing", "name": "Double Diamond Window Cleaning and Pressure Washing, LLC", "phone": "(208) 214-8838", "website": null, "address": "55 N Cedar St, Suite 111, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 5.0, "count": 316}, "ratingSource": "Google", "sources": [{"type": "listing", "url": "https://lantern.llc/b/double-diamond-window-cleaning-and-pressure-washing-post-falls/book"}, {"type": "listing", "url": "https://www.homeadvisor.com/rated.DoubleDiamondWindow.70645647.html"}, {"type": "listing", "url": "https://prod.bbb.org/us/id/post-falls/profile/window-cleaning/double-diamond-window-cleaning-llc-1296-1000179832/customer-reviews"}], "note": "A booking-site listing explicitly attributes a 5.0-star/316-review figure to Google, used here, but this could not be independently re-verified on Google Maps directly. Other sources show different, smaller figures for what may be the same business: HomeAdvisor shows 4.9 from 24 reviews, and BBB shows only 3 customer reviews. Address also conflicts with a secondary, unofficial-looking listing; the 55 N Cedar St address is used as primary. The phone number comes from a third-party partner listing rather than the company's own site.", "desc": "Post Falls-based window cleaning and pressure washing company serving North Idaho homes and businesses.", "rank": 1, "groupSize": 5, "id": "pf59"}, {"category": "Pressure Washing", "name": "Two Dogs Washing, LLC", "phone": null, "website": null, "address": "Service area: Post Falls and Coeur d'Alene, ID", "zip": "83854", "rating": {"value": 4.8, "count": 30}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.TwoDogsWashing.128556994.html"}, {"type": "listing", "url": "https://match.angi.com/rated.TwoDogsWashing.128556994.html"}], "note": "BBB lists this business as an Accredited Business with an A+ rating (a BBB grade, not a verified license/insurance claim), serving Post Falls and the Coeur d'Alene area. Review count varies slightly by snapshot; 4.8/30 used as the more recent figure. No confirmed phone number or street address was found. In business about 11 years per its profile.", "desc": "Power washing, gutter/downspout cleaning and roof cleaning service operating in the Post Falls/Coeur d'Alene area.", "rank": 2, "groupSize": 5, "id": "pf60"}, {"category": "Pressure Washing", "name": "River City Pressure Washing", "phone": null, "website": null, "address": "1507 East Lakeside Ave, Coeur d'Alene, ID (service area includes Hayden and Post Falls)", "zip": null, "rating": {"value": 5.0, "count": 11}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/coeur-dalene/river-city-pressure-washing-reviews-1.htm"}, {"type": "listing", "url": "https://homeadvisor.com/c.powerwashing.Post_Falls.ID.-14980.html"}], "note": "Angi shows the same 5.0 rating but from only 6 reviews; HomeAdvisor's 11-review figure is used since it's the larger, more recent sample. In business since 2019. Street address was given without a confirmed ZIP code, so ZIP is left null.", "desc": "Residential and commercial pressure washing service, with reviewers citing strong results on patios and driveways, operating in Coeur d'Alene, Hayden and Post Falls.", "rank": 3, "groupSize": 5, "id": "pf61"}, {"category": "Pressure Washing", "name": "Precision Pressure Washing", "phone": null, "website": null, "address": "Service area: Rathdrum, ID and Kootenai County (serves builders, apartment complexes and property managers)", "zip": null, "rating": {"value": 4.9, "count": 14}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.thumbtack.com/id/rathdrum/pressure-washing/precision-pressure-washing/service/466388392129847296"}, {"type": "listing", "url": "https://www.homeadvisor.com/rated.PrecisionPressure.134374539.html"}], "note": "Multiple HomeAdvisor profiles use this name with different ratings, and it's unclear whether they represent the same business or separate companies with the same name; the 4.9/14 figure is used as the clearer of the two. No confirmed phone number or street address.", "desc": "Pressure washing company based in Rathdrum, ID, advertising service to builders, apartment complexes and property managers across Kootenai County.", "rank": 4, "groupSize": 5, "id": "pf62"}, {"category": "Pressure Washing", "name": "Black Diamond Cleaning Co.", "phone": null, "website": "https://black-diamond-cleaning.com", "address": "Service area: Post Falls, Coeur d'Alene, Hayden, Rathdrum, ID and Liberty Lake, WA (based in Post Falls)", "zip": null, "rating": {"value": 4.0, "count": 3}, "ratingSource": "Trustpilot", "sources": [{"type": "listing", "url": "https://www.trustpilot.com/review/black-diamond-cleaning.com"}], "note": "Very small review sample (3 reviews in the last 12 months on Trustpilot), and Trustpilot pages can include company-solicited reviews, so treat this rating as low-confidence. No street address, phone number, or additional independent reviews were found. Ranked last due to the combination of the lowest rating and smallest sample among the pressure washing businesses found.", "desc": "Post Falls-based cleaning company offering gutter cleaning and heavy-duty pressure washing plus window and vehicle detailing, serving Kootenai County, ID and parts of Spokane County, WA.", "rank": 5, "groupSize": 5, "id": "pf63"}, {"category": "Garage Doors", "name": "Overhead Door Company of Spokane-Coeur d'Alene", "phone": "(208) 773-0502", "website": null, "address": "420 E 5th Ave, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 4.89, "count": 45}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/post-falls/overhead-door-company-spokane-coeur-d'alene-reviews-2356179.htm"}, {"type": "listing", "url": "https://bbb.org/us/id/post-falls/category/garage-doors"}], "note": "The 420 E 5th Ave address and (208) 773-0502 phone appear on a BBB listing shared between 'Overhead Door Company of Spokane' and 'Overhead Door, Inc.' at the same address, so the phone number may belong to a related/franchise entity rather than this exact branded listing; could not independently confirm on a company-owned site. Ranked #1 for having the largest verified review count among garage door businesses found (45) combined with a high rating.", "desc": "Franchise location of the regional Overhead Door Company brand serving Post Falls, Coeur d'Alene and Kootenai County with garage door and opener sales, installation, and repair.", "rank": 1, "groupSize": 5, "id": "pf64"}, {"category": "Garage Doors", "name": "Precision Garage Door Service (Spokane/Coeur d'Alene/Post Falls)", "phone": "(208) 714-4978", "website": "https://precisiondoor.net/locations/idaho/spokane/coeur-dalene", "address": "Service area covering Post Falls, Coeur d'Alene, and the greater Spokane region (no single confirmed street address)", "zip": null, "rating": {"value": 4.84, "count": 31}, "ratingSource": "Precision Door Service company website", "sources": [{"type": "website", "url": "https://precisiondoor.net/locations/idaho/spokane/coeur-dalene/reviews"}, {"type": "listing", "url": "https://serviceagent.ai/directory/idaho/post-falls/garage-door/"}], "note": "Ratings conflict significantly across sources: the company's own Coeur d'Alene-area reviews page shows 4.84 from 31 reviews (used here), a Post-Falls-specific page on the same site shows only 4.17 from 6 reviews, and the aggregator ServiceAgent.ai reports 4.9 from 463 reviews pulled from an unclaimed Google listing. Street address is also inconsistent across directories (306 N Spokane St vs 420 E 5th Ave, the latter shared with a different company), so only a service-area description is given.", "desc": "Regional franchise of the national Precision Garage Door brand, offering garage door and opener repair, installation, and sales to the Spokane/Coeur d'Alene/Post Falls market.", "rank": 2, "groupSize": 5, "id": "pf65"}, {"category": "Garage Doors", "name": "Mountain West Door", "phone": null, "website": null, "address": "Service area including Post Falls, ID (business is based in Newport, WA)", "zip": null, "rating": {"value": 5.0, "count": 9}, "ratingSource": "Google", "sources": [{"type": "listing", "url": "https://business.google.com/v/mountain-west-door/03941943974973854853/9047/_"}], "note": "Rating is explicitly a Google Business Profile rating. Self-describes as locally owned/operated for 17+ years; this is a self-reported claim, not independently verified. Small review sample (9) limits confidence relative to higher-volume listings above.", "desc": "Garage door sales and installation company based in Newport, WA that lists Post Falls, ID as part of its North Idaho/Eastern Washington service area.", "rank": 3, "groupSize": 5, "id": "pf66"}, {"category": "Garage Doors", "name": "North Idaho Garage Door LLC", "phone": null, "website": null, "address": "Post Falls, ID (service area per BBB listing)", "zip": null, "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://bbb.org/us/id/post-falls/category/garage-doors"}, {"type": "listing", "url": "https://voolt.pro/idaho/post-falls/home-construction/north-idaho-garage-door/"}], "note": "BBB lists this business with an 'A' rating (BBB's own letter-grade system, not a star rating), serving Post Falls. A third-party aggregator (Voolt) claims a '5/5 (511 reviews)' figure but that page is explicitly marked as an unverified listing, so it was not used as the rating. No street address, phone, or credible star rating with review count could be confirmed, so rating/ratingSource are left null.", "desc": "Locally based garage door company serving Post Falls, described by a directory listing as employee-staffed with no subcontractors used.", "rank": 4, "groupSize": 5, "id": "pf67"}, {"category": "Garage Doors", "name": "Garage Door Center, Inc.", "phone": null, "website": "https://www.clopaydoor.com/dealers/garage-doors-post-falls-id-garage-door-center-inc-gdc", "address": "808 W Mullan Ave Suite A, Post Falls, ID 83854", "zip": "83854", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://www.clopaydoor.com/dealers/garage-doors-abilene-id-spilker-pacific-llc-dba-garage-door-center---post-falls-id"}, {"type": "listing", "url": "https://startpage.mapquest.com/us/idaho/garage-door-center-inc-10240371"}], "note": "A single low-quality aggregator listed a phone number (509-921-2260, a Spokane-area WA number) but it could not be corroborated and the same listing incorrectly marked the business as 'Closed,' which conflicts with its active Clopay dealer status, so phone is left null. No credible star rating/review count was found.", "desc": "Family-owned and operated Clopay Master Authorized Dealer in Post Falls, serving Post Falls, Coeur d'Alene, and the Spokane area with garage doors since 1986.", "rank": 5, "groupSize": 5, "id": "pf68"}, {"category": "Fencing & Decking", "name": "Elite Construction & Remodeling", "phone": null, "website": null, "address": "Serves Coeur d'Alene, ID and surrounding areas (no confirmed street address)", "zip": null, "rating": {"value": 4.7, "count": 97}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/c.Additions-Remodeling.coeur_d alene.ID.-12001.html"}], "note": "HomeAdvisor shows two seemingly related listings with different figures (4.7 from 97 reviews, used here, vs. 4.97 from 77 reviews on a page whose text appeared mixed with an unrelated company, 'OTR Woodworks'); the 4.7/97 figure is used as the more internally consistent one. There is also a same-named but apparently distinct company in Spokane (elite-spokane.com, phone 509-505-6655) \u2014 not to be confused with this Coeur d'Alene-area listing. Offers decking among general remodeling/construction services, not a deck-only specialist.", "desc": "General construction and remodeling contractor serving the Coeur d'Alene area, offering deck/porch building and additions among its remodeling services; in business since 2001 per its directory listing.", "rank": 1, "groupSize": 6, "id": "pf69"}, {"category": "Fencing & Decking", "name": "KI Exteriors", "phone": null, "website": null, "address": "Serves Coeur d'Alene, ID area (no confirmed street address)", "zip": null, "rating": {"value": 5.0, "count": 25}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.KICONSTRUCTIONLLC.119262162.html"}], "note": "Review counts varied slightly between search snippets (25, 26, and 27 reviews across different fetches of what appears to be the same listing); 25-27 range, used 25 as a conservative figure. The HomeAdvisor profile URL references 'KI Construction LLC,' suggesting KI Exteriors may be an operating/trade name of that entity. Reviews seen focus on deck work; fencing scope not independently confirmed.", "desc": "Deck-focused construction company serving the Coeur d'Alene area, in business since 2021 per its directory profile, offering free estimates on deck building and repair.", "rank": 2, "groupSize": 6, "id": "pf70"}, {"category": "Fencing & Decking", "name": "Bugle Construction JMJ, LLC", "phone": "(208) 457-7234", "website": null, "address": "PO Box 220, Post Falls, ID 83877 (mailing address; a BuildZoom listing under the related name 'Bugle Construction' shows a street address of 306 N Spokane St, Post Falls, ID 83854, not confirmed as the same entity)", "zip": "83877", "rating": {"value": 4.3, "count": 81}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.BugleConstructionJMJ.84716752.html"}, {"type": "listing", "url": "https://angi.com/companylist/us/id/post-falls/bugle-construction-jmj-llc-reviews-1.htm"}], "note": "Rating conflicts between platforms: HomeAdvisor shows 4.3 from 81 reviews (used here), while Angi's listing for the same company shows 68 reviews that are described as mostly 5-star. The phone number (208) 457-7234 comes from a BuildZoom page for a similarly named but not confirmed-identical entity ('Bugle Construction'), so treat with some caution. In business since 2013 per directory listing.", "desc": "Deck and porch construction specialist serving the Post Falls/Coeur d'Alene area, offering deck/porch building, repair, and gazebo installation.", "rank": 3, "groupSize": 6, "id": "pf71"}, {"category": "Fencing & Decking", "name": "Idaho Fence Co.", "phone": "(208) 687-2196", "website": null, "address": "2430 W Seltice Way, Post Falls, ID", "zip": "83854", "rating": {"value": 4.85, "count": null}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/post-falls/idaho-fence-reviews-6512933.htm"}, {"type": "listing", "url": "https://www.customerlobby.com/reviews/779/idaho-fence-co"}], "note": "Angi reports a 4.85 rating but the review count was not visible in search snippets, so count is left null. CustomerLobby reviews for this business are mixed: several praise craftsmanship, but others report a sinking fence post, leaning panels, and a complaint about fence placement on a shared property line. A separate Birdeye profile shows 4.1 from 254 reviews, but it could not be confirmed as the same Post Falls business, so it was not used. Two different phone numbers appeared in sources ((208) 687-2196 and an older (208) 773-3781); the more recent BuildZoom listing's number was used.", "desc": "Fence installation company based in Post Falls offering wood, vinyl, and custom gate fencing; customer feedback is mixed between strong craftsmanship praise and some installation-quality complaints.", "rank": 4, "groupSize": 6, "id": "pf72"}, {"category": "Fencing & Decking", "name": "CDN Fence Company", "phone": null, "website": null, "address": "Post Falls, ID (service area; no confirmed street address)", "zip": null, "rating": {"value": 4.8, "count": null}, "ratingSource": "Birdeye", "sources": [{"type": "listing", "url": "https://reviews.birdeye.com/cdn-fence-company-166392326535546"}], "note": "Birdeye profile shows a 4.8 rating but individual review count was not visible in the snippet, so count is left null. No phone number could be found in available sources. Self-described as operating in Idaho and Washington for 'more than two decades' \u2014 a self-reported claim, not independently verified.", "desc": "Fence installation company based in Post Falls offering a variety of fence styles with free estimates, serving both Idaho and Washington sides of the area.", "rank": 5, "groupSize": 6, "id": "pf73"}, {"category": "Fencing & Decking", "name": "Great North Fencing LLC", "phone": "(208) 755-8261", "website": null, "address": "3770 E 1st Ave, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 5.0, "count": 3}, "ratingSource": "Google", "sources": [{"type": "listing", "url": "https://business.google.com/v/great-north-fencing-llc/014611329652495080121/ee4e/_"}, {"type": "listing", "url": "https://www.buildzoom.com/contractor/great-north-fencing-llc"}], "note": "Rating is explicitly from a Google Business Profile. Very small review sample (3), so a perfect score carries low confidence and the business is ranked last despite the top numeric rating, per the instruction to weight by review count. BuildZoom lists an owner name and a Washington contractor license shown as active on that listing (a third-party database claim, not independently verified by this research); phone number corroborated only by that single source.", "desc": "Fencing company based in Post Falls specializing in automated electric gates in addition to standard fence installation and maintenance.", "rank": 6, "groupSize": 6, "id": "pf74"}, {"category": "Snow Removal", "name": "Matterhorn Landscaping (dba Post Falls Sprinklers)", "phone": "(208) 969-2205", "website": null, "address": "1905 E 1st Ave, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 5.0, "count": 12}, "ratingSource": "Google", "sources": [{"type": "listing", "url": "https://business.google.com/v/matterhorn-landscaping/03911521416193894764/c29a/_"}, {"type": "listing", "url": "https://repairhit.com/business/post-falls-sprinklers"}], "note": "Rating is explicitly a Google Business Profile rating. The Google listing URL uses 'matterhorn-landscaping' but the business displays as 'Post Falls Sprinklers'; a related Angi profile under 'Matterhorn Contracting' shows a similar high average, suggesting these may be the same or affiliated operation, but this was not fully confirmed. Primarily a landscaping/sprinkler company; its own listing states it also offers snow plowing and snow removal for the Post Falls area, but no snow-specific customer reviews were found to confirm that side of the business independently. Self-described as 'licensed, insured, and bonded' \u2014 a self-reported claim, not independently verified.", "desc": "Post Falls-based landscaping and sprinkler company that also advertises snow plowing and snow removal services for the Post Falls area.", "rank": 1, "groupSize": 5, "id": "pf75"}, {"category": "Snow Removal", "name": "Mr Plow", "phone": "(208) 209-5877", "website": null, "address": "Hayden, ID 83835", "zip": "83835", "rating": {"value": 4.8, "count": 22}, "ratingSource": "SnowRemovalNation.com (listing aggregator)", "sources": [{"type": "listing", "url": "https://snowremovalnation.pages.dev/snowremovalservice/mr-plow"}, {"type": "listing", "url": "https://www.homeadvisor.com/rated.Mrplow.109250102.html"}], "note": "Rating/count conflict: the aggregator SnowRemovalNation.com shows 4.8 from 22 reviews (used here), while a HomeAdvisor profile for what appears to be the same or a similarly named 'Mr. Plow' shows 4.89 overall from only about 9 reviews, most dated back to December 2020, raising the question of whether this listing reflects current operations. Could not fully confirm both profiles refer to the identical business.", "desc": "Snow plowing service based in the Hayden, ID area (near Coeur d'Alene/Post Falls) offering residential plowing and shoveling.", "rank": 2, "groupSize": 5, "id": "pf76"}, {"category": "Snow Removal", "name": "Dundee Concrete and Landscape", "phone": null, "website": null, "address": "12812 N Chronicle St, Coeur d'Alene, ID", "zip": "83815", "rating": {"value": 4.27, "count": 11}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/coeur-d-alene/snow-removal.htm"}], "note": "HomeAdvisor shows a similar but slightly different figure (4.50 from about 10 reviews) for what appears to be the same company; the Angi figure (4.27/11) was used as the primary number. No phone number could be confirmed from available sources. Self-described as locally owned and operating for over 19 years \u2014 a self-reported claim, not independently verified.", "desc": "Coeur d'Alene-based landscaping, concrete, and excavation company that also offers residential and commercial snow removal in winter months.", "rank": 3, "groupSize": 5, "id": "pf77"}, {"category": "Snow Removal", "name": "Mathis Striping & Snow Plowing, Inc.", "phone": "(509) 994-9461", "website": null, "address": "6619 E Riverside Ave, Spokane Valley, WA 99212", "zip": "99212", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://bbb.org/us/id/coeur-d-alene/category/snow-removal-services"}, {"type": "listing", "url": "https://prod.bbb.org/us/id/rathdrum/category/commercial-snow-removal-service"}], "note": "This is a Spokane Valley, WA business (just across the state line) included per the allowed exception because it appears in BBB's commercial snow removal and parking-lot-maintenance category listings for multiple North Idaho/Kootenai-area towns (Coeur d'Alene, Rathdrum, Hayden), indicating it serves that market, though its own website/service-area statement could not be independently confirmed. BBB shows an 'A+' letter grade (not a star rating) and marks it 'not BBB accredited'; no numeric star rating or review count was found, so rating/ratingSource are left null. Phone number extraction from a jumbled directory snippet, so treat as an inference rather than confirmed.", "desc": "Commercial snow plowing, parking lot maintenance, and asphalt/striping company based in Spokane Valley, WA, appearing in BBB snow-removal listings for several Kootenai County, ID communities.", "rank": 4, "groupSize": 5, "id": "pf78"}, {"category": "Snow Removal", "name": "Chick Factor LLC", "phone": "(208) 819-1575", "website": null, "address": "10825 N Danielle Rd, Hayden, ID (a separate BBB listing shows a PO Box 875, Hayden, ID address for the same name; not reconciled)", "zip": "83835", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://www.buildzoom.com/contractor/chick-factor-llc"}, {"type": "listing", "url": "https://bbb.org/us/id/hayden-lake/category/snow-removal-services"}], "note": "No star rating or review count found anywhere; BuildZoom explicitly states it has received no reviews for this company, and the BBB listing is marked 'not BBB accredited' with no letter grade visible in search results. BuildZoom's license-verification claim cited a Washington state contractor license, not an Idaho one, so no licensing claim is treated as verified here. Two conflicting addresses found (street address vs. PO Box) could not be reconciled from available sources.", "desc": "Hayden, ID-based company offering snow removal alongside dump truck services and seal coating/asphalt maintenance.", "rank": 5, "groupSize": 5, "id": "pf79"}, {"category": "Septic & Well Services", "name": "CDA Septic Pumping", "phone": null, "website": null, "address": "Service area: Coeur d'Alene and surrounding North Idaho communities", "zip": null, "rating": {"value": 5.0, "count": 13}, "ratingSource": "Google", "sources": [{"type": "listing", "url": "https://business.google.com/v/cda-septic-pumping/05713163991983065060/7ce2/_"}, {"type": "website", "url": "https://cdasepticpumping-site.pages.dev/"}], "note": "Rating is explicitly from a Google Business Profile listing. No confirmed street address or phone found in available sources; the only 'website' found is a Cloudflare Pages site whose authenticity could not be confirmed, so it was not listed in the website field. Ranked above Royal Flush despite fewer reviews due to perfect rating and reasonable sample size; this is a judgment call.", "desc": "Locally owned septic tank pumping company serving Coeur d'Alene and surrounding North Idaho; offers routine pumping, seasonal pumping for cabins/second homes, and tank locating.", "rank": 1, "groupSize": 6, "id": "pf80"}, {"category": "Septic & Well Services", "name": "Royal Flush-Septic Service", "phone": null, "website": null, "address": "Service area: Post Falls, ID and surrounding area", "zip": null, "rating": {"value": 4.7, "count": 36}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.RoyalFlushSeptic.50797052.html"}, {"type": "listing", "url": "https://www.mapquest.com/us/idaho/royal-flush-septic-service-356379338"}], "note": "No verified street address or phone number found; several third-party directory sites quoting an 888 number could not be confirmed as belonging to this business, so phone is left null. Self-reports 26 years of experience and free estimates (unverified claims).", "desc": "Septic pumping and service company serving the Post Falls area, advertising emergency service and free estimates.", "rank": 2, "groupSize": 6, "id": "pf81"}, {"category": "Septic & Well Services", "name": "United Crown Pump & Drilling", "phone": "(208) 772-7867", "website": "www.unitedcrown.com", "address": "3125 W Hayden Ave, Hayden, ID 83835", "zip": "83835", "rating": {"value": 5.0, "count": 3}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://angi.com/companylist/us/id/hayden/united-crown-pump-and-drilling-reviews-478783.htm"}], "note": "Phone number conflicts across directories; Yellow Pages also lists (208) 772-3230 for the same address, which could not be resolved. BBB lists an A+ rating (letter grade, not a star rating) and notes the business is not BBB-accredited. Review sample is very small (3), so ranked below higher-volume competitors despite a perfect score.", "desc": "Well drilling, water system, and pump company in Hayden performing residential, commercial, and municipal well drilling and well abandonment work.", "rank": 3, "groupSize": 6, "id": "pf82"}, {"category": "Septic & Well Services", "name": "Sporco LLC", "phone": "(509) 228-9955", "website": null, "address": "PO Box 749, Newman Lake, WA 99025", "zip": "99025", "rating": null, "ratingSource": null, "sources": [{"type": "search", "url": "https://bbb.org/us/id/coeur-d-alene/category/septic-tank-contractors"}], "note": "No numeric star rating found anywhere; BBB lists the company with a letter grade of A+ (not a star rating, so rating/ratingSource left null per sourcing rules). A second BBB listing shows the same company name with a different phone and a Hayden PO Box tied to another business (Advanced Septic & Excavation LLC); that second number/address was not used due to likely conflation. Based in Newman Lake, WA, just northeast of Spokane Valley, and lists Kootenai County, ID as a service area.", "desc": "Septic service company based in Newman Lake, WA that lists Kootenai County, Idaho (including Coeur d'Alene) as part of its service area.", "rank": 4, "groupSize": 6, "id": "pf83"}, {"category": "Septic & Well Services", "name": "Little Stinker Septic Service", "phone": "(208) 772-7562", "website": null, "address": "49866 N Old Highway 95, Rathdrum, ID 83858", "zip": "83858", "rating": null, "ratingSource": null, "sources": [{"type": "listing", "url": "https://www.septic.com/septic-services/idaho/coeur-d-alene/little-stinker-septic-service/"}, {"type": "listing", "url": "https://startpage.mapquest.com/us/idaho/little-stinker-septic-service-10236757"}], "note": "Zip code conflicts across sources: Septic.com lists the same street address under a Coeur d'Alene 83815 zip, while Superpages/MapQuest use a Rathdrum 83858 zip; Rathdrum/83858 was used as the more consistent pairing. Only one review was found (on Superpages), and it was negative, alleging the company had been absorbed by 'Mr. Rooter' and describing the office staff as rude; this claim is unconfirmed. Self-reports 30+ years in business and operating since 1998 (unverified).", "desc": "Long-running, locally operated septic tank pumping company serving North Idaho residential and commercial customers near Rathdrum/Coeur d'Alene.", "rank": 5, "groupSize": 6, "id": "pf84"}, {"category": "Septic & Well Services", "name": "H2O Well Service", "phone": "(208) 772-4004", "website": "h2owell.com", "address": "Hayden, ID area", "zip": null, "rating": {"value": 1.0, "count": null}, "ratingSource": "Angi", "sources": [{"type": "listing", "url": "https://www.buildzoom.com/contractor/h2o-well-service-inc"}, {"type": "listing", "url": "https://angi.com/companylist/us/id/hayden/h2o-well-service-reviews-481193.htm"}, {"type": "listing", "url": "https://startpage.mapquest.com/us/idaho/h2o-well-service-10236950"}], "note": "Ratings conflict sharply across platforms: Angi currently shows an overall rating of 1.0/5, while Yelp-sourced reviews reposted on MapQuest are positive (e.g., a 2025 review praising phone troubleshooting and repair service). Phone numbers also conflict across directories. Included despite the poor Angi score because of the conflicting positive Yelp signal; a buyer should investigate further before hiring.", "desc": "Well drilling and pump repair company serving the Hayden/North Idaho area; customer feedback is mixed and inconsistent across review platforms.", "rank": 6, "groupSize": 6, "id": "pf85"}, {"category": "Pest Control", "name": "Pointe Pest Control", "phone": "(208) 643-8290", "website": "pointepest.com", "address": "6020 W Seltice Way Ste A, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 4.9, "count": 3765}, "ratingSource": "Birdeye", "sources": [{"type": "website", "url": "https://pointepest.com/post-falls-id-pest-control"}, {"type": "listing", "url": "https://reviews.birdeye.com/pointe-pest-control-156230182443733"}], "note": "HomeAdvisor shows a different figure for this same company (4.61 from 168 reviews), so ratings/review counts disagree by platform; Birdeye's larger, more recent sample was used as primary. This is a regional/multi-branch company with a dedicated local Post Falls office.", "desc": "Multi-branch pest control company with a local office in Post Falls offering general pest, rodent, and seasonal pest treatment plans.", "rank": 1, "groupSize": 7, "id": "pf86"}, {"category": "Pest Control", "name": "Croach Pest Control", "phone": "208-262-8224", "website": "croach.com", "address": "955 Innovation Way, Ste B, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 4.9, "count": 1712}, "ratingSource": "Birdeye", "sources": [{"type": "website", "url": "https://croach.com/?p=2914"}, {"type": "listing", "url": "https://reviews.birdeye.com/croach-pest-control-156229202903655"}], "note": "Third-party directories list different phone numbers (e.g., 800-455-7377) that could not be confirmed against the company's own site; the number from croach.com's own Post Falls page was used instead.", "desc": "Pest control company with a Post Falls branch office providing general pest, rodent, and perimeter pest control services.", "rank": 2, "groupSize": 7, "id": "pf87"}, {"category": "Pest Control", "name": "Crosstown Pest Control", "phone": null, "website": null, "address": "Service area: Post Falls, ID and surrounding Kootenai County", "zip": null, "rating": {"value": 5.0, "count": 1440}, "ratingSource": "Birdeye", "sources": [{"type": "listing", "url": "https://reviews.birdeye.com/crosstown-pest-control-166409477832081"}, {"type": "listing", "url": "https://thumbtack.com/id/post-falls/exterminators/crosstown-pest-control/service/462053042583232526"}], "note": "The Birdeye profile is unclaimed by the business owner, which lowers confidence in the figures shown there; a separate source cites a different, smaller review count (533) for the same company, so the review count is uncertain. No confirmed street address or phone was found. Thumbtack reviewers praise a named technician for thoroughness and communication.", "desc": "Pest control service operating in the Post Falls area; review volume is large but unverified due to an unclaimed review profile.", "rank": 3, "groupSize": 7, "id": "pf88"}, {"category": "Pest Control", "name": "Oasis Lawn and Pest", "phone": "(208) 921-3686", "website": null, "address": "4838 W Palmwood Ln, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 4.9, "count": 84}, "ratingSource": "Yext", "sources": [{"type": "listing", "url": "https://directory.yext.com/en/oasis-lawn-and-pest-2095863003"}, {"type": "listing", "url": "https://www.ibegin.com/directory/visit/15976257"}, {"type": "listing", "url": "https://reviews.birdeye.com/oasis-pest-control-156229612264352"}], "note": "This business appears in some sources as 'Oasis Pest Control' and in others as 'Oasis Lawn and Pest'; treated as the same company based on matching location/service area, but this is not fully confirmed. Birdeye lists a different count (102, on an unclaimed profile) for essentially the same rating. Phone/address come from a third-party directory and are otherwise unverified. Self-reports serving Post Falls, Coeur d'Alene, Hayden, Hauser, Rathdrum, and Athol.", "desc": "Lawn care and pest control company based in Post Falls serving Post Falls, Coeur d'Alene, Hayden, and nearby North Idaho communities.", "rank": 4, "groupSize": 7, "id": "pf89"}, {"category": "Pest Control", "name": "KB Pest and Lawn Solutions", "phone": null, "website": null, "address": "PO Box 1056, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 5.0, "count": 32}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.KBPestandLawn.88415521.html"}, {"type": "listing", "url": "https://match.angi.com/rated.KBPestandLawn.88415521.html"}], "note": "Angi shows a matching 5.0 rating for this company. Only a PO Box address was found (no physical street address). No phone number was found in available sources. Self-reports 15 years in business and verified licenses, which is a self-reported, unverified claim.", "desc": "Owner-operated pest control and lawn treatment business based in Post Falls, offering bug/insect control and rodent control alongside lawn care.", "rank": 5, "groupSize": 7, "id": "pf90"}, {"category": "Pest Control", "name": "Allen Pest Control Inc", "phone": null, "website": null, "address": "140 E Spruce Ave, Suite 2, Coeur d'Alene, ID 83814", "zip": "83814", "rating": {"value": 4.82, "count": 45}, "ratingSource": "Experience.com", "sources": [{"type": "listing", "url": "https://www.experience.com/reviews/allen-22830993"}, {"type": "listing", "url": "https://startpage.phoenix.aws.mapquest.com/us/idaho/allen-pest-control-10234609"}], "note": "Experience.com's listing is associated with a 'Google' tag in search results, but since no source explicitly stated this is a Google rating, it is labeled by its actual platform (Experience.com) per sourcing rules. BBB lists the company with an A+ rating. No phone number was found in available sources.", "desc": "Pest control company based in Coeur d'Alene serving Kootenai, Benewah, Bonner, and Shoshone counties in North Idaho.", "rank": 6, "groupSize": 7, "id": "pf91"}, {"category": "Pest Control", "name": "Bug Blasters LLC", "phone": "(208) 758-1890", "website": null, "address": "1918 N 4th St, Coeur d'Alene, ID 83814", "zip": "83814", "rating": {"value": 5.0, "count": 3}, "ratingSource": "BBB", "sources": [{"type": "listing", "url": "https://prod.bbb.org/us/id/post-falls/profile/pest-control/bug-blasters-llc-1296-1000049209/customer-reviews"}], "note": "Address conflicts across directories: BBB lists 1918 N 4th St, Coeur d'Alene, while another directory lists 8732 N Meyer Rd, Post Falls; the BBB address was used as more credible. BBB rating is based on only 3 customer reviews, a very small sample, so ranked last despite a perfect score; a separate pest-control guide site cites a 4.7/5 figure that could not be clearly sourced to a specific platform.", "desc": "Small, locally operated pest control company serving North Idaho, offering general pest control, bed bug, and bee removal services.", "rank": 7, "groupSize": 7, "id": "pf92"}, {"category": "Housekeeping", "name": "Wonder Woman Cleaning Service", "phone": null, "website": null, "address": "11717 E Lenora Dr, Coeur d'Alene, ID", "zip": null, "rating": {"value": 5.0, "count": 109}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/c.Cleaning-Maid-Services.Coeur_d alene.ID.-12014.html"}, {"type": "listing", "url": "https://angi.com/companylist/us/wa/spokane/wonder-woman-cleaning-service-reviews-9742088.htm"}], "note": "A separate HomeAdvisor listing for the same business shows 4.95 from 91 reviews rather than 5.0/109, so the exact figures are inconsistent between listings; the higher-count listing was used. An Angi listing for a same-named company is filed under Spokane, WA, which may or may not be the same business \u2014 flagged as a possible but unconfirmed overlap. Self-reports being licensed, insured, and bonded (unverified) and operating since 1997.", "desc": "Residential house cleaning company serving Coeur d'Alene, Hayden, Post Falls, and Rathdrum, offering recurring and one-time cleaning.", "rank": 1, "groupSize": 7, "id": "pf93"}, {"category": "Housekeeping", "name": "CDA Home Cleaning", "phone": null, "website": null, "address": "1940 W Riverstone Dr, Apt 206, Coeur d'Alene, ID 83814", "zip": "83814", "rating": {"value": 5.0, "count": 69}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.cdahomecleaning.158893812.html"}], "note": "Angi shows a closely matching 5.0 rating from 41 reviews for the same business, a smaller but consistent figure; HomeAdvisor's larger sample was used. A BBB listing under the similar name 'Coeur d'Alene Home Cleaning LLC' gives the same street address with an apartment unit number, used here, though the exact name match is not fully confirmed.", "desc": "Residential (and some commercial) house cleaning company serving Coeur d'Alene, Hayden, Post Falls, and Rathdrum, specializing in recurring daily/weekly/bi-weekly/monthly cleaning.", "rank": 2, "groupSize": 7, "id": "pf94"}, {"category": "Housekeeping", "name": "Radiant Home Cleaning Services", "phone": "208-595-7773", "website": null, "address": "Service area: Coeur d'Alene, Dalton Gardens, Hayden, Hayden Lake, Harrison, and Plummer, ID", "zip": null, "rating": {"value": 5.0, "count": 18}, "ratingSource": "Thumbtack", "sources": [{"type": "listing", "url": "https://thumbtack.com/id/coeur-d-alene/house-cleaning/radiant-home-cleaning-services/service/543349468244746257"}], "note": "No confirmed street address was found; the company's own web presence appears to be a Cloudflare Pages site that resembles a templated/SEO-style site rather than a conventional business website, so it was not listed in the website field out of caution. Self-reports background-checked staff (unverified claim).", "desc": "Residential house cleaning service serving Coeur d'Alene and nearby North Idaho communities, with all reviews on its Thumbtack profile rated five stars.", "rank": 3, "groupSize": 7, "id": "pf95"}, {"category": "Housekeeping", "name": "Full Service Cleaning Co, LLC", "phone": null, "website": null, "address": "Service area: Coeur d'Alene, Post Falls, Hayden, and surrounding Kootenai County, ID", "zip": null, "rating": {"value": 5.0, "count": 9}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.FullServiceCleaningCo.156254404.html"}, {"type": "listing", "url": "https://thumbtack.com/id/hayden/house-cleaning/full-service-cleaning-co/service/553441638037291016"}], "note": "A HomeAdvisor address is tied to a Medimont, ID page in search results, which could not be confirmed as this company's actual office, so only a service-area description is given. BBB separately lists this company (A- rating) serving Kootenai County, Coeur d'Alene, Hayden, Post Falls, Rathdrum, and Spirit Lake. Company reports being in business only since 2024, so its 5.0 rating is based on a small, recent sample.", "desc": "Residential, commercial, Airbnb, and post-construction cleaning company serving Coeur d'Alene, Post Falls, Hayden, and nearby areas.", "rank": 4, "groupSize": 7, "id": "pf96"}, {"category": "Housekeeping", "name": "Elite Clean, LLC", "phone": null, "website": null, "address": "Service area: Coeur d'Alene, ID area", "zip": null, "rating": {"value": 4.5, "count": 55}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://www.homeadvisor.com/rated.EliteCleanLLC.68192871.html"}], "note": "76% of ratings on HomeAdvisor are five stars, but the listing also includes at least one visible complaint about inconsistent cleaning days and staffing turnover, which the company publicly disputed as false; this is an unresolved, conflicting account rather than a confirmed fact either way. No confirmed street address or phone was found. Self-reports being founded in 2005 as a full-service cleaning company.", "desc": "House cleaning and post-construction cleanup company serving the Coeur d'Alene area; reviews are generally positive but include some unresolved service-consistency complaints.", "rank": 5, "groupSize": 7, "id": "pf97"}, {"category": "Housekeeping", "name": "Victory Maids LLC", "phone": "(208) 603-7304", "website": null, "address": "12845 W Riverview Dr, Post Falls, ID 83854", "zip": "83854", "rating": {"value": 4.5, "count": 5}, "ratingSource": "HomeAdvisor", "sources": [{"type": "listing", "url": "https://match.angi.com/rated.VictoryMaids.124252844.html"}, {"type": "listing", "url": "https://angi.com/companylist/us/id/post-falls/victory-maids-reviews-1.htm"}], "note": "Angi shows a similarly positioned rating ('4.55') without a clearly stated review count in the same source. BBB listings conflict on the current letter grade, showing both A and A+ in different snippets; this was not used as the star rating since it's a letter grade. Review sample size is very small (5), so ranked below larger-sample competitors despite a comparable average rating. Serves Post Falls plus Spokane/Spokane Valley, WA per its BBB listing.", "desc": "House cleaning / maid service based in Post Falls serving Post Falls, Idaho and the Spokane/Spokane Valley, WA area.", "rank": 6, "groupSize": 7, "id": "pf98"}, {"category": "Housekeeping", "name": "Maid 'n Idaho", "phone": "(208) 676-6289", "website": null, "address": "Rathdrum, ID 83858", "zip": "83858", "rating": null, "ratingSource": null, "sources": [{"type": "search", "url": "https://www.bbb.org/us/id/dover/category/maid-service"}], "note": "No numeric star rating or customer review text was found anywhere; BBB lists an A+ letter grade (not a star rating, left out of the rating field per sourcing rules), and BBB accreditation status is reported inconsistently across listing snippets. Listed as serving Kootenai County, Idaho. Ranked last in this category due to the complete absence of review data to weigh against competitors.", "desc": "House cleaning / maid service based in Rathdrum serving Kootenai County, Idaho.", "rank": 7, "groupSize": 7, "id": "pf99"}];

  var CATEGORIES = [
    { name: 'Landscaping & Lawn Care', color: '#4C8C2A', icon: 'leaf' },
    { name: 'Roofing', color: '#B2492F', icon: 'roof' },
    { name: 'HVAC & Furnace', color: '#2B6CB0', icon: 'therm' },
    { name: 'Electrical', color: '#C98A1E', icon: 'bolt' },
    { name: 'Plumbing', color: '#1C8C9C', icon: 'drop' },
    { name: 'Handyman', color: '#C0652A', icon: 'tool' },
    { name: 'Windows & Doors', color: '#5B5FC7', icon: 'window' },
    { name: 'Painting', color: '#B83280', icon: 'roller' },
    { name: 'Pressure Washing', color: '#2B8FC0', icon: 'spray' },
    { name: 'Garage Doors', color: '#6B6B76', icon: 'garage' },
    { name: 'Fencing & Decking', color: '#8B5E34', icon: 'fence' },
    { name: 'Snow Removal', color: '#4A90C4', icon: 'snow' },
    { name: 'Septic & Well Services', color: '#587A5C', icon: 'well' },
    { name: 'Pest Control', color: '#C0392B', icon: 'bug' },
    { name: 'Housekeeping', color: '#8A6FC9', icon: 'sparkle' }
  ];

  var CAT_BY_NAME = {};
  CATEGORIES.forEach(function (c) { CAT_BY_NAME[c.name] = c; });

  var ICONS = {
    leaf: '<circle cx="12" cy="15" r="2.4"/><path d="M12 15 C12 15 12 6 19 5 C19 5 18 13 12 15 Z" fill="currentColor" stroke="none"/>',
    roof: '<polyline points="3,13 12,5 21,13" fill="none"/><line x1="6" y1="13" x2="6" y2="19"/><line x1="18" y1="13" x2="18" y2="19"/><line x1="6" y1="19" x2="18" y2="19"/>',
    therm: '<rect x="10" y="3" width="4" height="12" rx="2"/><circle cx="12" cy="18" r="3"/>',
    bolt: '<polygon points="13,2 5,14 11,14 9,22 19,9 13,9" fill="currentColor" stroke="none"/>',
    drop: '<path d="M12 3 C12 3 5 12 5 16 A7 7 0 0 0 19 16 C19 12 12 3 12 3 Z" fill="currentColor" stroke="none"/>',
    tool: '<circle cx="12" cy="12" r="8"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
    window: '<rect x="4" y="4" width="16" height="16" rx="1"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="4" y1="12" x2="20" y2="12"/>',
    roller: '<rect x="4" y="5" width="12" height="6" rx="1"/><line x1="16" y1="8" x2="20" y2="8"/><line x1="20" y1="8" x2="20" y2="15"/><line x1="20" y1="15" x2="14" y2="15"/><line x1="14" y1="11" x2="14" y2="19"/>',
    spray: '<path d="M11 3 C11 3 6 10 6 14 A5 5 0 0 0 16 14 C16 10 11 3 11 3 Z" fill="currentColor" stroke="none"/><line x1="17" y1="6" x2="20" y2="4"/><line x1="18" y1="10" x2="21" y2="10"/><line x1="17" y1="14" x2="20" y2="16"/>',
    garage: '<rect x="3" y="5" width="18" height="15" rx="1"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="13" x2="21" y2="13"/><line x1="3" y1="17" x2="21" y2="17"/>',
    fence: '<line x1="5" y1="5" x2="5" y2="20"/><line x1="12" y1="3" x2="12" y2="20"/><line x1="19" y1="5" x2="19" y2="20"/><line x1="2" y1="11" x2="22" y2="11"/><line x1="2" y1="16" x2="22" y2="16"/>',
    snow: '<line x1="12" y1="2" x2="12" y2="22"/><line x1="4" y1="7" x2="20" y2="17"/><line x1="4" y1="17" x2="20" y2="7"/>',
    well: '<circle cx="12" cy="13" r="8"/><path d="M12 7 C12 7 9 10 9 12.5 A3 3 0 0 0 15 12.5 C15 10 12 7 12 7 Z" fill="currentColor" stroke="none"/>',
    bug: '<ellipse cx="12" cy="13" rx="5" ry="7"/><line x1="12" y1="6" x2="12" y2="20"/><line x1="7" y1="9" x2="3" y2="7"/><line x1="7" y1="13" x2="3" y2="13"/><line x1="7" y1="17" x2="3" y2="19"/><line x1="17" y1="9" x2="21" y2="7"/><line x1="17" y1="13" x2="21" y2="13"/><line x1="17" y1="17" x2="21" y2="19"/><circle cx="10" cy="4" r="1" fill="currentColor" stroke="none"/><circle cx="14" cy="4" r="1" fill="currentColor" stroke="none"/>',
    sparkle: '<path d="M12 3 L13.8 9.2 L20 11 L13.8 12.8 L12 19 L10.2 12.8 L4 11 L10.2 9.2 Z" fill="currentColor" stroke="none"/><path d="M19 3 L19.7 5.3 L22 6 L19.7 6.7 L19 9 L18.3 6.7 L16 6 L18.3 5.3 Z" fill="currentColor" stroke="none"/>'
  };

  function iconSvg(name, size) {
    size = size || 18;
    return '<svg class="cat-icon" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || '') + '</svg>';
  }

  var CORE_ZIPS = ['83854'];
  var NEARBY_ZIPS = ['83815', '83814', '83816', '83835'];

  // ---------- state ----------
  var state = {
    submissions: [],
    favorites: new Set(),
    compare: new Set(),
    filters: { category: 'all', search: '', googleOnly: false, minRating: 0, sort: 'directory' },
    mode: 'connecting', // connecting | live | local
    viewerId: null,
    db: null,
    user: null,
    contractorsCol: null,
    favDoc: null
  };

  var LS_FAV_KEY = 'pfcn_favorites_v1';
  var LS_SUB_KEY = 'pfcn_submissions_v1';

  function loadLocalFavorites() {
    try {
      var raw = localStorage.getItem(LS_FAV_KEY);
      if (raw) return new Set(JSON.parse(raw));
    } catch (e) {}
    return new Set();
  }
  function saveLocalFavorites() {
    try { localStorage.setItem(LS_FAV_KEY, JSON.stringify(Array.from(state.favorites))); } catch (e) {}
  }
  function loadLocalSubmissions() {
    try {
      var raw = localStorage.getItem(LS_SUB_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  }
  function saveLocalSubmissions() {
    try { localStorage.setItem(LS_SUB_KEY, JSON.stringify(state.submissions)); } catch (e) {}
  }

  function allContractors() {
    return SEED_CONTRACTORS.concat(state.submissions);
  }

  // ---------- DOM helpers ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }
  function escapeHtml(s) {
    if (s === null || s === undefined) return '';
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function initials(name) {
    var words = String(name).split(/\s+/).filter(Boolean);
    var s = '';
    for (var i = 0; i < words.length && s.length < 2; i++) {
      var w = words[i];
      if (/^[A-Za-z0-9]/.test(w)) s += w[0].toUpperCase();
    }
    return s || '?';
  }

  // ---------- rendering ----------
  function renderChips() {
    var row = $('#chipRow');
    row.innerHTML = '';
    var allChip = el('button', 'chip chip-all' + (state.filters.category === 'all' ? ' active' : ''), 'All trades');
    allChip.setAttribute('data-cat', 'all');
    row.appendChild(allChip);
    CATEGORIES.forEach(function (c) {
      var count = allContractors().filter(function (b) { return b.category === c.name; }).length;
      var chip = el('button', 'chip' + (state.filters.category === c.name ? ' active' : ''));
      chip.setAttribute('data-cat', c.name);
      chip.style.setProperty('--chip-color', c.color);
      chip.innerHTML = iconSvg(c.icon, 16) + '<span>' + escapeHtml(c.name) + '</span><span class="chip-count">' + count + '</span>';
      row.appendChild(chip);
    });
    $all('.chip', row).forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.filters.category = chip.getAttribute('data-cat');
        renderAll();
      });
    });
  }

  function renderStats() {
    var all = allContractors();
    var total = all.length;
    var googleCount = all.filter(function (b) { return b.ratingSource === 'Google'; }).length;
    var ratedCount = all.filter(function (b) { return b.rating; }).length;
    $('#statTotal').textContent = total;
    var inline = $('#statTotalInline');
    if (inline) inline.textContent = total + '+';
    $('#statTrades').textContent = CATEGORIES.length;
    $('#statGoogle').textContent = googleCount;
    $('#statRated').textContent = ratedCount;
  }

  function matchesFilters(b) {
    var f = state.filters;
    if (f.category !== 'all' && b.category !== f.category) return false;
    if (f.googleOnly && b.ratingSource !== 'Google') return false;
    if (f.minRating > 0 && (!b.rating || b.rating.value < f.minRating)) return false;
    if (f.search) {
      var hay = (b.name + ' ' + b.category + ' ' + (b.desc || '') + ' ' + (b.address || '')).toLowerCase();
      if (hay.indexOf(f.search.toLowerCase()) === -1) return false;
    }
    return true;
  }

  function sortList(list) {
    var f = state.filters.sort;
    var copy = list.slice();
    if (f === 'rating') {
      copy.sort(function (a, b) { return (b.rating ? b.rating.value : -1) - (a.rating ? a.rating.value : -1); });
    } else if (f === 'reviews') {
      copy.sort(function (a, b) { return (b.rating ? b.rating.count : -1) - (a.rating ? a.rating.count : -1); });
    } else if (f === 'name') {
      copy.sort(function (a, b) { return a.name.localeCompare(b.name); });
    } else {
      copy.sort(function (a, b) {
        if (a.category !== b.category) return a.category.localeCompare(b.category);
        return (a.rank || 99) - (b.rank || 99);
      });
    }
    return copy;
  }

  function ratingBadgeLabel(b) {
    if (!b.rating) return 'Not yet rated';
    if (b.ratingSource === 'Google') return 'Google-rated';
    if (b.pending) return 'Community submission';
    return 'Rated on ' + b.ratingSource;
  }

  function starString(value) {
    var full = Math.round(value);
    var s = '';
    for (var i = 0; i < 5; i++) s += (i < full ? '★' : '☆');
    return s;
  }

  function cardHtml(b) {
    var cat = CAT_BY_NAME[b.category] || { color: '#888', icon: 'tool' };
    var ratingLine = b.rating
      ? '<span class="stars" style="color:var(--amber)">' + starString(b.rating.value) + '</span><span class="rating-num">' + b.rating.value.toFixed(1) + '</span><span class="rating-count">(' + b.rating.count + ')</span>'
      : '<span class="no-rating">No rating on file</span>';
    var badgeClass = b.rating ? (b.ratingSource === 'Google' ? 'badge-google' : 'badge-other') : 'badge-none';
    var rankBadge = b.pending ? '<span class="rank-badge pending-badge">Community submission</span>' : (b.rank ? '<span class="rank-badge">#' + b.rank + ' of ' + b.groupSize + '</span>' : '');
    var isFav = state.favorites.has(b.id);
    var isCmp = state.compare.has(b.id);
    var contactBtn;
    if (b.phone) {
      contactBtn = '<span class="btn btn-primary btn-contact" data-contact-phone="' + escapeHtml(b.phone) + '">Call ' + escapeHtml(b.phone) + '</span>';
    } else if (b.website) {
      contactBtn = '<a class="btn btn-primary" href="' + escapeHtml(b.website) + '" target="_blank" rel="noopener">Visit website</a>';
    } else {
      contactBtn = '<span class="btn btn-disabled">No contact on file</span>';
    }
    return (
      '<div class="card" data-id="' + b.id + '" tabindex="0">' +
      '<div class="card-top">' +
      '<div class="avatar" style="background:' + cat.color + '">' + escapeHtml(initials(b.name)) + '</div>' +
      '<button class="fav-btn' + (isFav ? ' active' : '') + '" data-fav="' + b.id + '" aria-label="Toggle favorite" title="Save to My List">' + (isFav ? '♥' : '♡') + '</button>' +
      '</div>' +
      '<div class="card-tag" style="color:' + cat.color + '">' + iconSvg(cat.icon, 14) + '<span>' + escapeHtml(b.category) + '</span></div>' +
      '<h3 class="card-name">' + escapeHtml(b.name) + '</h3>' +
      rankBadge +
      '<div class="card-rating">' + ratingLine + '</div>' +
      '<div class="rating-src-badge ' + badgeClass + '">' + ratingBadgeLabel(b) + '</div>' +
      '<p class="card-desc">' + escapeHtml(b.desc || '') + '</p>' +
      '<p class="card-addr">' + escapeHtml(b.address || 'Service area not specified') + '</p>' +
      '<div class="card-actions">' +
      contactBtn +
      '<label class="cmp-check"><input type="checkbox" data-cmp="' + b.id + '" ' + (isCmp ? 'checked' : '') + '/> Compare</label>' +
      '</div>' +
      '</div>'
    );
  }

  function renderGrid() {
    var grid = $('#grid');
    var all = allContractors().filter(matchesFilters);
    var sorted = sortList(all);
    $('#resultCount').textContent = sorted.length + (sorted.length === 1 ? ' contractor' : ' contractors') + ' found';
    if (sorted.length === 0) {
      grid.innerHTML = '<div class="empty-state">No contractors match these filters. Try widening your search or clearing a filter.</div>';
      return;
    }
    grid.innerHTML = sorted.map(cardHtml).join('');
    $all('.fav-btn', grid).forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleFavorite(btn.getAttribute('data-fav'));
      });
    });
    $all('[data-cmp]', grid).forEach(function (chk) {
      chk.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleCompare(chk.getAttribute('data-cmp'));
      });
    });
    $all('[data-contact-phone]', grid).forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        copyToClipboard(b.getAttribute('data-contact-phone'));
      });
    });
    $all('.card', grid).forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('a,.fav-btn,.cmp-check,input,[data-contact-phone]')) return;
        openDetail(card.getAttribute('data-id'));
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') openDetail(card.getAttribute('data-id'));
      });
    });
  }

  function renderAll() {
    renderChips();
    renderStats();
    renderGrid();
    renderFavCount();
    renderCompareBar();
  }

  function renderFavCount() {
    var n = state.favorites.size;
    var badge = $('#favCount');
    badge.textContent = n;
    badge.hidden = n === 0;
  }

  // ---------- favorites ----------
  function toggleFavorite(id) {
    if (state.favorites.has(id)) state.favorites.delete(id);
    else state.favorites.add(id);
    persistFavorites();
    renderGrid();
    renderFavCount();
    if ($('#myListModal').classList.contains('open')) renderMyList();
  }

  function persistFavorites() {
    if (state.mode === 'live' && state.favDoc) {
      state.favDoc.set({ ids: Array.from(state.favorites) }).catch(function () {});
    } else {
      saveLocalFavorites();
    }
  }

  function renderMyList() {
    var body = $('#myListBody');
    var items = allContractors().filter(function (b) { return state.favorites.has(b.id); });
    if (items.length === 0) {
      body.innerHTML = '<p class="empty-state">No favorites yet. Tap the heart on any contractor card to save it here.</p>';
      return;
    }
    body.innerHTML = items.map(cardHtml).join('');
    $all('.fav-btn', body).forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleFavorite(btn.getAttribute('data-fav'));
      });
    });
    $all('[data-cmp]', body).forEach(function (chk) {
      chk.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleCompare(chk.getAttribute('data-cmp'));
      });
    });
    $all('[data-contact-phone]', body).forEach(function (b) {
      b.addEventListener('click', function (e) { e.stopPropagation(); copyToClipboard(b.getAttribute('data-contact-phone')); });
    });
    $all('.card', body).forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('a,.fav-btn,.cmp-check,input,[data-contact-phone]')) return;
        closeModal($('#myListModal'));
        openDetail(card.getAttribute('data-id'));
      });
    });
  }

  // ---------- compare ----------
  function toggleCompare(id) {
    if (state.compare.has(id)) {
      state.compare.delete(id);
    } else {
      if (state.compare.size >= 3) {
        showToast('You can compare up to 3 contractors at a time.');
        return;
      }
      state.compare.add(id);
    }
    renderGrid();
    renderCompareBar();
  }

  function renderCompareBar() {
    var bar = $('#compareBar');
    if (state.compare.size === 0) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    $('#compareCount').textContent = state.compare.size + (state.compare.size === 1 ? ' selected' : ' selected');
  }

  function openCompareModal() {
    var ids = Array.from(state.compare);
    var items = allContractors().filter(function (b) { return ids.indexOf(b.id) !== -1; });
    var body = $('#compareBody');
    if (items.length === 0) {
      body.innerHTML = '<p class="empty-state">Nothing selected to compare.</p>';
    } else {
      var rows = [
        ['Trade', function (b) { return escapeHtml(b.category); }],
        ['Directory rank', function (b) { return b.pending ? 'Community submission' : (b.rank ? ('#' + b.rank + ' of ' + b.groupSize) : '—'); }],
        ['Rating', function (b) { return b.rating ? (b.rating.value.toFixed(1) + '★ (' + b.rating.count + ') · ' + (b.ratingSource || '')) : 'Not yet rated'; }],
        ['Note', function (b) { return b.note ? escapeHtml(b.note) : '—'; }],
        ['Phone', function (b) { return b.phone ? escapeHtml(b.phone) : '—'; }],
        ['Address / area', function (b) { return escapeHtml(b.address || 'Not specified'); }],
        ['Sources', function (b) { return (b.sources ? b.sources.length : 0) + ' cited'; }]
      ];
      var html = '<table class="compare-table"><thead><tr><th></th>' + items.map(function (b) { return '<th>' + escapeHtml(b.name) + '</th>'; }).join('') + '</tr></thead><tbody>';
      rows.forEach(function (r) {
        html += '<tr><th>' + r[0] + '</th>' + items.map(function (b) { return '<td>' + r[1](b) + '</td>'; }).join('') + '</tr>';
      });
      html += '</tbody></table>';
      body.innerHTML = html;
    }
    openModal($('#compareModal'));
  }

  // ---------- detail modal ----------
  function openDetail(id) {
    var b = allContractors().filter(function (x) { return x.id === id; })[0];
    if (!b) return;
    var cat = CAT_BY_NAME[b.category] || { color: '#888', icon: 'tool' };
    var body = $('#detailBody');
    var ratingFull = b.rating
      ? '<span class="stars" style="color:var(--amber)">' + starString(b.rating.value) + '</span> ' + b.rating.value.toFixed(1) + ' (' + b.rating.count + ' reviews)'
      : 'No rating on file';
    var badgeClass = b.rating ? (b.ratingSource === 'Google' ? 'badge-google' : 'badge-other') : 'badge-none';
    var sourcesHtml = (b.sources || []).map(function (s) {
      return '<a class="source-chip" href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener">' + escapeHtml(s.type) + '</a>';
    }).join('');
    var contactBtn = b.phone
      ? '<span class="btn btn-primary btn-contact" data-contact-phone="' + escapeHtml(b.phone) + '">Call ' + escapeHtml(b.phone) + '</span>'
      : (b.website ? '<a class="btn btn-primary" href="' + escapeHtml(b.website) + '" target="_blank" rel="noopener">Visit website</a>' : '<span class="btn btn-disabled">No contact on file</span>');
    var isFav = state.favorites.has(b.id);
    body.innerHTML =
      '<div class="detail-head">' +
      '<div class="avatar avatar-lg" style="background:' + cat.color + '">' + escapeHtml(initials(b.name)) + '</div>' +
      '<div><h2 class="detail-name">' + escapeHtml(b.name) + '</h2>' +
      '<div class="card-tag" style="color:' + cat.color + '">' + iconSvg(cat.icon, 14) + '<span>' + escapeHtml(b.category) + '</span></div>' +
      (b.pending ? '<span class="rank-badge pending-badge">Community submission — unverified</span>' : (b.rank ? '<span class="rank-badge">#' + b.rank + ' of ' + b.groupSize + '</span>' : '')) +
      '</div></div>' +
      '<div class="detail-rating">' + ratingFull + '</div>' +
      '<div class="rating-src-badge ' + badgeClass + '">' + ratingBadgeLabel(b) + '</div>' +
      (b.note ? '<p class="detail-note"><strong>Research note:</strong> ' + escapeHtml(b.note) + '</p>' : '') +
      '<p class="detail-desc">' + escapeHtml(b.desc || '') + '</p>' +
      '<div class="detail-grid">' +
      '<div><span class="kv-label">Phone</span><span class="kv-val">' + (b.phone ? escapeHtml(b.phone) : '—') + '</span></div>' +
      '<div><span class="kv-label">Website</span><span class="kv-val">' + (b.website ? '<a href="' + escapeHtml(b.website) + '" target="_blank" rel="noopener">' + escapeHtml(b.website.replace(/^https?:\/\//, '')) + '</a>' : '—') + '</span></div>' +
      '<div><span class="kv-label">Address / area</span><span class="kv-val">' + escapeHtml(b.address || 'Not specified') + '</span></div>' +
      '<div><span class="kv-label">Rating source</span><span class="kv-val">' + escapeHtml(b.ratingSource || 'None found') + '</span></div>' +
      '</div>' +
      (sourcesHtml ? '<div class="sources-block"><span class="kv-label">Sources</span><div class="source-list">' + sourcesHtml + '</div></div>' : '') +
      '<div class="detail-actions">' +
      contactBtn +
      '<button class="btn btn-ghost" id="detailFavBtn">' + (isFav ? '♥ Remove from My List' : '♡ Save to My List') + '</button>' +
      '</div>';
    $('#detailFavBtn', body).addEventListener('click', function () { toggleFavorite(b.id); openDetail(b.id); });
    $all('[data-contact-phone]', body).forEach(function (btn) {
      btn.addEventListener('click', function () { copyToClipboard(btn.getAttribute('data-contact-phone')); });
    });
    openModal($('#detailModal'));
  }

  // ---------- submit business ----------
  function handleSubmit(e) {
    e.preventDefault();
    var form = e.target;
    var name = form.bizName.value.trim();
    var category = form.bizCategory.value;
    if (!name || !category) { showToast('Business name and trade are required.'); return; }
    var entry = {
      id: 'community-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      category: category,
      name: name,
      phone: form.bizPhone.value.trim() || null,
      website: form.bizWebsite.value.trim() || null,
      address: form.bizAddress.value.trim() || null,
      zip: null,
      rating: null,
      ratingSource: null,
      sources: [],
      note: null,
      desc: form.bizDesc.value.trim() || 'Submitted by a community member.',
      rank: null,
      groupSize: null,
      pending: true
    };
    if (state.mode === 'live' && state.contractorsCol) {
      state.contractorsCol.add(entry).catch(function () { addLocalSubmission(entry); });
    } else {
      addLocalSubmission(entry);
    }
    form.reset();
    closeModal($('#submitModal'));
    showToast('Thanks! Your submission was added as an unverified community listing.');
  }

  function addLocalSubmission(entry) {
    state.submissions.push(entry);
    saveLocalSubmissions();
    renderAll();
  }

  // ---------- zip checker ----------
  function checkZip(value) {
    var out = $('#zipResult');
    var v = String(value).trim();
    if (!/^\d{5}$/.test(v)) {
      out.className = 'zip-result';
      out.textContent = '';
      return;
    }
    if (CORE_ZIPS.indexOf(v) !== -1) {
      out.className = 'zip-result zip-good';
      out.textContent = 'Inside Post Falls — contractors in this directory list it as core service area.';
    } else if (NEARBY_ZIPS.indexOf(v) !== -1) {
      out.className = 'zip-result zip-warn';
      out.textContent = 'Nearby Coeur d\'Alene-area ZIP — many of these contractors may still serve you. Confirm service area directly.';
    } else {
      out.className = 'zip-result zip-bad';
      out.textContent = 'Outside the core North Idaho / Kootenai County area this directory focuses on. Some contractors may still travel here — ask directly.';
    }
  }

  // ---------- misc UI ----------
  function copyToClipboard(text) {
    function fallback() {
      showToast('Phone: ' + text);
    }
    try {
      navigator.clipboard.writeText(text).then(function () {
        showToast('Copied ' + text + ' to clipboard.');
      }, fallback);
    } catch (e) { fallback(); }
  }

  var toastTimer = null;
  function showToast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }

  function openModal(m) {
    m.classList.add('open');
    m.removeAttribute('hidden');
    document.body.classList.add('modal-open');
  }
  function closeModal(m) {
    m.classList.remove('open');
    m.setAttribute('hidden', '');
    document.body.classList.remove('modal-open');
  }
  function closeAllModals() {
    $all('.modal.open').forEach(closeModal);
  }

  function updateSyncPill() {
    var pill = $('#syncPill');
    pill.classList.remove('pill-connecting', 'pill-live', 'pill-local');
    if (state.mode === 'connecting') {
      pill.classList.add('pill-connecting');
      pill.textContent = 'Connecting…';
    } else if (state.mode === 'live') {
      pill.classList.add('pill-live');
      pill.textContent = 'Live · shared directory';
    } else {
      pill.classList.add('pill-local');
      pill.textContent = 'Local demo only';
    }
  }

  // ---------- backend wiring ----------
  function connectBackend() {
    if (!window.claude || typeof window.claude.use !== 'function') {
      goLocal();
      return;
    }
    Promise.all([window.claude.use('db'), window.claude.use('user')]).then(function (res) {
      var db = res[0], user = res[1];
      if (!db || !user) { goLocal(); return; }
      state.db = db;
      state.user = user;
      user.id().then(function (uid) {
        if (!uid) { goLocal(); return; }
        state.viewerId = uid;
        state.contractorsCol = db.collection('contractors');
        state.favDoc = db.doc('data/users/' + uid + '/favorites');
        state.mode = 'live';
        updateSyncPill();

        state.contractorsCol.onSnapshot(function (snap) {
          var subs = [];
          snap.docs.forEach(function (d) {
            if (!d.exists) return;
            if (/^pf\d+$/.test(d.id)) return; // seed doc, already have it locally
            var data = d.data();
            subs.push(Object.assign({ id: d.id, pending: true }, data));
          });
          state.submissions = subs;
          renderAll();
        }, function () {});

        state.favDoc.onSnapshot(function (snap) {
          var ids = (snap.exists && snap.data() && snap.data().ids) || [];
          state.favorites = new Set(ids);
          renderGrid();
          renderFavCount();
          if ($('#myListModal').classList.contains('open')) renderMyList();
        }, function () {});
      }).catch(goLocal);
    }).catch(goLocal);

    setTimeout(function () {
      if (state.mode === 'connecting') goLocal();
    }, 10500);
  }

  function goLocal() {
    if (state.mode === 'live') return;
    state.mode = 'local';
    state.favorites = loadLocalFavorites();
    state.submissions = loadLocalSubmissions();
    updateSyncPill();
    renderAll();
  }

  // ---------- init ----------
  function wireStaticUI() {
    $('#searchInput').addEventListener('input', function (e) {
      state.filters.search = e.target.value;
      renderGrid();
    });
    $('#googleOnlyToggle').addEventListener('change', function (e) {
      state.filters.googleOnly = e.target.checked;
      renderGrid();
    });
    $('#minRatingSelect').addEventListener('change', function (e) {
      state.filters.minRating = parseFloat(e.target.value) || 0;
      renderGrid();
    });
    $('#sortSelect').addEventListener('change', function (e) {
      state.filters.sort = e.target.value;
      renderGrid();
    });
    $('#zipInput').addEventListener('input', function (e) { checkZip(e.target.value); });

    $('#myListBtn').addEventListener('click', function () { renderMyList(); openModal($('#myListModal')); });
    $('#listBizBtn').addEventListener('click', function () { openModal($('#submitModal')); });
    $('#submitForm').addEventListener('submit', handleSubmit);

    $('#compareBtn').addEventListener('click', openCompareModal);
    $('#clearCompareBtn').addEventListener('click', function () {
      state.compare.clear();
      renderGrid();
      renderCompareBar();
    });

    $all('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () { closeModal(btn.closest('.modal')); });
    });
    $all('.modal').forEach(function (m) {
      m.addEventListener('mousedown', function (e) { if (e.target === m) closeModal(m); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAllModals();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    wireStaticUI();
    renderAll();
    updateSyncPill();
    connectBackend();
  });
})();
