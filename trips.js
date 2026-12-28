const plans=[
['budget','Budget','Lake views & village walks','wiki_charvak_lake',[
['11:45','Bags first, then somsa','Leave bags at Panoramic. Ask about access to the plane trees and carvings before entering Cinara. Have somsa and tea nearby.',45,200,'Rock art'],
['14:20','Check in & explore the valley','Rest until 15:30. Ask the driver for an accessible lake viewpoint in daylight, then share shashlik and soup at Bochka by 17:00.',100,300,'Bochka'],
['19:30','Movie night at Panoramic','Use included facilities if available. Skip paid billiards and bring cards as a backup.',0,0,'Hotel'],
['09:30','Explore the resort base','Stay around the public plaza for snow photos and hot tea. Check visitor access before heading up. No lift ticket in this plan.',20,0,'Amirsoy'],
['12:15','Lunch & a slow afternoon','Have lagman at the base. If the group wants snow play, ask about tubing before 13:00. It costs extra.',80,0,'Tubing']
]],
['mid','Mid-budget','Chinorkent, Prima & tubing','chinorkent_g3',[
['11:45','Rock carvings & a Bochka lunch','Drop bags at Panoramic. Check access at Cinara, then share grilled fish, salads and tea at Bochka. Return for check-in.',140,250,'Rock art','Bochka'],
['14:20','Chinorkent at golden hour','Leave the hotel by 15:30. Check the last descent first. Allow 115k for the gondola and 170k for dinner after the ride.',285,300,'Chinorkent'],
['19:30','Pool & billiards','Check swim hours at reception. Split one hour of billiards across the group.',0,200,'Hotel'],
['09:30','Prima to 2,290 m','Check visibility before paying. Take Prima from the upper base and return by 11:30. Skip it in low cloud and put 145k toward lunch or skating.',145,0,'Cameras','Lift status','Fares'],
['11:45','Tubing & a hot lunch','Allow 150k for tubing and up to 75k for a card. Confirm the card fee at the desk. Eat at the base around 13:00.',305,0,'Tubing']
]],
['premium','Expensive','Private hammam & summit dining','wiki_amirsoy_chalets',[
['11:45','Long lunch at Cinara','Leave luggage at the hotel. Reserve a warm table near the plane trees. Ask staff about seeing the carvings before heading back.',250,300,'Cinara'],
['14:20','Lake panorama & early dinner','Check in, then leave at 15:00 for the Charvak overlook. Stop only where parking is available. Aim for dinner by 17:00 and leave by 18:15 for Amirsoy.',300,450,'Overlook','Bochka'],
['19:30','Private Red Rock spa','Reserve 19:30–22:30 for up to ten people. Confirm evening vehicle access and a driver both ways before booking. Return to Panoramic after the session. Treatments cost extra.',0,5100,'Spa','Call resort'],
['09:30','Prima & summit lunch','Check out first. Ride Prima and aim for a reserved 11:30 table at 2290. Allow 145k for the lift and 350k for food. Descend by 13:00.',495,0,'Cameras','Lift status','Fares'],
['13:15','Guided snowmobile ride','Request a short guided ride in advance. Allow 350k per person as a provisional estimate. Confirm capacity for everyone and a 14:30 finish. If unavailable, stay for coffee instead.',350,0,'Snowmobiles','Call resort']
]]]
const am='https://amirsoy.com/en/',ya='https://yandex.com/maps/',org=ya+'org/'
const urls={'Hotel':ya+'?pt=69.94478,41.645498&z=16','Rock art':ya+'?pt=69.938575,41.623256&z=17',Bochka:ya+'?pt=69.93787,41.62657&z=16',Chinorkent:ya+'?pt=69.93397,41.62324&z=16',Amirsoy:ya+'?rtt=auto&rtext=41.645498,69.94478~41.48671,69.94234',Cinara:org+'cinara/17724160067/',Overlook:org+'charvak/202075841151/',Pyramids:org+'piramidy_charvak/176834453862/',Chimgan:org+'chimgan/132929648200/',Beldersay:'https://yandex.uz/maps/org/beldersay_cable_way_kanatli_yo_l_beldersay/42238054883/',Tubing:am+'skatitsya-na-vatrushke',Cameras:am+'webcams','Lift status':am+'lifts-slopes',Fares:am+'tickets',Spa:am+'posetit-khammam-i-spa',Snowmobiles:'https://www.amirsoy.com/en/snowmobiles','Call resort':'tel:+998712002290',Parking:am+'how-to-get'}
const extras=[
['Cinara','Combine lunch with the plane trees and rock carvings. Ask about access if you’re just visiting.'],
['Pyramids','Swap the afternoon lift for a lakeside walk and tea. Confirm winter day entry and parking fees first.'],
['Overlook','Replace the dam stop with a panoramic photo stop on the Chimgan road. Ask the driver about parking.'],
['Chimgan','Trade the Amirsoy morning for a two-seat chairlift ride. Check operations and the return fare locally.'],
['Beldersay','Another mountain lift to consider only if the resort confirms access for day visitors.'],
['Snowmobiles','Ask Amirsoy about a guided 20-minute ride instead of tubing. Verify price, snow conditions and group capacity.'],
['Spa','Book a three-hour private hammam with outdoor jacuzzi. 4.5 million UZS per group of up to ten.']]
const buttons=names=>names.map(k=>'<a class="pin" href="'+urls[k]+'" target="_blank" rel="noopener">'+k+' ↗</a>').join('')
const money=n=>Math.round(n*1000).toLocaleString('en-US')+' UZS'
function itinerary(plan){
 const r=plan[4].slice()
 r.unshift(['09:00','Tashkent → Panoramic','Jararyk 15, Webster around 09:20, then Tuzel around 09:45. Send Yusuf the exact third pin. The shared $80 fare is converted at 12,850 UZS/USD.',0,1028,'Hotel'])
 r.splice(4,0,['08:30','Check out → Amirsoy','Eat breakfast before checkout. Confirm a waiting van with trunk space, upper parking and the Tashkent return. Keep valuables with you. Allow 1.15M for the van and 150k for parking.',0,1300,'Amirsoy','Parking'])
 r.push(['14:50','Dry shoes & bags','Return gear, collect luggage and leave at 15:30. Aim for Tashkent around 17:30–18:00, depending on traffic.',0,0])
 return r
}
const total=(p,n)=>itinerary(p).reduce((a,r)=>a+r[2+1]+r[4]/n,0)
function compare(n){
 return plans.map(p=>'<a class="tripTile" href="'+p[0]+'.html?n='+n+'" style="background-image:linear-gradient(0deg,#062931 2%,#06293188 85%),url(assets/photos/'+p[3]+'.jpg)"><b>'+p[1]+' ↗</b><span>'+p[2]+'</span><strong>~'+money(total(p,n))+' each</strong></a>').join('')
}
const nearby=()=>'<details class="near"><summary>7 nearby alternatives · maps & bookings</summary><div>'+extras.map(([k,v])=>'<article>'+buttons([k])+'<p>'+v+'</p></article>').join('')+'</div></details>'
