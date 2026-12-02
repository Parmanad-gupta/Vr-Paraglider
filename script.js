
const email = "Info.in@teeg.com";
const subject = "KORUM MALL";
const AUTO_ROTATE_MS = 20000; // 20 seconds

const feedbacks = [
  // 1
`🌟 Excellent VR Paraglider Experience! 🌟
I tried the VR Paraglider at Korum Mall today and had an amazing time.
The visuals were crisp and the motion felt super exciting.
It genuinely felt like gliding high above scenic landscapes.
The setup was clean, smooth, and easy to enjoy from start to finish.

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his warm hospitality.
His friendly guidance made the whole session even better.

Warm Regards,
`,

  // 2
`🪂 Thrilling & Realistic Sky Ride! 🪂
Trying the VR Paraglider at Timezone, Korum Mall was the highlight of my visit.
The movement and views created an awesome sense of adventure.
Every turn gave a fun rush without feeling overwhelming.
It is easily one of the most engaging attractions in the mall.

Shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his great energy and support.
He welcomed us cheerfully and made sure we had a blast.

Best Wishes,
`,

  // 3
`🔥 Must-Try Adventure at Korum Mall! 🔥
Had an unforgettable ride on the VR Paraglider during my trip to Korum Mall.
The virtual flight felt lively, smooth, and full of excitement.
From takeoff to gliding, every moment kept me smiling.
Anyone who loves fun and thrill should definitely give it a try.

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making our visit so smooth.
Your polite attitude added a great touch to the experience.

Regards,
`,

  // 4
`⭐ 5-Star Experience at Timezone! ⭐
Loved the VR Paragliding ride at Timezone, Korum Mall!
The immersion and pace made it feel like a real sky adventure.
It was exciting enough for thrill-seekers yet fun for casual players.
The overall vibe around the ride was energetic and welcoming.

Thanks a ton to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the wonderful service.
He made the whole process effortless and enjoyable.

Warm Regards,
`,

  // 5
`🎉 Super Fun & Memorable Ride! 🎉
I had a blast on the VR Paraglider at Korum Mall!
Soaring over virtual views felt refreshing and super entertaining.
The ride kept me hooked from the very first second.
It turned a regular mall outing into a memorable highlight.

A big thank you to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it special.
His positive energy really stood out throughout our turn.

Cheers,
`
,

  // 6
`🌤️ Flying High in Virtual Reality! 🌤️
The VR Paraglider at Korum Mall offers such a cool flying sensation.
The scenery and motion blended together really nicely.
It felt exciting, joyful, and completely absorbing.
I walked away with big smiles and great memories.

Big appreciation to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his friendly guidance.
He explained everything clearly and kept things upbeat.

Warm Regards,
`,

  // 7
`🤩 Pure Adrenaline Rush! 🤩
The VR Paraglider at Korum Mall gave me an instant rush of excitement!
The sensation of gliding through open skies was awesome.
Every moment felt energetic, fun, and well-paced.
It is a fantastic attraction for friends and family alike.
Thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for a great ride experience.
His helpful nature made everything comfortable and fun.
Best Wishes,
`
,

  // 8
`👏 Friendly Crew & Smooth Ride! 👏
Really enjoyed the VR Paraglider session at Timezone, Korum Mall.
The ride felt smooth, lively, and full of good vibes.
The visual details made the virtual flight extra engaging.
I would happily recommend it to anyone visiting Korum Mall.

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his warm support.
His cheerful service made the experience even better.

Regards,
`,

  // 9
`🎈 Fun for Everyone at Korum Mall! 🎈
Took a spin on the VR Paraglider at Korum Mall and loved every bit of it.
The ride is super entertaining, upbeat, and easy to enjoy.
It brought instant excitement to our day out.
Definitely a must-do stop at the entertainment zone.
Kudos to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making us feel so welcome.
His enthusiasm made the whole experience memorable.

Warm Regards,
`,

  // 10
`⚡ Unforgettable Sky Adventure! ⚡
Felt like a real paraglider adventure right here at Korum Mall!
The thrilling visuals and smooth motion worked together great.
It was fun from beginning to end with zero dull moments.
A super exciting way to break up a shopping day.

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the awesome hospitality.
Your friendly smile made our visit extra enjoyable.

Cheers,
`,

  // 11
  `😊 Awesome Mall Highlight! 😊
The best part of my visit to Korum Mall was the VR Paraglider.
It was fast-paced, fun, and genuinely thrilling.
Gliding through virtual space felt surprisingly lifelike.
I had a great time and left with awesome memories.

Big thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it extra special.
His helpful guidance made the ride super easy to enjoy.

Warm Regards,
`,

  // 12
  `🚀 Next-Level VR Thrill! 🚀
The VR Paraglider at Timezone, Korum Mall exceeded my expectations!
The motion and visuals felt immersive and exciting.
It gave a great mix of thrill and pure enjoyment.
One of the coolest VR experiences I have tried recently.

Shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for great service with a smile.
He made sure everything ran smoothly from start to finish.

Best Wishes,
`,

  // 13
  `🌈 Bright, Fun & Exciting Ride! 🌈
Had a fantastic time on the VR Paraglider at Korum Mall!
The lively atmosphere and smooth ride made it a joy.
It felt uplifting, adventurous, and full of fun.
Great spot to enjoy some exciting entertainment.

Thanks ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for such a memorable experience!
Your warm and polite support was truly appreciated.

Regards,
`,

  // 14
  `🏆 Top-Notch VR Entertainment! 🏆
Loved trying the VR Paraglider at Korum Mall today!
The ride was smooth, thrilling, and packed with good vibes.
The virtual flight felt dynamic and super engaging.
Definitely a top highlight of our visit to the mall.

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his helpful nature.
He made the whole session comfortable and fun.

Warm Regards,
`,

  // 15
  `🎯 Spot-On Adventure Ride! 🎯
The VR Paraglider at Korum Mall hit the mark for pure fun!
The excitement and views kept me hooked the entire time.
It felt adventurous without being complicated at all.
A great experience to share with friends.

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making our ride awesome.
His energy and hospitality made a big difference.

Cheers,
`,

  // 16
  `💫 Magical Virtual Flight! 💫
Floating and gliding on the VR Paraglider at Korum Mall felt magical!
The motion and scenery created a really fun escape.
It was exciting, smooth, and deeply enjoyable.
Such a great treat during a day at the mall.

Big appreciation to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his great energy.
He assisted us cheerfully and made us feel right at home.

Warm Regards,
`,

  // 17
  `🙌 Great Energy & Smooth Ride! 🙌
Had an awesome VR Paraglider session at Timezone, Korum Mall!
The ride stayed exciting from the start right to the end.
The smooth movement made the virtual flight feel lively.
I really enjoyed how fun and energetic the whole setup felt.

Thanks a ton to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the warm welcome.
His attentive service made the visit even better.

Best Wishes,
`,

  // 18
  `☀️ Sunny Vibes & Sky Thrills! ☀️
Such an uplifting and exciting VR Paraglider ride at Korum Mall!
It really made my day brighter and much more fun.
The thrill of gliding felt super engaging and fresh.
An easy favorite for anyone looking for quick excitement.

Shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the great experience.
His friendly attitude kept the mood lively and fun.

Regards,
`,

  // 19
  `🎊 Celebration of Pure Fun! 🎊
Tried the VR Paraglider at Korum Mall and loved how thrilling it felt!
The ride brought so much joy and excitement in just a few minutes.
The visuals and movement made the experience feel lively.
We had an amazing time and will definitely come back.

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it so memorable.
Your kindness and support made our visit stand out.

Warm Regards,
`,

  // 20
  `💖 Loved Every Moment of the Ride! 💖
The VR Paraglider at Korum Mall was super fun and unforgettable!
It gave a great burst of thrill and excitement.
The whole ride felt smooth, energetic, and enjoyable.
Easily a highlight of my time at Korum Mall.

A big thank you to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his wonderful support.
He made the experience welcoming from beginning to end.

Cheers,
`,

  // 21
  `🦅 Soaring Above the Clouds! 🦅
What an incredible VR Paraglider ride at Korum Mall!
The motion and views made soaring over virtual skies feel awesome.
It was exciting, smooth, and full of adventure.
I loved how immersive and fun the whole session was.

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for guiding us so well.
His warm hospitality made the ride even more enjoyable.

Warm Regards,
`,

  // 22
  `🎮 Favorite Attraction at Korum Mall! 🎮
Out of everything at Timezone, Korum Mall, the VR Paraglider stood out most!
The thrill and virtual flight felt super entertaining.
It kept the excitement high throughout the entire ride.
A great choice if you want something fun and active.

Huge thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the fantastic service.
His helpfulness made our turn smooth and memorable.

Best Wishes,
`,

  // 23
  `✨ Pure Magic in the Virtual Sky! ✨
Gliding through the virtual skies at Korum Mall was an absolute joy!
The ride felt lively, exciting, and well worth it.
Every turn added a fun sense of adventure.
It left us smiling and wanting another round.

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for your polite and energetic attitude.
Your support made the experience extra special.

Regards,
`,

  // 24
  `🔥 High-Energy Thrill Ride! 🔥
If you visit Korum Mall, do not miss the VR Paraglider!
The ride is super exciting, smooth, and fun.
The virtual flight gives a great mix of thrill and enjoyment.
It is a fantastic spot to add excitement to your day.

Shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it effortless and fun.
His cheerful guidance made everything simple and enjoyable.

Warm Regards,
`,

  // 25
  `🌟 Simply Outstanding Experience! 🌟
Had a blast on the VR Paraglider at Korum Mall!
The visuals were sharp and the movement felt super engaging.
It gave an exciting virtual flight experience from start to finish.
I truly enjoyed every moment of the session.

Big thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his great hospitality.
His friendly nature made us feel very welcome.

Cheers,
`,

  // 26
  `🎢 Exciting Twists & Sky Views! 🎢
The motion on the VR Paraglider at Timezone, Korum Mall was so fun!
Gliding and turning felt thrilling and lively.
It kept the energy high and made the ride memorable.
A great attraction for anyone who enjoys fun rides.

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for ensuring we had a great time.
Your warm service made our visit truly enjoyable.

Warm Regards,
`,

  // 27
  `😄 Big Smiles All Around! 😄
My friends and I loved the VR Paraglider at Korum Mall!
It was a super fun group experience full of laughs and excitement.
The ride felt smooth, energetic, and entertaining.
We all agreed it was a highlight of our day.

Special appreciation for ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his warm hospitality.
He handled everything smoothly with a great attitude.

Best Wishes,

`,

  // 28
  `🌍 Incredible Virtual Sky World! 🌍
Exploring virtual skies on the VR Paraglider at Korum Mall felt refreshing!
The ride was immersive, smooth, and full of excitement.
It offered a fun break with great energy.
I really enjoyed how engaging the experience felt.

Thanks a lot to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the smooth coordination.
His polite support made the session even better.

Regards,
`,

  // 29
  `💥 Super Fun VR Paraglider Ride! 💥
Had a really exciting time on the VR Paraglider at Korum Mall!
The movement and views made the ride feel dynamic and fun.
It brought instant thrill and lots of smiles.
Definitely worth trying when you are around Korum Mall.

Kudos to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his friendly assistance.
His helpful approach made the experience seamless.

Warm Regards,
`,

  // 30
  `🏅 Great Vibes & Thrilling Ride! 🏅
Had a fantastic time on the VR Paraglider at Timezone, Korum Mall!
The ride combined smooth motion with fun virtual scenery.
The atmosphere felt energetic, welcoming, and lively.
It made our outing much more exciting.

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making our visit memorable.
Your warm hospitality was truly appreciated.

Cheers,
`,

  // 31
  `🌬️ Feel the Thrill of Virtual Flight! 🌬️
The VR Paraglider at Korum Mall makes virtual flying super fun!
The motion and views gave a lively sense of adventure.
It felt exciting yet smooth and easy to enjoy.
I walked away really impressed by the experience.

Big shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his awesome support.
His cheerful attitude made the ride extra enjoyable.

Warm Regards,
`,

  // 32
  `🥳 Weekend Highlight at Korum Mall! 🥳
Made our weekend extra fun with the VR Paraglider ride!
The experience was lively, thrilling, and full of good energy.
Gliding through virtual views kept everyone excited.
It easily became one of our favorite moments of the day.

Thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the great service and smile.
His friendly guidance made everything super smooth.

Best Wishes,
`,

  // 33
  `💎 Awesome First-Time VR Ride! 💎
Tried the VR Paraglider at Korum Mall for the first time and loved it!
The ride felt exciting, smooth, and surprisingly immersive.
It was fun from the moment it started until the end.
A great attraction for newcomers and adventure fans alike.

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for explaining everything clearly.
His warm support made the first ride super comfortable.

Regards,
`,

  // 34
  `🚀 Smooth Takeoff to Pure Fun! 🚀
From start to finish, the VR Paraglider at Korum Mall was pure fun!
The virtual flight felt thrilling, lively, and engaging.
It gave a great rush of excitement in a short time.
I had a wonderful time and loved the energy.

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making the ride super smooth.
Your polite and helpful nature made a great impression.

Warm Regards,
`,

  // 35
  `🤩 Crowd-Pleasing Fun at Korum Mall! 🤩
Tried the VR Paraglider at Korum Mall and it was 100% worth it!
The ride felt exciting, smooth, and full of life.
The virtual scenery made gliding feel super entertaining.
It turned out to be a really fun surprise.

Huge thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his welcoming vibe.
He made the whole experience cheerful and easy.

Cheers,
`,

  // 36
  `🌈 Unmatched Thrill & Good Vibes! 🌈
Loved gliding on the VR Paraglider at Timezone, Korum Mall!
The ride was exhilarating, smooth, and lots of fun.
It brought a great sense of excitement to our visit.
A super enjoyable attraction for anyone seeking fun.

Big appreciation to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his dedication.
His friendly service made our session truly special.

Warm Regards,
`,


  // 37
  `👏 Well-Organized & Super Fun! 👏
The VR Paraglider at Korum Mall is super entertaining and lively!
The motion and visuals worked together for a fun ride.
It kept me smiling and engaged throughout.
Definitely a great experience at the mall.

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for taking such great care of guests.
His warm hospitality made the visit extra pleasant.

Best Wishes,
`,

  // 38
  `✨ Smooth, Fun & Exciting Ride! ✨
Felt completely comfortable yet thrilled on the VR Paraglider at Korum Mall!
The ride had great energy and smooth virtual motion.
It was exciting without feeling overwhelming.
A very enjoyable attraction to try out.

Shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his helpfulness.
His polite support made the ride even better.

Regards,
`,

  // 39
  `🎯 Would Ride Again at Korum Mall! 🎯
I would gladly visit Korum Mall again for another VR Paraglider ride!
The excitement and virtual flight felt super fun.
It gave a great mix of thrill and enjoyment.
A memorable highlight of our trip.

Thanks a ton to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it unforgettable.
Your cheerful service really elevated the experience.

Warm Regards,

`,

  // 40
  `🌟 Amazing Hospitality & Fun Ride! 🌟
Had a great ride on the VR Paraglider at Timezone, Korum Mall!
The experience was lively, smooth, and full of excitement.
The virtual views made the flight feel really engaging.
Such a fun addition to our day out.

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his positive energy.
He made us feel welcome and looked after.

Cheers,
`,


  // 41
  `🪂 Exciting Paragliding Vibes in VR! 🪂
The VR Paraglider at Korum Mall felt so fun and adventurous!
Gliding through virtual scenes gave a great sense of thrill.
The ride was smooth, engaging, and enjoyable from start to end.
I loved how energetic the whole experience felt.

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for such a seamless experience.
His friendly guidance made everything super easy.

Warm Regards,
`,

  // 42
  `🎉 Packed with Fun & Excitement! 🎉
Had a super thrilling VR Paraglider ride at Korum Mall!
It was full of excitement and great energy.
The virtual flight kept things lively and entertaining.
A great way to enjoy some fun time at the mall.

Big thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his cheerful assistance.
His warm attitude made our visit extra special.

Best Wishes,
`,

  // 43
  `💫 Engaging Views & Smooth Motion! 💫
The visuals and movement on the VR Paraglider at Korum Mall were awesome!
The ride felt exciting, smooth, and really fun.
Every moment of gliding felt lively and fresh.
I truly enjoyed the whole experience.

Kudos to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making our session awesome.
Your helpfulness and smile made a big difference.

Regards,
`,

  // 44
  `🔥 Electrifying Fun at Timezone! 🔥
Had an exciting time on the VR Paraglider at Timezone, Korum Mall!
The ride gave a great rush of thrill and fun.
The virtual flight felt smooth and engaging throughout.
Definitely a highlight of our visit.

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for the warm hospitality.
His polite service made the experience memorable.

Warm Regards,
`,

  // 45
  `😊 Joyful & Thrilling Ride! 😊
The VR Paraglider at Korum Mall gave us non-stop smiles and thrills!
The ride felt lively, smooth, and super entertaining.
Gliding through virtual skies was a lot of fun.
We left with great memories and high spirits.

Special thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his great guidance.
His friendly support made everything enjoyable.

Cheers,
`,

  // 46
  `🏆 Top-Quality VR Fun! 🏆
Had a great VR Paraglider experience at Korum Mall!
The ride was smooth, exciting, and full of good energy.
The virtual flight felt engaging and fun from start to finish.
A wonderful attraction to experience at the mall.

Big appreciation to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his kind support.
His cheerful attitude made our turn super smooth.

Warm Regards,
`,

  // 47
  `🚀 Sky-High Fun at Korum Mall! 🚀
Soared through virtual skies at Korum Mall and loved the VR Paraglider!
The ride was exciting, smooth, and full of fun moments.
It felt uplifting and lively from beginning to end.
I would definitely recommend it to others.

Thanks to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it so enjoyable.
His warm hospitality added so much to the visit.

Best Wishes,
`,

  // 48
  `🎊 Great Thrill for Everyone! 🎊
The VR Paraglider at Korum Mall is a super fun ride!
It offers great excitement for beginners and thrill lovers alike.
The smooth motion and views made it really engaging.
We had a fantastic time trying it out.

Thank you ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for your wonderful service.
Your helpfulness and energy made it memorable.

Regards,
`,

  // 49
  `⭐ Truly Memorable Mall Visit! ⭐
Our trip to Korum Mall became extra memorable with the VR Paraglider!
The ride was fun, smooth, and full of excitement.
Gliding through virtual views felt lively and enjoyable.
It turned out to be a great highlight of our day.

Shoutout to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for his warm and friendly nature.
He made the whole experience welcoming and fun.

Warm Regards,

`,

  // 50
  `💖 Pure Joy & Adventure! 💖
Loved the VR Paraglider at Timezone, Korum Mall!
The ride was thrilling, smooth, and full of great energy.
The virtual flight felt exciting from start to finish.
It made our visit truly special and memorable.

A heartfelt thank you to ✨ 𝒜𝒹𝒾𝓉𝓎𝒶 𝒢𝓊𝓅𝓉𝒶 ✨ for making it special.
His wonderful service and smile stood out the most.

Cheers,

`
,
];

let savedIndex = parseInt(localStorage.getItem("vr_feedback_index"), 10);
let currentIndex = Number.isNaN(savedIndex)
  ? 0
  : (savedIndex + 1) % feedbacks.length;
localStorage.setItem("vr_feedback_index", currentIndex);

function renderQR(index) {
  const qrContainer = document.getElementById("qrcode");
  qrContainer.innerHTML = "";

  const timerNoteEl = document.getElementById("timer-note");
  if (timerNoteEl) {
    timerNoteEl.innerText = `Auto-changes every ${AUTO_ROTATE_MS / 1000}s`;
  }

  const emailLink =
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(feedbacks[index]);

  new QRCode(qrContainer, {
    text: emailLink,
    width: 280,
    height: 280,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.M,
  });

  // Number badge in the center of the QR code
  const numBadge = document.createElement("div");
  numBadge.className = "qr-center-number";
  numBadge.innerText = index + 1;
  qrContainer.appendChild(numBadge);
}

renderQR(currentIndex);

setInterval(() => {
  currentIndex = (currentIndex + 1) % feedbacks.length;
  localStorage.setItem("vr_feedback_index", currentIndex);
  renderQR(currentIndex);
}, AUTO_ROTATE_MS);