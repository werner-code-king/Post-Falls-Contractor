/* Post Falls Contractor Network — app logic */
(function () {
  'use strict';

  var SEED_CONTRACTORS = [{"id":"pf1","category":"Landscaping & Lawn Care","name":"All Terrain Lawncare","phone":null,"website":null,"address":"Post Falls, ID (PO Box 1586); services Post Falls and Coeur d'Alene area","zip":null,"rating":{"value":4.7,"count":76},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/rated.AllTerrainLawncare.34293326.html"},{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/all-terrain-lawncare-reviews-1.htm"}],"note":"Rating/review count varies by aggregator snapshot: HomeAdvisor pages show 4.73/75, 4.74/76, and a separate summary cites 4.8/80 for the same business; treated as one listing with inconsistent counts. No phone number surfaced in search results. Years-in-business claims (13, 14, or 'over 20') also disagree across listings.","desc":"Residential and commercial lawn care and landscaping company serving Post Falls and the Coeur d'Alene area, offering mowing, shrub trimming, tree removal/trimming, and seasonal/snow services with free estimates.","rank":1,"groupSize":7},{"id":"pf2","category":"Landscaping & Lawn Care","name":"Nova Landworks LLC","phone":null,"website":null,"address":"Coeur d'Alene, ID (service area)","zip":null,"rating":{"value":5,"count":17},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://match.angi.com/rated.NovaLandworksLLC.126927502.html"}],"note":"Only sourced via an Angi/HomeAdvisor 'rated' profile page; a follow-up search could not independently confirm a street address, website, or phone number.","desc":"Landscaping company serving the Coeur d'Alene area, in business since around 2016 per its HomeAdvisor-linked profile.","rank":2,"groupSize":7},{"id":"pf3","category":"Landscaping & Lawn Care","name":"Big Red's Landscaping/Yard Care","phone":null,"website":null,"address":"Kootenai County, ID (service area)","zip":null,"rating":{"value":4.7,"count":19},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/tloc/Kootenai-ID/Lawn-Care-Maintain-and-Mow-a-Lawn"}],"note":"Found only via aggregate search-result snippets; exact service-area boundaries, phone, and website not independently confirmed.","desc":"Landscaping and yard care provider serving Kootenai County and nearby North Idaho communities.","rank":3,"groupSize":7},{"id":"pf4","category":"Landscaping & Lawn Care","name":"K2 Landscaping","phone":null,"website":null,"address":"Coeur d'Alene, ID (service area)","zip":null,"rating":{"value":5,"count":3},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/coeur-dalene/k2-landscaping-reviews-1.htm"},{"type":"listing","url":"https://match.angi.com/rated.K2Landscaping.119309345.html"}],"note":"Very small review sample (3 reviews) despite a perfect average, so it ranks below competitors with larger, still-strong review counts per the weighting rule. Business-age details were inconsistent across listing pages.","desc":"Small landscaping company serving the Coeur d'Alene area.","rank":4,"groupSize":7},{"id":"pf5","category":"Landscaping & Lawn Care","name":"Loreto Landscaping Design & Build","phone":"(208) 215-6343","website":null,"address":"Post Falls, ID 83877 (service area includes Coeur d'Alene, Hayden, and Rathdrum)","zip":"83877","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://business.google.com/v/loreto-landscaping-design-build/04800645753043107721/c61b/_/rev"},{"type":"listing","url":"https://www.houzz.com/professionals/design-build-firms/loreto-landscaping-design-and-build-pfvwus-pf~1514677978"}],"note":"No numeric review rating was visible in search results (only a Google Business profile page); street address not confirmed beyond city/ZIP.","desc":"Design-build landscaping company offering landscape design, hardscape, and maintenance services across Post Falls, Coeur d'Alene, Hayden, and Rathdrum.","rank":5,"groupSize":7},{"id":"pf6","category":"Landscaping & Lawn Care","name":"Taylor-Made Lawn Care","phone":null,"website":null,"address":"Post Falls, ID (serves Kootenai County)","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/taylor-made-lawn-care-reviews-9202718.htm"},{"type":"listing","url":"https://www.experience.com/reviews/taylor-22659797"}],"note":"No numeric rating or review count found; only a single favorable Angi reviewer comment ('dependable and professional'). Experience.com profile shows no reviews. Phone/address not confirmed.","desc":"Family-run, full-service lawn care business serving Kootenai County, North Idaho, in operation since about 2013 per its own listing.","rank":6,"groupSize":7},{"id":"pf7","category":"Landscaping & Lawn Care","name":"Solterra LLC","phone":null,"website":null,"address":"Hayden/Post Falls/Coeur d'Alene area, ID (service area)","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://business.google.com/v/solterra-llc/015184084862265702287/5f24/_/rev"}],"note":"Only a Google Business profile surfaced, with one favorable reviewer comment but no aggregate numeric rating captured in search results.","desc":"Lawn and landscape service provider serving Hayden, Post Falls, Coeur d'Alene, and other Kootenai County communities.","rank":7,"groupSize":7},{"id":"pf8","category":"Roofing","name":"D G Contracting, LLC","phone":null,"website":null,"address":"Coeur d'Alene, ID (service area)","zip":null,"rating":{"value":4.9,"count":73},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://homeadvisor.com/tloc/Coeur-d-Alene-ID/Roofing-Install-or-Repair"}],"note":"Address and phone not independently confirmed beyond HomeAdvisor's service-area listing.","desc":"Roofing contractor serving the Coeur d'Alene area, with a high HomeAdvisor rating across a substantial review base.","rank":1,"groupSize":8},{"id":"pf9","category":"Roofing","name":"Inland Roofing & Supply, Inc.","phone":null,"website":null,"address":"Coeur d'Alene, ID (service area)","zip":null,"rating":{"value":4.7,"count":94},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://homeadvisor.com/tloc/Coeur-d-Alene-ID/Roofing-Install-or-Repair"}],"note":"HomeAdvisor's listing states the business has operated only since 2024, which is unusual given its comparatively high review count (94) for such a short history — worth verifying before relying on it.","desc":"Roofing company serving the Coeur d'Alene area, with the highest review volume found among local HomeAdvisor-listed roofers in this search.","rank":2,"groupSize":8},{"id":"pf10","category":"Roofing","name":"New Heights Roofing, LLC","phone":null,"website":null,"address":"2785 W Seltice Way, Suite A, Post Falls, ID 83854","zip":"83854","rating":{"value":4.64,"count":80},"ratingSource":"ProvenExpert","sources":[{"type":"listing","url":"https://www.provenexpert.com/en-us/new-heights-roofing/"},{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/new-heights-roofing-llc-reviews-1.htm"}],"note":"Phone number is inconsistent across at least five directory sources: (208) 758-3161 (BuildZoom), (208) 559-6442 (Cortera), (208) 415-1846 (a Velux locations page), 855-766-3278 (LevelSet), and (208) 427-9805 (a landing page citing both Post Falls, ID and Spokane Valley, WA offices) — confirm directly via the company before calling. The 4.64/80 figure is ProvenExpert's cross-platform aggregate (sourced from Yelp, Bark, HomeStars, and Thumbtack), not a single-platform score; Angi separately shows about 4.6.","desc":"Roofing contractor based in Post Falls (also associated with a Spokane Valley, WA office) offering residential roofing installation and repair.","rank":3,"groupSize":8},{"id":"pf11","category":"Roofing","name":"Apex Roofing, LLC","phone":null,"website":null,"address":"Coeur d'Alene, ID (service area)","zip":null,"rating":{"value":4.7,"count":56},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://homeadvisor.com/tloc/Coeur-d-Alene-ID/Roofing-Install-or-Repair"}],"note":"Offers warranties per its own HomeAdvisor listing (self-reported, not independently verified); address/phone not confirmed.","desc":"Roofing company serving the Coeur d'Alene area, offering installation and repair with manufacturer/workmanship warranties per its own listing.","rank":4,"groupSize":8},{"id":"pf12","category":"Roofing","name":"Western Construction & Roofing LLC","phone":null,"website":null,"address":"Post Falls, ID 83854 (exact street address unconfirmed)","zip":"83854","rating":{"value":5,"count":45},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/rated.WESTERNCONSTRUCTION.116322425.html"},{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/western-construction-roofing-llc-reviews-1.htm"}],"note":"Review count varies by source: 42 (Angi), 45 and 53 (different HomeAdvisor snippets) — same 5.0 star rating but counts aren't reconcilable from search results alone. A BBB search snippet appeared to blend text from neighboring listings, so the street address could not be confirmed cleanly.","desc":"Roofing and construction contractor serving Post Falls and North Idaho; its HomeAdvisor profile notes a Super Service Award.","rank":5,"groupSize":8},{"id":"pf13","category":"Roofing","name":"Glacier Property Solutions","phone":null,"website":null,"address":"Coeur d'Alene, ID (service area)","zip":null,"rating":{"value":4.6,"count":51},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://homeadvisor.com/tloc/Coeur-d-Alene-ID/Roofing-Install-or-Repair"}],"note":"Address and phone not independently confirmed beyond HomeAdvisor's service-area listing.","desc":"Roofing and property services contractor serving the Coeur d'Alene area.","rank":6,"groupSize":8},{"id":"pf14","category":"Roofing","name":"Keep It Simple Roofing & Construction","phone":null,"website":null,"address":"Coeur d'Alene, ID (service area)","zip":null,"rating":{"value":4.8,"count":21},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://homeadvisor.com/tloc/Coeur-d-Alene-ID/Roofing-Install-or-Repair"}],"note":"Smaller review sample (21) than several higher-volume competitors, which lowers its weighted rank despite a strong rating.","desc":"Roofing and general construction contractor serving the Coeur d'Alene area.","rank":7,"groupSize":8},{"id":"pf15","category":"Roofing","name":"North Idaho Exteriors","phone":"(208) 215-4440","website":null,"address":"Post Falls, ID 83854-5590 (street address not shown in search results)","zip":"83854","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://www.bbb.org/us/id/post-falls/profile/roofing-contractors/north-idaho-exteriors-1296-1000035526"}],"note":"BBB lists this company as A+ with accreditation since March 2021 and about 10 years in business — that is BBB's own accreditation grade, not a customer star rating, and no numeric customer rating was found. The phone number (208) 215-4440 appeared adjacent to this listing in a jumbled search snippet and was not clearly and directly tied to it, so treat it as unconfirmed until verified on BBB's site directly.","desc":"Roofing contractor (also listed as a general/residential contractor) based in Post Falls, BBB-accredited with an A+ rating.","rank":8,"groupSize":8},{"id":"pf16","category":"HVAC & Furnace","name":"Andy's Heating, Cooling & Stove Shoppe","phone":null,"website":null,"address":"7800 N Government Way, Dalton Gardens, ID 83815 (serves the Coeur d'Alene area)","zip":"83815","rating":{"value":4.92,"count":861},"ratingSource":"Experience.com","sources":[{"type":"listing","url":"https://www.experience.com/reviews/andys-22662642"},{"type":"listing","url":"https://www.carrier.com/us/en/residential/dealers/id/coeur-d-alene/7800-n-government-way-3226-loc"}],"note":"Carrier's dealer locator page for this same business separately states '1,369 Google Reviews' (count only, no star value shown there) — a different count than Experience.com's 861, likely reflecting different snapshots or platforms. Listed under slightly different names across directories ('Andy's Heating and Cooling and Stove Shoppe' on Carrier; 'Andy's Heating, Cooling & Electrical' on the CDA Chamber directory), and two different phone numbers appear: (208) 209-5529 (Carrier) vs (208) 772-6464 (Yellow Pages) — confirm before calling.","desc":"Carrier Factory Authorized HVAC dealer based in Dalton Gardens serving the Coeur d'Alene area, offering furnace, AC, heat pump, and ductless mini-split installation, repair, and maintenance, plus a retail stove shop.","rank":1,"groupSize":7},{"id":"pf17","category":"HVAC & Furnace","name":"Comfort Heating, Cooling, Electrical & Plumbing","phone":null,"website":null,"address":"3620 E Covington Ave, Post Falls, ID 83854","zip":"83854","rating":{"value":4.9,"count":1121},"ratingSource":"Yext","sources":[{"type":"listing","url":"https://directory.yext.com/en/comfort-heating-cooling-electrical-plumbing-369387407"},{"type":"listing","url":"https://voolt.pro/idaho/post-falls/electrical-hvac/comfort-heating-cooling-electrical/"}],"note":"Rating figures vary widely by platform: a Yext directory listing shows 4.9 from 1,121 reviews, a Voolt directory listing shows 4.9 from 1,409 reviews, while a MapQuest-hosted page cites a Yelp rating of only 4.5 from 19 reviews for what appears to be the same business (and that Yelp listing may be marked closed) — these were not independently reconciled, so treat the large aggregate counts with some caution. BBB separately gives the company a letter grade of A- (its own accreditation grade, not a customer rating). No phone number found in search results.","desc":"Multi-trade home services company offering heating, cooling, electrical, and plumbing work in Post Falls, operating in the area since 1993 per its own listing.","rank":2,"groupSize":7},{"id":"pf18","category":"HVAC & Furnace","name":"J.A. Bertsch Heating & Cooling","phone":"(208) 635-5480","website":null,"address":"3645 N Government Way, Coeur d'Alene, ID 83815","zip":"83815","rating":{"value":4.6,"count":174},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://business.cdachamber.com/list/member/j-a-bertsch-heating-cooling-8653"},{"type":"listing","url":"https://www.carrier.com/us/en/residential/dealers/id/coeur-d-alene/3645-n-government-way-153444-loc"}],"note":"Carrier's dealer page lists a different phone number, (208) 635-0414, for the same Government Way location than the Coeur d'Alene Chamber's (208) 635-5480 — confirm before calling. A separate aggregator (This Old House) cites '1,410 customer reviews' for a similarly named business, which could not be reconciled with the 174-review HomeAdvisor figure, so the larger figure was not used.","desc":"Family-owned HVAC and electrical services company based in Coeur d'Alene, offering furnace and AC installation, repair, and maintenance, with 24/7 emergency service per its own listing.","rank":3,"groupSize":7},{"id":"pf19","category":"HVAC & Furnace","name":"Monaghan Mechanical, Inc.","phone":null,"website":null,"address":"3646 N Cederblom St, Coeur d'Alene, ID 83815 (a Hayden address, 8903 N Davis Cir, Hayden, ID 83835, also appears for this company in other directories)","zip":"83815","rating":{"value":5,"count":10},"ratingSource":"Bryant (dealer page)","sources":[{"type":"listing","url":"https://www.bryant.com/en/us/dealers/id/coeur-d-alene/3646-n.-cederblom-street-bry-9014151-loc"}],"note":"Review counts are very small and vary by platform: 5.0 from 10 reviews (Bryant dealer page), 5.0 from 4 reviews (Birdeye), 5.0 from 1 review (BuildZoom) — the perfect average should be weighed cautiously given the small samples. Two different addresses appear across directories (Coeur d'Alene and Hayden), which may reflect multiple office locations or an outdated listing.","desc":"Bryant-dealer HVAC contractor serving the Coeur d'Alene/Hayden area, offering furnace, AC, heat pump, and ductless mini-split installation, repair, and maintenance.","rank":4,"groupSize":7},{"id":"pf20","category":"HVAC & Furnace","name":"Lake City Heating and Cooling","phone":null,"website":null,"address":"Coeur d'Alene, ID (service area)","zip":null,"rating":{"value":5,"count":5},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/coeur-d-alene/lake-city-heating-and-cooling-reviews-4843856.htm"}],"note":"Perfect rating is based on only 5 reviews — a small sample, which lowers its weighted rank versus higher-volume competitors.","desc":"HVAC contractor serving the Coeur d'Alene area for heating and cooling installation and repair.","rank":5,"groupSize":7},{"id":"pf21","category":"HVAC & Furnace","name":"Storm Mechanical LLC","phone":null,"website":null,"address":"Coeur d'Alene, ID (service area)","zip":null,"rating":{"value":5,"count":2},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/coeur-d-alene/storm-mechanical-llc-reviews-7440377.htm"}],"note":"Perfect rating based on only 2 reviews — too small a sample to weigh heavily; ranked last among rated businesses in this category.","desc":"HVAC contractor serving the Coeur d'Alene area.","rank":6,"groupSize":7},{"id":"pf22","category":"HVAC & Furnace","name":"Building Comfort LLC","phone":null,"website":null,"address":"Post Falls, ID (service area)","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/building-comfort-llc-reviews-4899079.htm"}],"note":"No numeric rating or review count found in search results; appears only in Angi/BBB directory listings without a visible score.","desc":"HVAC contractor listed as serving the Post Falls area, per Angi and BBB directory listings.","rank":7,"groupSize":7},{"id":"pf23","category":"Electrical","name":"Scotty's Electric Company","phone":"(208) 659-0391","website":null,"address":"Service area: Post Falls, Hayden, Rathdrum, and Coeur d'Alene, ID (directories list the business as based in Hayden, ID)","zip":null,"rating":{"value":4.5,"count":117},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/hayden/scottys-electric-company-reviews-1.htm"},{"type":"listing","url":"https://homeyou.com/scottys-electric-hayden-id"},{"type":"listing","url":"https://business.google.com/v/scottys-electric-co/016425345089985470876/54d7/_"}],"note":"Highest review count of any electrician found for the area. Angi/HomeYou list it as based in Hayden rather than Post Falls proper; phone number placement in one directory was ambiguous and business hours conflict between two listings (24-hr Tue-Fri on Google vs 7am-4pm weekdays on Angi) - confirm before relying on either.","desc":"A long-running (in business since 1998) residential electrician serving Post Falls, Hayden, Rathdrum and Coeur d'Alene, offering general electrical repair, installation and emergency service with free estimates.","rank":1,"groupSize":7},{"id":"pf24","category":"Electrical","name":"Mr. Electric of Spokane (also listed as Mr. Electric of Spokane and Coeur d'Alene)","phone":null,"website":"https://mrelectric.com/coeur-d-alene","address":"Service area: Spokane County, WA and Kootenai County, ID (national franchise; no single confirmed street address)","zip":null,"rating":{"value":4.6,"count":85},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/hayden/mr-electric-of-spokane-and-coeurdalene-reviews-9458551.htm"},{"type":"website","url":"https://mrelectric.com/coeur-d-alene"},{"type":"listing","url":"https://www.bbb.org/us/id/hayden/category/electrical"}],"note":"National franchise brand; BBB separately lists an A+ letter grade (not a star rating) for the Kootenai County service area. No specific phone number or street address could be confirmed from search results - use the website's contact/scheduling page.","desc":"Franchise electrical contractor serving Spokane County, WA and Kootenai County, ID, including Coeur d'Alene and surrounding North Idaho, offering residential and commercial electrical repair, panel work, and emergency service.","rank":2,"groupSize":7},{"id":"pf25","category":"Electrical","name":"Glacier Bay Electric, LLC","phone":null,"website":null,"address":"Service area: Post Falls, ID","zip":null,"rating":{"value":4.5,"count":20},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://www.angi.com/companylist/us/id/post-falls/electrical.htm"}],"note":"Individual profile URL was not directly retrieved; rating/review count and in-business-since-2015 detail come from an aggregated Angi Post Falls electrical-category summary, not a standalone page view. No phone or street address found.","desc":"Post Falls-area electrical contractor (in business since 2015) listed on Angi for residential electrical work.","rank":3,"groupSize":7},{"id":"pf26","category":"Electrical","name":"Resurrection Electric","phone":null,"website":null,"address":"Service area: Coeur d'Alene, ID","zip":null,"rating":{"value":5,"count":10},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://match.angi.com/rated.ResurrectionElectric.143030779.html"},{"type":"listing","url":"https://angi.com/companylist/us/id/coeur-dalene/resurrection-electric-reviews-1.htm"}],"note":"In business only since 2023 and rating rests on a small sample (10 reviews), so the perfect score could shift quickly as more reviews come in; ranked below higher-volume competitors despite the higher star value.","desc":"Newer Coeur d'Alene electrical contractor (established 2023) offering residential electrical services, listed on Angi/HomeAdvisor.","rank":4,"groupSize":7},{"id":"pf27","category":"Electrical","name":"Connection Electric LLC","phone":null,"website":null,"address":"Service area: Coeur d'Alene, ID","zip":null,"rating":{"value":5,"count":7},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/coeur-d-alene/connection-electric-llc-reviews-1.htm"}],"note":"Very small review count (7); a perfect score here is less statistically meaningful than competitors with larger samples.","desc":"Coeur d'Alene electrical contractor listed on HomeAdvisor/Angi for residential electrical work.","rank":5,"groupSize":7},{"id":"pf28","category":"Electrical","name":"Parker Electric Inc.","phone":"(208) 661-8310","website":null,"address":"2424 Pearson Way, Post Falls, ID 83854 (unverified per directory) — an Angi listing instead gives a mailing address of PO Box 3231, Hayden, ID 83835","zip":"83854","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://voolt.pro/idaho/post-falls/electrical-hvac/parker-electric"},{"type":"listing","url":"https://mapquest.com/us/idaho/parker-electric-354182957"},{"type":"listing","url":"https://reviews.birdeye.com/parker-electric-167341830681787"},{"type":"listing","url":"https://angi.com/companylist/us/id/hayden/parker-electric-reviews-4884611.htm"}],"note":"No numeric star rating could be confirmed; only a BBB A+ letter grade was found, which is not a review/star rating. Street address is disputed between a Post Falls address (explicitly marked \"unverified\" by the directory that listed it) and a Hayden, ID PO Box from Angi - confirm directly before relying on either. Has a Birdeye reviews page but a specific score was not captured.","desc":"Electrical contractor serving Post Falls and the surrounding area; BBB lists it as an A+-rated electrical contractor.","rank":6,"groupSize":7},{"id":"pf29","category":"Electrical","name":"Next Gen Electric, LLC","phone":"(208) 765-9473","website":"https://www.nextgencda.com","address":"3645 N Cederblom St, Coeur d'Alene, ID 83815 (an older source instead lists 311 E Coeur d'Alene Ave, Suite C, which appears outdated; BBB also lists a PO Box 180, Coeur d'Alene, ID 83816)","zip":"83815","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://phoenix.aws.mapquest.com/us/idaho/next-gen-electric-365187883"},{"type":"listing","url":"https://findenergy.com/solar/next-gen-electric/"},{"type":"website","url":"https://www.nextgencda.com"}],"note":"BBB lists an A+ letter grade, not a numeric star rating, so rating is left null. Several of the sourced listings (SolarReviews, FindEnergy, EnfSolar) frame this company primarily as a solar installer rather than a general electrician - confirm it covers standard residential electrical work before hiring. Phone and the Cederblom Street address agree across the newer sources.","desc":"Coeur d'Alene-based electrical contractor serving Northern Idaho; appears in both general electrical and solar-installation directories.","rank":7,"groupSize":7},{"id":"pf30","category":"Plumbing","name":"A River City Plumbing Service (LLC)","phone":"(208) 659-6565","website":null,"address":"729 N Dundee Dr, Post Falls, ID 83854 (BuildZoom) — a separate plumber directory instead lists 5425 E Poleline Ave, Post Falls, ID 83854","zip":"83854","rating":{"value":4.9,"count":null},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.buildzoom.com/contractor/a-river-city-plumbing-service"},{"type":"listing","url":"https://www.homeadvisor.com/rated.ARiverCityPlumbing.111187769.html"},{"type":"listing","url":"https://www.bestprosintown.com/id/post-falls/a-river-city-plumbing-service-/"}],"note":"HomeAdvisor states the business 'is currently rated 4.9 overall out of 5' without a clear review count in the retrieved snippet; a separate, lower-quality aggregator page claimed 458 reviews, which could not be verified as accurate and may be inflated or scraped from an unrelated dataset, so review count is left null rather than reporting an unverified number. Street address is also disputed between two directories (both in Post Falls, 83854). Self-reported '23-27 years of experience' claims (BuildZoom says 23, the company's own description says 27) are unverified.","desc":"Post Falls-based plumbing company advertising 24-hour availability and over two decades of experience, offering general residential plumbing repair and service.","rank":1,"groupSize":6},{"id":"pf31","category":"Plumbing","name":"My Guy Plumbing & Service, Inc.","phone":"(208) 770-7233","website":null,"address":"PO Box 3458, Post Falls, ID (BBB listing shows a ZIP of 83877, which does not match Post Falls' standard ZIP of 83854 - likely a data error; a separate blog lists a street address of 307 W Mullan Ave, Post Falls, ID 83877, but that BBB page associates that street address with a different business)","zip":null,"rating":{"value":4.9,"count":38},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/write-a-review/53534756/"},{"type":"listing","url":"https://match.angi.com/rated.MyGuyPlumbing.53534756.html"}],"note":"Rating is inconsistent across listings: one HomeAdvisor-style page shows 4.9 from 38 reviews (used here) while another shows 5.0 from 31 reviews. Founding date also conflicts (2015 vs. 2021 'in business since'). ZIP code appearing in search results (83877) does not match Post Falls' real ZIP (83854), so zip is left null pending confirmation; the street address found may belong to a different company per BBB's own page layout.","desc":"Post Falls/Coeur d'Alene-area residential plumbing service; reviewers describe positive experiences with the owner's knowledge and responsiveness.","rank":2,"groupSize":6},{"id":"pf32","category":"Plumbing","name":"Method Plumbing","phone":null,"website":null,"address":"Service area: Coeur d'Alene, ID","zip":null,"rating":{"value":5,"count":11},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/c.Plumbing.Coeur_d%20alene.ID.-12058.html"}],"note":"Figures come from an aggregated HomeAdvisor Coeur d'Alene plumbing-category page rather than an individually retrieved profile; no phone or address was captured. Small review count (11).","desc":"Coeur d'Alene-area plumber listed on HomeAdvisor, offering general plumbing repair and emergency service.","rank":3,"groupSize":6},{"id":"pf33","category":"Plumbing","name":"Straight Shooter Plumbing and Rooter","phone":null,"website":null,"address":"Service area: Coeur d'Alene, ID","zip":null,"rating":{"value":4.6,"count":9},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/c.Plumbing.Coeur_d%20alene.ID.-12058.html"}],"note":"Figures come from the same aggregated HomeAdvisor category page as Method Plumbing above, not an individually retrieved profile. Very small review count (9); no phone or address captured.","desc":"Coeur d'Alene-area plumbing company listed on HomeAdvisor for general plumbing and rooter/drain service.","rank":4,"groupSize":6},{"id":"pf34","category":"Plumbing","name":"Mr. Rooter Plumbing (of Coeur d'Alene, serving Post Falls)","phone":"(208) 668-0007","website":"https://www.mrrooter.com/cda/","address":"Franchise office serving Post Falls and Kootenai County from Coeur d'Alene, ID; no specific street address found","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"website","url":"https://www.mrrooter.com/locations/idaho/post-falls"},{"type":"website","url":"https://www.mrrooter.com/cda/"}],"note":"The company's own Post Falls page cites '180 Customer Reviews' but the retrieved content did not show an aggregate star score, so rating is left null rather than guessed. A promotional offer shown on the site listed an expiration date of 09/30/2025, suggesting some page content may be stale - confirm current pricing/offers directly.","desc":"National plumbing franchise with a Coeur d'Alene location serving Post Falls and Kootenai County, offering drain, sewer and general plumbing repair with 24/7 scheduling.","rank":5,"groupSize":6},{"id":"pf35","category":"Plumbing","name":"Scott's Plumbing LLC","phone":"(208) 999-7788","website":null,"address":"1420 E 3rd Ave # 3, Post Falls, ID 83854 (most consistent across BBB pages; a separate BBB snippet lists only a 83854-7019 ZIP with no street, and another distinct BBB entry for a similarly-named business shows a Coeur d'Alene address)","zip":"83854","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://www.homeadvisor.com/rated.ScottsPlumbingLLC.156481655.html"},{"type":"listing","url":"https://www.bbb.org/us/id/post-falls/category/plumber"}],"note":"BBB lists this business with an A+ letter grade (not a star rating), so rating is left null; a HomeAdvisor profile exists but no numeric score was captured in search results. Phone number's association with this specific listing was ambiguous in the page layout returned by search - confirm directly. Advertises 26 years in business (self-reported, unverified) serving Coeur d'Alene/Spokane.","desc":"Post Falls-based plumbing company advertising decades of experience and emergency plumbing services for the Kootenai County/Spokane area.","rank":6,"groupSize":6},{"id":"pf36","category":"Handyman","name":"Choice Marketing, Corp.","phone":null,"website":null,"address":"Service area: Post Falls, ID","zip":null,"rating":{"value":4.9,"count":65},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://match.angi.com/c.Handyman-Services.Post_Falls.ID.-12039.html"}],"note":"Found via an aggregated HomeAdvisor/Angi Post Falls handyman-category summary rather than an individually retrieved company profile page; no phone, address, or website was captured. The corporate name is unusual for a handyman trade - confirm what this listing actually covers before contacting. Listed as in business since 2007, offering free estimates and warranties (self-reported, unverified).","desc":"Post Falls-area handyman/home-repair service listed on HomeAdvisor with the highest review volume found for this trade category in the area.","rank":1,"groupSize":7},{"id":"pf37","category":"Handyman","name":"Timberline Services, LLC","phone":null,"website":null,"address":"1315 E Coeur d'Alene Ave, Coeur d'Alene, ID 83814 (per a single Angi profile listing - not independently confirmed elsewhere)","zip":"83814","rating":{"value":4.92,"count":32},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://www.homeadvisor.com/rated.TimberlineServicesLLC.24938719.html"},{"type":"listing","url":"https://match.angi.com/rated.TimberlineServicesLLC.24938719.html"}],"note":"Same rating/review count appears on both Angi and HomeAdvisor profiles. No phone number found in search results. Listing notes the business does not offer emergency service.","desc":"Coeur d'Alene-based handyman service (about 9 years in business) performing general home repairs, door installation/repair, and small projects.","rank":2,"groupSize":7},{"id":"pf38","category":"Handyman","name":"Red Beard Handyman Services","phone":null,"website":null,"address":"PO Box 1082 (listed under Athol, ID in Angi's directory, though the business also surfaces in Coeur d'Alene-area handyman searches)","zip":null,"rating":{"value":5,"count":21},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://match.angi.com/rated.RedBeardHandyman.80757085.html"},{"type":"listing","url":"https://angi.com/companylist/us/id/athol/red-beard-handyman-services-reviews-1.htm"}],"note":"Directory location (Athol, ID) is somewhat outside the core Post Falls/Coeur d'Alene area but within North Idaho/Kootenai County region; confirm it actually services Post Falls/CDA before hiring. No phone number found. Self-reported '21-22 years of experience' is unverified.","desc":"North Idaho handyman service (based near Athol, ID) offering general home repair, with a perfect rating from a modest review sample.","rank":3,"groupSize":7},{"id":"pf39","category":"Handyman","name":"Northwest Home Repair and Inspections, LLC","phone":null,"website":null,"address":"510 South Clearwater Loop, Suite 100, Post Falls, ID 83854 (per Angi) — BBB instead lists 23875 N McKenzie Dr, Rathdrum, ID 83858","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://match.angi.com/rated.NorthwestHomeRepairand.125129452.html"},{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/northwest-home-repair-and-inspections-llc-reviews-1.htm"}],"note":"Address conflicts between Angi (Post Falls) and BBB (Rathdrum), and the BBB listing is explicitly marked not accredited. Angi shows 14 reviews and a '5.0 responsiveness score,' but that appears to be a sub-metric rather than a confirmed overall star average, so it was not reported as the headline rating.","desc":"Post Falls/Rathdrum-area handyman and home-inspection business; reviewers on Angi praised the owner's communication and attention to detail.","rank":4,"groupSize":7},{"id":"pf40","category":"Handyman","name":"TruBlue of North Idaho","phone":"(208) 504-2581","website":null,"address":"212 W Ironwood Dr Ste D PMB 215, Coeur d'Alene, ID 83814-1403","zip":"83814","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://www.bbb.org/us/id/category/home-repair"},{"type":"search","url":"https://www.spokanejournal.com/articles/923-trublue-home-care-service-opens-in-coeur-d-alene"}],"note":"BBB lists an A+ letter grade, not a star/review rating. A second BBB-linked page showed a different phone number ((253) 606-2310) for what appears to be the same listing - the (208) number is used here as it appeared more frequently. Franchise of TruBlue Inc., reported by the Spokane Journal to have opened in Coeur d'Alene in 2021, serving Coeur d'Alene, Post Falls, Hayden, Rathdrum, and Athol. Also performs aging-in-place/home-care services in addition to general handyman work.","desc":"Franchise handyman and home-maintenance service covering Coeur d'Alene, Post Falls, Hayden, Rathdrum and Athol, including general repairs and senior aging-in-place home modifications.","rank":5,"groupSize":7},{"id":"pf41","category":"Handyman","name":"Kootenai County Handyman","phone":null,"website":null,"address":"Service area: Coeur d'Alene and North Idaho","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://www.bbb.org/us/id/coeur-d-alene/profile/remodel-contractors/kootenai-county-handyman-1296-1000178300"}],"note":"BBB-accredited since 2/11/2025 with an A+ letter grade (not a star rating). No phone, street address, or customer review count was found in search results - confirm directly via the BBB profile.","desc":"North Idaho handyman and remodeling contractor offering general repairs, decks, and fencing, per its BBB profile.","rank":6,"groupSize":7},{"id":"pf42","category":"Handyman","name":"Lone Larch Services, LLC","phone":null,"website":null,"address":"Service area: within a 50-mile radius of Post Falls, ID","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://bbb.org/us/id/post-falls/category/handyman"}],"note":"BBB lists an A+ letter grade (not a star rating). No phone number, street address, or review count was found in search results - only a defined 50-mile service radius around Post Falls.","desc":"Handyman service covering a 50-mile radius around Post Falls, ID, per its BBB listing.","rank":7,"groupSize":7},{"id":"pf43","category":"Windows & Doors","name":"Elite Construction & Remodeling","phone":null,"website":null,"address":"Serves Coeur d'Alene, ID and surrounding areas","zip":null,"rating":{"value":4.7,"count":97},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/c.Windows.Coeur_d_Alene.ID.-12080.html"}],"note":"No street address found in available listings; contact details not confirmed beyond HomeAdvisor profile summary.","desc":"General contractor/remodeler offering window replacement among other remodeling services in the Coeur d'Alene area.","rank":1,"groupSize":8},{"id":"pf44","category":"Windows & Doors","name":"Equity Builders of Columbia Basin","phone":null,"website":null,"address":"Serves Coeur d'Alene, ID and surrounding areas","zip":null,"rating":{"value":4.9,"count":45},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/c.Windows.Coeur_d_Alene.ID.-12080.html"}],"note":"No confirmed street address; name suggests a regional (Columbia Basin) builder with a local service presence rather than a dedicated storefront.","desc":"Building/remodeling contractor offering window replacement services to the Coeur d'Alene area.","rank":2,"groupSize":8},{"id":"pf45","category":"Windows & Doors","name":"Fireside Windows, LLC","phone":null,"website":null,"address":"Serves Post Falls, ID area","zip":null,"rating":{"value":4.9,"count":10},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://match.angi.com/rated.pteranodonimagescom.92927965.html"}],"note":"Small review sample (10); one visible homeowner review praised siding and window replacement work.","desc":"Local windows and siding replacement contractor serving the Post Falls area.","rank":3,"groupSize":8},{"id":"pf46","category":"Windows & Doors","name":"Modern Glass Company","phone":"(208) 765-1644","website":null,"address":"3727 W Industrial Loop, Coeur d'Alene, ID 83815","zip":"83815","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://startpage.mapquest.com/us/idaho/modern-glass-company-10235614"},{"type":"listing","url":"https://business.cdachamber.com/list/member/modern-glass-company-615"},{"type":"listing","url":"https://www.milgard.com/dealer-profile/idaho/coeur-dalene/modern-glass-co"}],"note":"BBB lists an A+ rating but the business is not BBB-accredited; no aggregate star rating (Google/Yelp/Angi) was found in available sources. A separate directory listed a different (likely outdated) address, so the chamber-directory address above is preferred. A MapQuest entry flagged the business as 'Closed,' which may be stale.","desc":"Retail glass, window and door company; a Milgard dealer offering window replacement, glass showers, and mirrors with free assessments.","rank":4,"groupSize":8},{"id":"pf47","category":"Windows & Doors","name":"A&L Homes LLC (Window World of North Idaho)","phone":"(208) 264-3292","website":null,"address":"11359 N Government Way, Hayden, ID 83835","zip":"83835","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://prod.bbb.org/us/id/hayden/profile/windows/al-homes-llc-1296-18001420"},{"type":"listing","url":"https://www.houzz.com/professionals/window-sales-and-installation/aandl-homes-window-world-pfvwus-pf~665179840"}],"note":"BBB-accredited, A+ rating. Serves Kootenai and Spokane counties (windows, siding, patio/entry doors). A separate Houzz listing under a similar name shows a different phone and a Liberty Lake, WA location — may be a related but distinct Window World entity; treat with some caution. No numeric star rating found.","desc":"Window World-affiliated dealer selling and installing vinyl windows, siding, and entry/patio doors across North Idaho.","rank":5,"groupSize":8},{"id":"pf48","category":"Windows & Doors","name":"CDA Glass Inc","phone":"(208) 667-6494","website":null,"address":"1523 N 4th St, Coeur d'Alene, ID 83814","zip":"83814","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://phoenix.aws.mapquest.com/us/idaho/cda-glass-10233792"},{"type":"listing","url":"https://www.yellowpages.com/worley-id/windows"},{"type":"listing","url":"https://www.experience.com/reviews/cda-22666866"}],"note":"BBB lists an A+ rating but not accredited. Reviews are mixed — one MapQuest reviewer reported a bad experience with a custom door's color, while others described quick turnarounds. Listings disagree on the company's age (54 vs. 55 years), a minor inconsistency.","desc":"Longtime local glass shop offering retail glass, window and door glass, mirrors, shower enclosures, and commercial glass work.","rank":6,"groupSize":8},{"id":"pf49","category":"Windows & Doors","name":"Northwest Window & Door","phone":"(509) 535-4279","website":null,"address":"PO Box 141925, Spokane Valley, WA 99214 (service area reported to include Kootenai County, ID)","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://www.buildzoom.com/contractor/northwest-window-door"}],"note":"BBB-accredited, A+ rating, but the company's primary address is a Spokane Valley, WA PO Box, not a Kootenai County address — treat the Idaho service claim as a service-area statement rather than a local office. Two different BBB category pages showed possible Hayden and Coeur d'Alene street addresses for a same-named business, but the match to this exact company could not be confirmed, so those addresses are omitted.","desc":"Window and door installation company based in the Spokane, WA area that reports serving Kootenai County, ID as part of its service territory.","rank":7,"groupSize":8},{"id":"pf50","category":"Windows & Doors","name":"DaBella","phone":null,"website":null,"address":"Serves Post Falls, ID area","zip":null,"rating":{"value":3.9,"count":250},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://www.angi.com/companylist/us/id/post-falls/windows.htm"}],"note":"Large national home-improvement company with a high review volume but a comparatively lower rating (3.9) than the smaller local firms above; ranked last despite high review count because the rating itself is noticeably weaker.","desc":"National home improvement/replacement company (windows, siding, roofing) operating in the Post Falls/Coeur d'Alene market.","rank":8,"groupSize":8},{"id":"pf51","category":"Painting","name":"James Painting LLC","phone":null,"website":null,"address":"Service area: Post Falls, Hauser, Hayden, Spokane, and Coeur d'Alene","zip":null,"rating":{"value":5,"count":84},"ratingSource":"Google","sources":[{"type":"listing","url":"https://business.google.com/v/james-painting-llc/01188754547515292694/0e88/_"}],"note":"Rating explicitly comes from the business's Google Business Profile. No street address or phone number was found in available sources; also appears associated with the name 'Mitchell Brothers Painting.'","desc":"Residential/commercial painting contractor serving the Post Falls and Coeur d'Alene area, including custom door painting.","rank":1,"groupSize":8},{"id":"pf52","category":"Painting","name":"High Performance Painting and Drywall, LLC","phone":null,"website":null,"address":"Serves Coeur d'Alene, ID and surrounding areas","zip":null,"rating":{"value":4.7,"count":38},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/c.Painting.Coeur_d_Alene.ID.-12054.html"}],"note":"Largest review count among HomeAdvisor-listed painters checked for this area; no street address found.","desc":"Painting and drywall contractor offering interior/exterior painting and drywall repair in the Coeur d'Alene area.","rank":2,"groupSize":8},{"id":"pf53","category":"Painting","name":"Get R Done Painting","phone":null,"website":null,"address":"Serves Coeur d'Alene, ID and surrounding areas","zip":null,"rating":{"value":4.5,"count":30},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/c.Painting.Coeur_d_Alene.ID.-12054.html"}],"note":"Listing notes an ~8-hour average response time; no street address found.","desc":"Residential painting contractor serving the Coeur d'Alene area.","rank":3,"groupSize":8},{"id":"pf54","category":"Painting","name":"River View Painting","phone":null,"website":null,"address":"Service area listed as both Post Falls, ID and Spokane, WA (interiors/exteriors)","zip":null,"rating":{"value":4.6,"count":21},"ratingSource":"Thumbtack","sources":[{"type":"listing","url":"https://www.thumbtack.com/id/post-falls/interior-painting/river-view-painting-interiors-exterior/service/509423870331953152"},{"type":"listing","url":"https://www.thumbtack.com/wa/spokane/interior-painting/river-view-painting/service/509423870331953152"}],"note":"The same Thumbtack service ID appears under both a Post Falls, ID and a Spokane, WA listing, so it's ambiguous whether this is a single business serving both areas or a cross-listed profile; treat the Post Falls service-area claim with some caution.","desc":"Interior and exterior residential painting service listed on Thumbtack, serving the Post Falls/Spokane region.","rank":4,"groupSize":8},{"id":"pf55","category":"Painting","name":"Tru Image Painting LLC","phone":"(208) 660-6871","website":null,"address":"Serves Kootenai County, ID (Post Falls and Coeur d'Alene area)","zip":null,"rating":{"value":4.4,"count":16},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.bbb.org/us/id/coeur-d-alene/profile/painting-contractors/tru-image-painting-llc-1296-1000136806"},{"type":"listing","url":"https://bbb.org/us/id/post-falls/category/painting-contractors"}],"note":"BBB-accredited with an A+ rating; in business since 2018. A street address seen near this listing (7887 N Goodwater Loop, Coeur d'Alene) could not be confirmed as belonging to this specific company, so it is omitted.","desc":"Painting contractor offering interior and exterior painting with free estimates, serving Kootenai County including Post Falls.","rank":5,"groupSize":8},{"id":"pf56","category":"Painting","name":"Five Star Painting of Coeur d'Alene","phone":null,"website":null,"address":"Serves Coeur d'Alene, ID and surrounding areas","zip":null,"rating":{"value":4.7,"count":7},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/rated.FiveStarPainting.39833411.html"}],"note":"Very small review sample (7); listing shows an 'Approved Pro' badge on HomeAdvisor, which is a self-reported/platform marketing designation, not a verified license or insurance credential. National franchise brand with a local owner-operator, in business since 2022.","desc":"Local franchise location of the national Five Star Painting brand, offering interior/exterior painting with free estimates and warranties.","rank":6,"groupSize":8},{"id":"pf57","category":"Painting","name":"Best Painting Company (Coeur d'Alene | Post Falls | Spokane)","phone":null,"website":null,"address":"Serves Coeur d'Alene, Post Falls, and Spokane","zip":null,"rating":{"value":4.9,"count":22},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/coeur-d-alene/best-painting-companycoeur-dalenepost-falls-spokan-reviews-1.htm"},{"type":"listing","url":"https://angi.com/companylist/us/id/cda/best-painting-company-%7C-coeur-d%27alene-%7C-post-falls-%7C-spokane-reviews-10803796.htm"}],"note":"Rating is inconsistent across sources: one HomeAdvisor page shows 4.95/22 reviews and an Angi profile shows ~4.9 overall, but a separate HomeAdvisor page under a near-identical name shows only 4.2 overall — these may be duplicate or confused listings for the same or related businesses. Ranked below smaller, more consistently-sourced competitors due to this data conflict. An unconfirmed address (1142 N 5th Street) appeared in one listing but is omitted here.","desc":"Exterior and interior painting company (siding, trim, doors, fences, cabinets) serving the Coeur d'Alene/Post Falls/Spokane tri-area, in business since 2016.","rank":7,"groupSize":8},{"id":"pf58","category":"Painting","name":"GB Painting LLC","phone":"(208) 277-6502","website":null,"address":"Serves Coeur d'Alene, Post Falls, Hayden, and Sandpoint, ID","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://bbb.org/us/id/post-falls/category/painting-contractors"}],"note":"BBB-accredited, A+ rating. No numeric star rating (Google/Yelp/Angi/HomeAdvisor) found. A street address (7887 N Goodwater Loop, Coeur d'Alene 83815) appeared paired with this listing but could not be fully confirmed, so it is omitted; the phone number shown is the one most consistently associated with this BBB listing.","desc":"Painting contractor serving North Idaho communities including Coeur d'Alene, Post Falls, Hayden, and Sandpoint.","rank":8,"groupSize":8},{"id":"pf59","category":"Pressure Washing","name":"Choice Marketing, Corp.","phone":null,"website":null,"address":"Serves Coeur d'Alene, ID and surrounding areas","zip":null,"rating":{"value":4.7,"count":71},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://homeadvisor.com/c.powerwashing.Coeur_d_alene.ID.-14980.html"}],"note":"Highest review count found among local pressure washers; in business since 2007, offers warranties. No street address or phone found in available sources — unusual company name for a pressure-washing service, worth confirming directly.","desc":"Pressure washing service operating in the Coeur d'Alene area, in business since 2007.","rank":1,"groupSize":6},{"id":"pf60","category":"Pressure Washing","name":"Two Dogs Washing, LLC","phone":null,"website":"twodogswashing.com","address":"401 East 6th Avenue, Post Falls, ID","zip":"83854","rating":{"value":4.8,"count":30},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://match.angi.com/rated.TwoDogsWashing.128556994.html"}],"note":"Address zip code is inconsistent across sources: Angi lists ZIP 83854 while a BBB listing shows 83854-9623 for the same street address — minor discrepancy, likely just a ZIP+4 variant, but noted for caution. No phone number found.","desc":"Residential and commercial pressure washing company based in Post Falls.","rank":2,"groupSize":6},{"id":"pf61","category":"Pressure Washing","name":"River City Pressure Washing","phone":null,"website":null,"address":"Serves Coeur d'Alene, Hayden, and Post Falls, ID","zip":null,"rating":{"value":5,"count":11},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/rated.RiverCityPessureWashing.144238677.html"},{"type":"listing","url":"https://angi.com/companylist/us/id/coeur-dalene/river-city-pressure-washing-reviews-1.htm"}],"note":"Angi separately shows a 5.0 rating from only 6 reviews (vs. HomeAdvisor's 11) — same perfect rating, slightly different review counts across platforms, likely just different review pools per site. In business since 2019, offers free estimates. No phone/address found.","desc":"Pressure washing service covering Coeur d'Alene, Hayden, and Post Falls, in business since 2019.","rank":3,"groupSize":6},{"id":"pf62","category":"Pressure Washing","name":"Black Diamond Cleaning Co.","phone":null,"website":"blackdiamondcleaning.com (inferred from Trustpilot domain)","address":"Post Falls, ID (exact street address not found)","zip":null,"rating":{"value":4,"count":3},"ratingSource":"Trustpilot","sources":[{"type":"listing","url":"https://www.trustpilot.com/review/black-diamond-cleaning.com"}],"note":"Very small review sample (3 reviews in the last 12 months) — low confidence in this rating. Description suggests the company offers cleaning services beyond just pressure washing, so pressure washing may not be its primary focus.","desc":"Post Falls-based cleaning company offering pressure washing among other cleaning services.","rank":4,"groupSize":6},{"id":"pf63","category":"Pressure Washing","name":"CDA Softwash LLC","phone":null,"website":null,"address":"Serves Coeur d'Alene, Hayden, and Post Falls, ID","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://bbb.org/us/id/coeur-d-alene/category/pressure-washing"}],"note":"Listed on BBB but not BBB-accredited; no star rating found on any platform in available sources, and no phone/address retrieved.","desc":"Soft-washing/pressure-washing service covering Coeur d'Alene, Hayden, and Post Falls.","rank":5,"groupSize":6},{"id":"pf64","category":"Pressure Washing","name":"Inland NorthWash, LLC","phone":null,"website":null,"address":"Serves Post Falls, ID","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://bbb.org/us/id/post-falls/category/pressure-washing"}],"note":"Listed on BBB for the Post Falls pressure-washing category; no star rating or contact details found in available sources.","desc":"Pressure washing company listed as serving the Post Falls area.","rank":6,"groupSize":6},{"id":"pf65","category":"Garage Doors","name":"Overhead Door Company of Spokane-Coeur d'Alene","phone":"(208) 773-0502","website":null,"address":"420 E 5th Ave, Post Falls, ID 83854","zip":"83854","rating":{"value":4.89,"count":45},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/overhead-door-company-spokane-coeur-d'alene-reviews-2356179.htm"},{"type":"listing","url":"https://bbb.org/us/id/post-falls/category/garage-doors"},{"type":"listing","url":"https://serviceagent.ai/directory/idaho/post-falls/garage-door/overhead-door-company-of-spokane-coeur-d-alene/"}],"note":"Branded 'Overhead Door Company' (national franchise network), also appears as 'Overhead Door, Inc.' on BBB. Angi/HomeAdvisor shows 4.89 from 45 reviews; a third-party aggregator (ServiceAgent) separately reports 4.8 from 333 reviews, likely a Google-sourced figure it did not clearly label as Google, so that count is not used here.","desc":"Local branch of the long-running Overhead Door franchise network serving Post Falls/Coeur d'Alene; offers residential and commercial garage door installation, spring and roller/track repair, and opener installation.","rank":1,"groupSize":6},{"id":"pf66","category":"Garage Doors","name":"Precision Garage Door Service (Post Falls / Coeur d'Alene)","phone":"877-301-7474","website":"https://precisiondoor.net","address":"Serves Post Falls and Coeur d'Alene, ID (branch of Precision Door of Spokane; a service-area listing cites 306 N Spokane St Unit G, Post Falls, ID 83854, unconfirmed)","zip":"83854","rating":{"value":4.84,"count":31},"ratingSource":"company website","sources":[{"type":"website","url":"https://precisiondoor.net/locations/idaho/spokane/coeur-dalene"},{"type":"website","url":"https://precisiondoor.net/locations/idaho/spokane/coeur-dalene/post-falls/reviews"},{"type":"listing","url":"https://serviceagent.ai/directory/idaho/post-falls/garage-door/"}],"note":"Significant data inconsistency: the company's own Coeur d'Alene reviews page shows 4.84 from 31 reviews (dated mostly 2015-2018), while its own Post Falls-specific reviews page shows only 4.17 from 6 reviews. A separate aggregator (ServiceAgent) claims 4.9 from 463 reviews but attributes this to 'Google' without a verifiable Google Business Profile link, so that figure was not used. Could not confirm current phone/address for a distinct Post Falls branch vs. the Spokane-area parent.","desc":"Branch of the national Precision Door franchise offering garage door repair, spring replacement, opener installation, and new door sales in the Spokane/Coeur d'Alene/Post Falls market.","rank":2,"groupSize":6},{"id":"pf67","category":"Garage Doors","name":"North Idaho Garage Door, LLC","phone":"(833) 775-7546","website":null,"address":"570 S Clearwater Loop, Ste E, Post Falls, ID 83854","zip":"83854","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://bbb.org/us/id/post-falls/category/garage-doors"},{"type":"listing","url":"https://voolt.pro/idaho/post-falls/home-construction/north-idaho-garage-door/"}],"note":"BBB lists this business with an 'A' rating (BBB's own accreditation grade, not a star/review rating) and accredited status. No star rating or review count could be sourced for this business, so rating is null. A different phone number, (208) 417-3125, appeared near this listing in one search but another source attributed that number to a separate company ('Joe's Garage Door Repair, LLC'), so it is not used here.","desc":"Post Falls-based garage door company; BBB-accredited with an A grade, listed under garage door sales, installation, and repair.","rank":3,"groupSize":6},{"id":"pf68","category":"Garage Doors","name":"Garage Door Center (Spilker Pacific LLC, dba Garage Door Center)","phone":null,"website":"https://www.clopaydoor.com/dealers/garage-doors-post-falls-id-garage-door-center-inc-gdc","address":"808 W Mullan Ave, Post Falls, ID 83854","zip":"83854","rating":{"value":4.5,"count":117},"ratingSource":"Birdeye","sources":[{"type":"listing","url":"https://reviews.birdeye.com/garage-door-center-148917070593030"},{"type":"website","url":"https://www.clopaydoor.com/dealers/garage-doors-post-falls-id-garage-door-center-inc-gdc"},{"type":"listing","url":"https://startpage.mapquest.com/us/idaho/garage-door-center-inc-10240371"}],"note":"Caution: the Birdeye profile showing 4.5/117 is unclaimed by the business and its snippet referenced a different company name alongside it, so the review count may not cleanly belong to this exact business. A MapQuest listing separately showed only 7 Yelp reviews for the same address, and also flagged the location as possibly closed -- confirm current operating status before relying on this listing. No verified phone number found.","desc":"Family-owned, locally operated garage door dealer in Post Falls, in business since 1986; a Clopay master authorized dealer selling and installing residential garage doors.","rank":4,"groupSize":6},{"id":"pf69","category":"Garage Doors","name":"DJ's Overhead Doors","phone":null,"website":null,"address":"Serves Coeur d'Alene, ID area (exact address not confirmed)","zip":null,"rating":{"value":5,"count":20},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/sp/djs-overhead-doors"}],"note":"Name ambiguity: searches surfaced several similarly-named but apparently distinct HomeAdvisor profiles -- 'DJ's Overhead Doors' (5.0/20 reviews), 'DJ's Garage Doors LLC' (5.0/1 review), and 'DJ Doors, Inc.' (5.0/15 reviews) -- and it was not possible to confirm whether these are the same company, affiliated businesses, or unrelated. This entry reflects the listing with the largest review count; treat the exact business identity and phone number as unverified until confirmed directly.","desc":"Garage door installation and repair business serving the Coeur d'Alene area, including garage door opener installation and door repair/installation per its HomeAdvisor profile.","rank":5,"groupSize":6},{"id":"pf70","category":"Garage Doors","name":"Garage Gecko","phone":"(509) 606-1143","website":null,"address":"512 E Ermina Ave, Unit 1, Coeur d'Alene, ID (HomeAdvisor-listed service address); company is primarily based in Spokane, WA (3012 N Nevada St Ste 7, Spokane, WA 99207) per BBB/MapQuest","zip":null,"rating":{"value":5,"count":6},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/rated.GarageGecko.144362492.html"},{"type":"listing","url":"https://www.bbb.org/us/wa/spokane/profile/garage-doors/garage-gecko-llc-1296-1000151821"}],"note":"Low review count (6) limits confidence relative to higher-volume competitors despite the perfect score; ranked last among rated businesses for that reason. Primarily a Spokane, WA business (BBB/MapQuest address) that also lists a Coeur d'Alene service address on HomeAdvisor -- phone number sourced from BBB has a Spokane (509) area code.","desc":"Garage door repair and installation company based in the Spokane area that also serves Coeur d'Alene, ID, per its HomeAdvisor 'approved pro' listing (self-reported badge, not a verified credential).","rank":6,"groupSize":6},{"id":"pf71","category":"Fencing & Decking","name":"Idaho Fence Co.","phone":"(208) 687-2196","website":"https://www.idahofence.com/","address":"2430 W Seltice Way, Post Falls, ID 83854","zip":"83854","rating":{"value":4.85,"count":5},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/idaho-fence-reviews-6512933.htm"},{"type":"listing","url":"https://www.customerlobby.com/reviews/779/idaho-fence-co"},{"type":"listing","url":"https://www.buildzoom.com/contractor/idaho-fence-company-post-falls-id"}],"note":"Phone number inconsistency across sources: one directory lists (208) 773-3781, a more recent BuildZoom listing and a company press release both give (208) 687-2196, which was used here as the likely current number -- confirm on the company website before calling. CustomerLobby shows mostly 5-star reviews but includes at least one 1-star review (2017) describing a neighbor property-line dispute. Founding year also varies by source (1975 vs. 1977).","desc":"Long-established North Idaho fence contractor (founded in the 1970s) based in Post Falls, offering wood, vinyl, and chain-link fence installation and repair, with additional locations in Boise, ID and Spokane Valley, WA.","rank":1,"groupSize":7},{"id":"pf72","category":"Fencing & Decking","name":"KI Exteriors (also listed as KI Construction)","phone":null,"website":null,"address":"Serving Post Falls, ID and surrounding areas","zip":null,"rating":{"value":5,"count":26},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/c.Fences.Post_Falls.ID.-12030.html"},{"type":"listing","url":"https://www.homeadvisor.com/rated.KICONSTRUCTIONLLC.119262162.html"}],"note":"Name discrepancy: the Post Falls fencing directory lists the business as 'KI Exteriors' (5.0/26 reviews), while the individual customer reviews (2023-2025, mostly for deck/framing work) appear under the profile name 'KI Construction' -- likely the same company under two listing names, but not independently confirmed. No phone number or street address found; company states it does not offer emergency service or warranties.","desc":"Post Falls-area contractor offering deck/porch construction, fence installation, and carpentry/framing work, with strong recent customer feedback on deck builds.","rank":2,"groupSize":7},{"id":"pf73","category":"Fencing & Decking","name":"Elite Construction & Remodeling","phone":"509-505-6655","website":"https://elite-spokane.com","address":"12929 E Sprague Ave (Spokane Valley, WA area); serves Coeur d'Alene, ID for deck and remodeling work","zip":null,"rating":{"value":4.7,"count":97},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/c.Decks.Coeur_d%20alene.ID.-12017.html"},{"type":"listing","url":"https://patch.com/washington/spokane/business/listing/499268/elite-construction-remodeling-llc"}],"note":"This business is based in the Spokane Valley, WA area, not Idaho, but appears prominently in Coeur d'Alene-area deck-builder search results and lists CDA as a service area -- flagged here since its home address falls outside North Idaho. Highest review volume found for any deck-focused business in the CDA results, which is why it ranks above higher-rated but lower-volume competitors.","desc":"Spokane-area general remodeling and construction company that also builds composite and wood decks for customers in the Coeur d'Alene, ID market.","rank":3,"groupSize":7},{"id":"pf74","category":"Fencing & Decking","name":"Bugle Construction JMJ, LLC","phone":null,"website":null,"address":"Coeur d'Alene, ID area","zip":null,"rating":{"value":4.3,"count":81},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://match.angi.com/rated.BugleConstructionJMJ.84716752.html"},{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/bugle-construction-jmj-llc-reviews-1.htm"}],"note":"One reviewer excerpt noted composite decking cost more than expected, consistent with the slightly lower rating relative to review volume. No phone/address could be confirmed.","desc":"Coeur d'Alene-area construction contractor with composite and wood deck-building experience among its listed services.","rank":4,"groupSize":7},{"id":"pf75","category":"Fencing & Decking","name":"Bulldog Fence Inc.","phone":null,"website":null,"address":"Post Falls, ID (exact street address not sourced)","zip":null,"rating":null,"ratingSource":"BBB","sources":[{"type":"listing","url":"https://bbb.org/us/id/post-falls/category/vinyl-fence"}],"note":"BBB rating is an 'A+' accreditation grade (not a star/review score); no customer star rating or review count was found for this business in these searches, so rating is null.","desc":"Post Falls fence company, BBB-accredited with an A+ grade; listed under vinyl fence installation.","rank":5,"groupSize":7},{"id":"pf76","category":"Fencing & Decking","name":"Great North Fencing, LLC","phone":"(208) 755-8261","website":null,"address":"3770 E 1st Ave, Post Falls, ID","zip":null,"rating":{"value":5,"count":3},"ratingSource":"Google","sources":[{"type":"listing","url":"https://business.google.com/v/great-north-fencing-llc/014611329652495080121/ee4e/_"},{"type":"listing","url":"https://www.buildzoom.com/contractor/great-north-fencing-llc"}],"note":"Explicitly sourced from a Google Business profile, so 'Google' is used as ratingSource. Very small review count (3) -- ranked lowest among rated businesses on review-weighted basis despite the perfect score. BuildZoom shows the business's Washington contractor license as active (as of March 2026) but this is not a claim this report verifies or endorses.","desc":"Post Falls fencing company specializing in ornamental/wrought-iron fencing and automated electric gate installation and maintenance.","rank":6,"groupSize":7},{"id":"pf77","category":"Fencing & Decking","name":"Lakeview Decks & Construction, LLC","phone":null,"website":null,"address":"Serves Kootenai County, ID; Coeur d'Alene, ID 83815 area","zip":"83815","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://bbb.org/us/id/coeur-d-alene/category/deck-builder"}],"note":"Only a bare BBB category listing was found, with no phone number, star rating, or review count sourced. Included only because it is a real, named, BBB-listed general contractor/deck builder serving the area; verify all details directly before use.","desc":"General contractor and deck builder serving Kootenai County, Idaho, listed in BBB's deck builder category for Coeur d'Alene.","rank":7,"groupSize":7},{"id":"pf78","category":"Snow Removal","name":"Mr Plow","phone":"208-209-5877","website":null,"address":"11100 N Airport Dr, Hayden, ID 83835","zip":"83835","rating":{"value":4.8,"count":22},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/rated.Mrplow.109250102.html"}],"note":"Address and rating sourced from a third-party aggregator page as well as HomeAdvisor; some of the specific review text found dated to 2020, so the current review count may have changed. No official company website found to cross-check.","desc":"Hayden, ID-based snow plowing service serving the greater Coeur d'Alene/Kootenai County area, offering free estimates per its HomeAdvisor profile.","rank":1,"groupSize":7},{"id":"pf79","category":"Snow Removal","name":"All Terrain Lawncare","phone":null,"website":null,"address":"Post Falls, ID (exact street address not sourced)","zip":null,"rating":{"value":4.8,"count":76},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/rated.AllTerrainLawncare.34293326.html"},{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/all-terrain-lawncare-reviews-1.htm"}],"note":"Rating is inconsistent across snapshots of the same HomeAdvisor profile (figures seen ranging 4.71-4.8 across roughly 63-76 reviews); the highest-review-count figure is used here. A separate, unclaimed Experience.com listing for 'All Terrain Lawncare LLC' in Post Falls shows no reviews and may or may not be the same business. Listed primarily as a lawn care/landscaping company that also offers snow and ice removal seasonally; no phone found.","desc":"Post Falls landscaping and lawn care company that also provides seasonal snow removal; largest verified review volume found among snow-removal-capable providers in the immediate Post Falls area.","rank":2,"groupSize":7},{"id":"pf80","category":"Snow Removal","name":"Post Falls Sprinklers / Matterhorn Landscaping","phone":"(208) 969-2205","website":null,"address":"1905 E 1st Ave, Post Falls, ID 83854","zip":"83854","rating":{"value":5,"count":12},"ratingSource":"Google","sources":[{"type":"listing","url":"https://business.google.com/v/matterhorn-landscaping/03911521416193894764/c29a/_"},{"type":"listing","url":"https://repairhit.com/business/post-falls-sprinklers"}],"note":"Significant ambiguity: the Google Business profile at this address is titled 'Matterhorn Landscaping' and its own description states it offers snow plowing/removal for the Post Falls area, but a separate directory (RepairHit) lists the same address under the name 'Post Falls Sprinklers' with a different review count (5.0/3, unclaimed). It is unclear whether these are the same legal business operating under two names, or two related but distinct entities; the higher, explicitly Google-sourced rating (5.0/12) is used here. Snow service is per the company's own marketing description, not an independent review confirming snow work specifically.","desc":"Post Falls-based irrigation/landscaping company (Matterhorn Landscaping / Post Falls Sprinklers) that states it also offers snow plowing and snow removal for the Post Falls area during winter.","rank":3,"groupSize":7},{"id":"pf81","category":"Snow Removal","name":"Prairie Lawn & Snow","phone":null,"website":null,"address":"North Idaho (specific city not confirmed)","zip":null,"rating":{"value":5,"count":4},"ratingSource":"Birdeye","sources":[{"type":"listing","url":"https://reviews.birdeye.com/prairie-lawn-snow-172508599929989"}],"note":"Unclaimed Birdeye profile; no phone, address, or confirmed specific service city was found, only that it appears in North Idaho snow-removal-adjacent searches. Very small review count (4). Include with caution -- service area within Kootenai County could not be independently confirmed.","desc":"Lawn care and snow removal business found via a Birdeye review profile; service area and contact details could not be independently confirmed.","rank":4,"groupSize":7},{"id":"pf82","category":"Snow Removal","name":"Augusta Lawn Care Services of Post Falls","phone":null,"website":"https://www.augustalawncareservices.com/services/postfalls-snow-ice-removal","address":"2126 W Cannon Ave, Post Falls, ID 83854","zip":"83854","rating":{"value":5,"count":3},"ratingSource":"listing (RepairHit, unclaimed)","sources":[{"type":"website","url":"https://www.augustalawncareservices.com/services/postfalls-snow-ice-removal"},{"type":"listing","url":"https://repairhit.com/biz/augusta-lawn-care-services-of-post-falls"}],"note":"Local franchise branch of the national Augusta Lawn Care Services brand. Rating comes from an unclaimed, low-review-count directory listing (3 reviews), so confidence is low; no phone number for the Post Falls branch specifically could be confirmed (a Rexburg, ID branch number was found but is a different office).","desc":"Local Post Falls branch of the Augusta Lawn Care Services franchise, offering plowing, shoveling, and ice/salt treatment for residential and commercial properties.","rank":5,"groupSize":7},{"id":"pf83","category":"Snow Removal","name":"SolTerra, LLC","phone":null,"website":null,"address":"Post Falls / Coeur d'Alene area, ID (Hayden Lake service area mentioned in a review)","zip":null,"rating":{"value":5,"count":16},"ratingSource":"Google","sources":[{"type":"listing","url":"https://business.google.com/v/solterra-llc/015184084862265702287/5f24/_"}],"note":"Google Business profile lists this company's services as gardening and grading/resloping; snow removal was not confirmed as one of its listed services in these searches, so it is included here only tentatively as a general property-maintenance company that may offer snow work seasonally -- confirm directly before relying on it for plowing.","desc":"Landscaping, gardening, and grading contractor serving the Post Falls/Coeur d'Alene area; snow removal service was not independently confirmed.","rank":6,"groupSize":7},{"id":"pf84","category":"Snow Removal","name":"CDA Ground Works, LLC","phone":null,"website":null,"address":"Serves North Idaho (Hayden, Kootenai County area)","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"search","url":"https://www.angi.com/companylist/us/id/hayden/snow-removal.htm"}],"note":"No rating, review count, phone, or confirmed address found in these searches; included only because it is a named, real-seeming local 'mow and snow' company serving North Idaho. Many other results for this query (numerous near-identical vercel/netlify/pages.dev template sites) were excluded as unverifiable, likely spam/SEO content farms and are deliberately not included anywhere in this report.","desc":"North Idaho residential and commercial property maintenance company offering mowing, trimming, and snow removal services.","rank":7,"groupSize":7},{"id":"pf85","category":"Septic & Well Services","name":"Evergreen Sanitation Inc","phone":null,"website":null,"address":"2910 Hartford Rd, Post Falls, ID","zip":"83854","rating":{"value":4.35,"count":103},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/wells-and-pumps.htm"},{"type":"listing","url":"https://www.homeadvisor.com/c.Septic-Tanks-Wells.Post_Falls.ID.-12081.html"}],"note":"In business since 1957. HomeAdvisor shows a slightly different figure (4.2 from 109 reviews) for the same business; Angi is used as the primary figure since it had the fresher snapshot. No street-level confirmation it services wells, despite appearing in the Angi 'wells and pumps' category; its core advertised work is septic/grease-trap pumping. No phone number was found in search results.","desc":"Long-running septic pumping company (operating since 1957) serving Post Falls and the surrounding area, also pumping grease traps for restaurants.","rank":1,"groupSize":7},{"id":"pf86","category":"Septic & Well Services","name":"CDA Septic Pumping","phone":null,"website":"https://cdasepticpumping-site.pages.dev/","address":"Serving Coeur d'Alene and surrounding North Idaho communities (no public street address found)","zip":null,"rating":{"value":5,"count":13},"ratingSource":"Google","sources":[{"type":"listing","url":"https://business.google.com/v/cda-septic-pumping/05713163991983065060/7ce2/_"},{"type":"website","url":"https://cdasepticpumping-site.pages.dev/"}],"note":"Rating/count comes from the business's Google Business Profile. Review count (13) is small compared to Evergreen Sanitation's, which is why it ranks below Evergreen despite the higher star value. No phone number was found, and the company website is on a generic app-hosting subdomain, which warrants some caution about verifying it's the real official site before contacting.","desc":"Locally owned septic tank pumping company serving Coeur d'Alene and nearby North Idaho communities, including homes and cabins.","rank":2,"groupSize":7},{"id":"pf87","category":"Septic & Well Services","name":"R.C. Worst & Company Inc","phone":"(208) 664-2133","website":"https://rcworst.com/","address":"625 E Best Ave, Coeur d'Alene, ID 83814","zip":"83814","rating":null,"ratingSource":null,"sources":[{"type":"website","url":"https://rcworst.com/pages/inland-northwestern-us-service-contracting-r-c-worst-co"},{"type":"listing","url":"https://prod.bbb.org/us/id/coeur-d-alene/profile/pump-sales/r-c-worst-and-company-inc-1296-3000700"}],"note":"BBB lists an A+ rating but this is BBB's letterGrade, not a star/review rating, and the company is listed as NOT BBB-accredited. No numeric star rating with review count was found. A company blog post mentions working a well-pump job in Post Falls, confirming it services that area. Self-reported as holding Idaho contractor/plumbing licenses - treat as an unverified claim.","desc":"Established pump, water/wastewater treatment and well pump contractor based in Coeur d'Alene, offering 24/7 emergency pump service across the Inland Northwest including Post Falls.","rank":3,"groupSize":7},{"id":"pf88","category":"Septic & Well Services","name":"Northern Water and Power","phone":"(208) 770-0555","website":null,"address":"Post Falls, ID (service area; exact street address not confirmed)","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://www.homeadvisor.com/rated.NorthernWaterAndPower.137543438.html"},{"type":"listing","url":"https://bbb.org/us/id/post-falls/category/plumber"}],"note":"Address/phone are inconsistent across sources: a BBB-style listing gives a Post Falls, ID number (208) 770-0555, a carrier-registry profile gives (208) 770-0520, and other 'Northern Water and Power' listings found were for same-named but apparently different businesses in Victor, MT and Cheney, WA. No star rating/review count was found for the Post Falls entity specifically; HomeAdvisor lists it for Well Pump Install/Replace and Repair in the Coeur d'Alene/Post Falls area.","desc":"Pump/well service company listed on HomeAdvisor for well pump installation, replacement and repair in the Post Falls/Coeur d'Alene area; also does plumbing and electrical-adjacent work per directory categories.","rank":4,"groupSize":7},{"id":"pf89","category":"Septic & Well Services","name":"Little Stinker Septic Service","phone":"(208) 772-7562","website":null,"address":"49866 N Old Highway 95, Rathdrum, ID 83858 (some directories list this address under Coeur d'Alene)","zip":"83858","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://www.septic.com/septic-services/idaho/coeur-d-alene/little-stinker-septic-service/"},{"type":"listing","url":"https://startpage.mapquest.com/us/idaho/little-stinker-septic-service-10236757"}],"note":"Address is listed inconsistently as Coeur d'Alene vs. Rathdrum for the same street address/zip; Rathdrum appears to be correct. No aggregated star rating was found; only a couple of informal MapQuest comments (one positive about office staff, one older Superpages comment complaining about rudeness and a name change tied to Mr. Rooter). Septic.com's own listing says the business has served the area since 1998.","desc":"Septic pumping and service company based near Rathdrum, serving Coeur d'Alene, Post Falls and surrounding North Idaho since 1998, for residential and commercial customers.","rank":5,"groupSize":7},{"id":"pf90","category":"Septic & Well Services","name":"United Pump Company","phone":null,"website":null,"address":"Hayden, ID (service area; exact street address not confirmed)","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://www.buildzoom.com/contractor/united-pump-company"}],"note":"No star rating or review count found. BuildZoom's license-status data for this contractor was internally inconsistent (one entry showed 'active' as of mid-2026, another showed an expiration in April 2025) - this is a caution flag, not a verified license status either way.","desc":"Hayden, ID-based pump company specializing in pump systems for both residential and commercial properties, including well pumps.","rank":6,"groupSize":7},{"id":"pf91","category":"Septic & Well Services","name":"United Crown Pump and Drilling","phone":null,"website":null,"address":"Hayden, ID (service area; exact street address not confirmed)","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/hayden/united-crown-pump-and-drilling-reviews-478783.htm"}],"note":"No star rating/review count surfaced in search results. The company's Angi listing self-describes it as offering 24-hour service and being 'licensed and bonded in Idaho & Washington' - this is a self-reported claim, not a verified credential.","desc":"Hayden, ID-based well drilling and pump company serving the North Idaho / Kootenai County area.","rank":7,"groupSize":7},{"id":"pf92","category":"Pest Control","name":"Pointe Pest Control","phone":"(208) 262-4122","website":"https://pointepest.com/coeur-dalene-id-pest-control","address":"118 N 7th St #A-14, Coeur d'Alene, ID 83814 (also has a Post Falls office at 6020 W Seltice Way, Post Falls, ID 83854, phone (208) 643-8290)","zip":"83814","rating":{"value":4.9,"count":2964},"ratingSource":"Birdeye","sources":[{"type":"listing","url":"https://reviews.birdeye.com/pointe-pest-control-156230183728525"},{"type":"website","url":"https://pointepest.com/locations/coeur-dalene"},{"type":"website","url":"https://pointepest.com/post-falls-id-pest-control"}],"note":"Ratings vary a lot by platform: Birdeye shows 4.9 from roughly 2,964-4,187 reviews (count differs by capture date, likely company-wide rather than CDA-branch-specific), HomeAdvisor shows 4.5 from 183 reviews, and a Yelp listing (via MapQuest) shows only 3.5 from 33 reviews for the Coeur d'Alene location specifically - a meaningful conflict worth noting. Address also differs slightly across third-party directories (Birdeye/MapQuest show a '1500 Northwest Blvd' suite vs. the company's own '118 N 7th St' page); the company's own site is treated as most current.","desc":"Regional pest control company with offices in Coeur d'Alene and Post Falls, offering residential pest control, free estimates and emergency service.","rank":1,"groupSize":6},{"id":"pf93","category":"Pest Control","name":"Organix Pest Control","phone":null,"website":null,"address":"3931 N Schreiber Way, Coeur d'Alene, ID 83815 (serves Post Falls, Hayden, Spokane and surrounding areas)","zip":"83815","rating":{"value":5,"count":428},"ratingSource":"Google","sources":[{"type":"listing","url":"https://business.google.com/v/organix-pest-control/017732031899746889261/d2b5/_"},{"type":"listing","url":"https://startpage.mapquest.com/us/idaho/organix-pest-control-424457850"},{"type":"listing","url":"https://thumbtack.com/id/post-falls/exterminators/organix-pest-control/service/526932769212137477"}],"note":"Rating/count is from the business's Google Business Profile. Other sites show different counts (This Old House cites 102 reviews, MapQuest shows a Yelp rating around 4-5 with an unspecified smaller count) - normal variation between platforms, but worth knowing the 428-review figure is Google-specific. One MapQuest snapshot showed the listing as 'Closed,' which may be outdated information rather than current status - verify before relying on it. No phone number was found in these results.","desc":"Local, family-owned, self-described eco-friendly pest control company based in Coeur d'Alene serving Post Falls and North Idaho, with a 'if pests come back, so do we, at no charge' guarantee.","rank":2,"groupSize":6},{"id":"pf94","category":"Pest Control","name":"Terminix","phone":null,"website":"https://www.terminix.com","address":"Serves Coeur d'Alene / Post Falls area; no local branch street address was confirmed in search results","zip":null,"rating":{"value":3.5,"count":71},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/c.Pest-Control.Coeur_d alene.ID.-12057.html"},{"type":"search","url":"https://todayshomeowner.com/near-me/idaho/coeur-dalene/pest-control"}],"note":"National brand (in business since 1927 per listing); the 3.5/71 figure is the lowest of the major rated providers found for this area. No local Coeur d'Alene/Post Falls branch address or phone was confirmed - only the national company site is linked.","desc":"National pest control brand offering residential pest, termite and rodent control services to the Coeur d'Alene / Post Falls area.","rank":3,"groupSize":6},{"id":"pf95","category":"Pest Control","name":"KB Pest and Lawn Solutions","phone":null,"website":null,"address":"PO Box 1056, Post Falls, ID 83854 (mailing address only; serves Coeur d'Alene and surrounding area)","zip":"83854","rating":{"value":5,"count":32},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://match.angi.com/rated.KBPestandLawn.88415521.html"},{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/kb-pest-and-lawn-solutions-reviews-1.htm"}],"note":"Recent individual Angi reviews (e.g., March 2026) praise professionalism and reasonable pricing. Listings disagree on how long the business has operated (14 years, 15 years, or founded 2011 are all mentioned) and no phone number was found; owner is named as Kyle Bozarth in the Angi profile text.","desc":"Small, locally owned pest and lawn-care company based in Post Falls, serving Coeur d'Alene and surrounding Kootenai County homes.","rank":4,"groupSize":6},{"id":"pf96","category":"Pest Control","name":"Senske Services of Coeur d'Alene","phone":null,"website":"https://www.senske.com","address":"Hayden, ID (branch serving Coeur d'Alene and surrounding area)","zip":null,"rating":{"value":5,"count":8},"ratingSource":"Angi","sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/hayden/senske-services-reviews-1.htm"},{"type":"listing","url":"https://bbb.org/us/id/coeur-d-alene/category/pest-control"},{"type":"search","url":"https://www.thisoldhouse.com/pest-control/senske-services-review"}],"note":"Significant conflict across sources: Angi/HomeAdvisor show a strong 5.0 (small sample, only 8 reviews), Today's Homeowner lists 4.5/5, BestCompany shows mostly 4-star reviews, but BBB gives the Coeur d'Alene location an F rating, and This Old House's independent review scored it 64/100 citing mixed customer-service experiences. Given the small favorable sample size and the BBB F / lower independent review score, this is ranked below higher-volume, more consistently-rated competitors despite the high Angi star value.","desc":"Regional lawn care and pest control company with a Hayden-based branch serving Coeur d'Alene and North Idaho; offers residential pest control alongside lawn services.","rank":5,"groupSize":6},{"id":"pf97","category":"Pest Control","name":"Orkin","phone":null,"website":"https://www.orkin.com/locations/idaho-id/post-falls-pest-control","address":"Hayden, ID Branch #904 (serves Post Falls and Coeur d'Alene)","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"website","url":"https://www.orkin.com/locations/idaho-id/post-falls-pest-control"},{"type":"search","url":"https://todayshomeowner.com/near-me/idaho/post-falls/pest-control/"}],"note":"No numeric star rating or review count specific to the local Hayden branch was found in these searches, despite Orkin being a well-known national brand named as a top pick in a Post Falls roundup.","desc":"National pest control brand with a local branch (Branch #904) in Hayden, ID servicing residential pest control in Post Falls and Coeur d'Alene.","rank":6,"groupSize":6},{"id":"pf98","category":"Housekeeping","name":"NW Maids","phone":"(208) 974-9862","website":"https://nwmaids.com/locations/post-falls-id/","address":"Serves Post Falls, ID (no specific street address published for this location)","zip":null,"rating":{"value":4.3,"count":453},"ratingSource":"Google","sources":[{"type":"website","url":"https://nwmaids.com/locations/post-falls-id/"},{"type":"website","url":"https://nwmaids.com/?p=3844"}],"note":"The company's own Post Falls page displays a 'Google score of 4.3 of 5, based on 453 reviews' - this figure likely reflects the company's combined/regional Google presence rather than being Post Falls-specific, since it's shown on multiple location pages. The same page also shows generic '5 stars across platforms' marketing claims and testimonials that appear to be from Seattle-area customers (NW Maids operates in multiple Pacific Northwest markets) - treat those specific testimonials as not necessarily local.","desc":"Residential house cleaning company offering vetted, insured cleaners and eco-friendly cleaning products, serving Post Falls and the broader Pacific Northwest region.","rank":1,"groupSize":5},{"id":"pf99","category":"Housekeeping","name":"Coeur d'Alene Home Cleaning","phone":null,"website":null,"address":"1940 W Riverstone Dr Apt 206, Coeur d'Alene, ID 83814-4995","zip":"83814","rating":{"value":5,"count":46},"ratingSource":"HomeAdvisor","sources":[{"type":"listing","url":"https://www.homeadvisor.com/rated.cdahomecleaning.158893812.html"},{"type":"listing","url":"https://bbb.org/us/id/post-falls/category/house-cleaning"}],"note":"Angi reviews are also consistently positive and describe the company as 'recommended by 100% of Angi customers.' No phone number was found in these results. Listed under Post Falls search results because it explicitly serves Post Falls, Hayden and Rathdrum in addition to Coeur d'Alene.","desc":"Recurring (daily, weekly, bi-weekly, monthly) residential house cleaning company based in Coeur d'Alene, also serving Post Falls, Hayden and Rathdrum; also offers short-term rental cleaning.","rank":2,"groupSize":5},{"id":"pf100","category":"Housekeeping","name":"Victory Maids LLC","phone":null,"website":null,"address":"12845 W Riverview Dr, Post Falls, ID","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://angi.com/companylist/us/id/post-falls/victory-maids-reviews-1.htm"},{"type":"listing","url":"https://match.angi.com/rated.VictoryMaids.124252844.html"}],"note":"HomeAdvisor shows a 4.50 rating and lists the company as an 'Approved Pro' (this is a self-reported/platform badge, not a verified credential), and says it is 'recommended by 100% of HomeAdvisor customers,' but no reliable review count accompanied that figure, so the rating field is left null per the strict-sourcing rule rather than guessing a count. Individual visible reviews (one from 2022, one from late 2025) are positive. BBB grade is shown inconsistently as both 'A' and 'A+' across different BBB pages for the same listing. Serves Post Falls and the Spokane/Spokane Valley, WA area.","desc":"Residential house cleaning company based in Post Falls serving Post Falls, Idaho and the Spokane/Spokane Valley, Washington area.","rank":3,"groupSize":5},{"id":"pf101","category":"Housekeeping","name":"Merry Maids (Post Falls)","phone":null,"website":"https://merrymaids.com/home-cleaners-post-falls-id","address":"Serves Post Falls, ID (no specific local street address or phone number found)","zip":null,"rating":null,"ratingSource":null,"sources":[{"type":"website","url":"https://merrymaids.com/home-cleaners-post-falls-id"},{"type":"website","url":"https://merrymaids.com/coeur-dalene"}],"note":"National franchise brand; no local-branch numeric star rating or review count was found for the Post Falls/Coeur d'Alene franchise specifically in these searches (only a single quoted customer testimonial on the Coeur d'Alene page). A Merry Maids 'East Idaho' phone number exists but belongs to the Idaho Falls office, not Post Falls - do not use it for this location.","desc":"National house cleaning franchise offering recurring, one-time, move-in/move-out and vacation-rental residential cleaning, with a dedicated Post Falls service page.","rank":4,"groupSize":5},{"id":"pf102","category":"Housekeeping","name":"Maid 'n Idaho","phone":"(208) 676-6289","website":null,"address":"Rathdrum, ID 83858","zip":"83858","rating":null,"ratingSource":null,"sources":[{"type":"listing","url":"https://www.bbb.org/us/id/dover/category/maid-service"}],"note":"BBB lists an 'A+' letter grade (not a star rating) and notes the business is NOT BBB-accredited. No customer star rating/review count was found. A different business also named 'Maid 'n Idaho' appears in Spokane, WA with a separate phone number (509-381-6551) - confirm you have the Rathdrum, ID entity before contacting.","desc":"Residential house cleaning / maid service based in Rathdrum, serving Kootenai County, Idaho.","rank":5,"groupSize":5}];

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
