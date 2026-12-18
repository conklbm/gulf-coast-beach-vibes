import TipCallout from '@/components/TipCallout'
import AffiliateLink from '@/components/AffiliateLink'
import Image from 'next/image'
import Link from 'next/link'

export default function GulfStateParkPierGuideContent() {
  return (
    <>
      <p className="text-xl text-navy/80 leading-relaxed font-medium">
        The Gulf State Park Pier in{' '}
        <Link href="/destinations/gulf-shores">Gulf Shores</Link> is one of the easiest ways to get out
        over the Gulf without a boat. It&apos;s open 24 hours, it works whether you fish or just want to
        walk out and look around, and the fees are simple once you know how parking and permits fit
        together. Here&apos;s what to know before you go.
      </p>

      <figure className="not-prose my-6">
        <Image
          src="/images/local/gulf-state-park-boardwalk-sunset.webp"
          alt="Sunset over the marsh and boardwalk at Gulf State Park, Gulf Shores"
          width={1200}
          height={900}
          priority
          className="rounded-2xl w-full h-auto"
        />
        <figcaption className="text-sm text-navy/60 mt-2">Sunset at Gulf State Park. Our photo.</figcaption>
      </figure>

      <h2>Quick Facts</h2>
      <p>
        All details below come from the{' '}
        <a href="https://www.alapark.com/parks/gulf-state-park/fishing-and-education-pier" target="_blank" rel="noopener noreferrer">Alabama State Parks pier page</a>.
        Fees and staffed hours can change, so check it before your visit.
      </p>
      <ul>
        <li><strong>Hours:</strong> open 24 hours</li>
        <li><strong>Parking:</strong> $15 all day for a personal vehicle ($35 with a trailer, buses and large RVs)</li>
        <li><strong>Fishing:</strong> $10 all day for adults; kids 11 and under free</li>
        <li><strong>Sightseeing:</strong> $3 all day for adults; veterans and kids 11 and under free</li>
        <li><strong>License:</strong> pier fees don&apos;t include an Alabama saltwater and/or pier fishing license</li>
        <li><strong>Rentals:</strong> rod and reel, $10 for 4 hours</li>
        <li><strong>On the pier:</strong> bait and tackle shop, covered seating, comfort stations, observation deck, and ByWater Beachside Beach Bar &amp; Grill at the pier</li>
      </ul>

      <h2>Gulf State Park Pier Hours and Staffing</h2>
      <p>
        The pier itself is open 24 hours, which makes it a good option for early-morning fishing,
        a sunset walk or a late-night cast. Staff aren&apos;t always on site, though. Alabama State
        Parks lists these staffed hours:
      </p>
      <ul>
        <li><strong>September 8 until March 1:</strong> 6:00 AM – 5:00 PM daily</li>
        <li><strong>March 1 until Memorial Day:</strong> 6:00 AM – 8:00 PM daily</li>
        <li><strong>Labor Day weekend:</strong> 6:00 AM – 10:00 PM</li>
      </ul>
      <p>
        For summer staffing between Memorial Day and Labor Day, check the pier page. When staff
        aren&apos;t on site, you pay with the honor box or by QR code, so the pier still works for a
        dawn or after-dark visit.
      </p>

      <h2>Fees: Parking, Fishing and Sightseeing</h2>
      <h3>Parking</h3>
      <p>
        Daily parking is $15 all day for a personal vehicle and $35 with a trailer, for buses and for
        large RVs. Parking is where the value is. Daily anglers who pay daily parking receive one daily
        pier fishing permit, and daily sightseers who pay daily parking receive three sightseeing
        admissions. A daily pass is also valid for all of the park&apos;s beach access, so one parking
        payment can cover the pier and a beach stop in the same day.
      </p>

      <h3>All-Day Fishing</h3>
      <ul>
        <li><strong>Adult:</strong> $10</li>
        <li><strong>Veteran:</strong> $7</li>
        <li><strong>Campground or Lodge guest:</strong> $7</li>
        <li><strong>Children 11 and under:</strong> free</li>
      </ul>
      <p>
        If you&apos;re fishing more than a day or two, there are longer passes: weekly $41, monthly $81,
        six-month $161 and annual $321. Those are worth a look for snowbirds and anyone staying a
        while.
      </p>

      <h3>All-Day Sightseeing</h3>
      <ul>
        <li><strong>Adult:</strong> $3</li>
        <li><strong>Veterans, children 11 and under, and campground or Lodge guests:</strong> free</li>
      </ul>

      <TipCallout title="Pay for Parking First" variant="tip">
        Because daily parking includes one fishing permit or three sightseeing admissions, a family
        of three sightseers who pay for parking are covered for the pier too. Keep your parking
        receipt handy.
      </TipCallout>

      <h2>Gulf State Park Pier Fishing</h2>
      <p>
        Depending on the time of year, anglers on the pier catch sheepshead, red drum, Spanish
        mackerel, flounder, Florida pompano, king mackerel, whiting and more. The pier also has
        wheelchair-accessible rail fishing, so more people can get a line in the water.
      </p>

      <h3>Licenses and Limits</h3>
      <p>
        The pier fishing fee does not include an Alabama saltwater and/or pier fishing license.
        Anglers must have a valid fishing license and follow creel and size limits, so sort out your
        license before you head out and know the limits for what you&apos;re targeting.
      </p>

      <h3>Rentals and Tackle</h3>
      <p>
        If you didn&apos;t bring gear, rod and reel rentals are $10 for 4 hours. The pier&apos;s Bait
        and Tackle Shop and indoor retail shop sell tackle (and souvenirs), so you can pick up what
        you need on site.
      </p>
      <p>
        Want to fish deeper water? Our{' '}
        <Link href="/blog/gulf-coast-fishing-guide">Gulf Coast fishing guide</Link> covers charters
        and other options.
      </p>
      <div className="not-prose my-6">
        <AffiliateLink href="fishingbooker-gulf-coast" label="Book a Gulf Shores Fishing Charter" provider="generic" />
      </div>

      <TipCallout title="License First" variant="warning">
        The pier fee is not a fishing license. Get your Alabama saltwater and/or pier fishing license
        before you start fishing, even if you&apos;re only renting a rod for a few hours.
      </TipCallout>

      <h2>Facilities on the Pier</h2>
      <ul>
        <li><strong>Covered seating areas</strong> for a break out of the sun or rain.</li>
        <li><strong>Comfort stations at the midpoint,</strong> so you don&apos;t have to walk all the way back.</li>
        <li><strong>An elevated observation deck</strong> for the view.</li>
        <li><strong>Signs about native fish, birds and wildlife,</strong> good for kids and first-timers.</li>
        <li><strong>Bait and Tackle Shop</strong> and an indoor retail shop with tackle and souvenirs.</li>
        <li><strong>ByWater Beachside Beach Bar &amp; Grill</strong> at the pier for food and drinks.</li>
      </ul>
      <p>
        Sightseeing is good value at $3 for adults. You don&apos;t have to fish to enjoy a walk out
        over the water, and in winter it&apos;s one of the better things to do on a clear day. Our{' '}
        <Link href="/blog/gulf-coast-in-january">Gulf Coast in January</Link> guide covers more
        cool-weather ideas.
      </p>

      <h2>Tips for a Better Pier Visit</h2>
      <ul>
        <li><strong>Pick your time.</strong> Because the pier never closes, you can plan around the weather and the light instead of a gate time. If you want help from staff, a rental or a question answered at the shop, go during staffed hours.</li>
        <li><strong>Dress for the wind.</strong> It&apos;s usually breezier out over the water than on the beach, so bring a layer, especially in the cooler months.</li>
        <li><strong>Bring sun protection.</strong> Covered seating helps, but much of the walk is in the open.</li>
        <li><strong>Give anglers room.</strong> If you&apos;re sightseeing, stay clear of lines and casting space along the rail.</li>
        <li><strong>Keep kids close.</strong> The signs about native fish, birds and wildlife make a good scavenger hunt, but keep an eye on little ones near the rail.</li>
      </ul>

      <h2>Nearby in the Park</h2>
      <p>
        The pier is just one part of Gulf State Park. Since a daily parking pass covers all park beach
        access, it&apos;s easy to pair the pier with a beach stop. Our{' '}
        <Link href="/blog/gulf-state-park-guide">Gulf State Park guide</Link> covers the beaches,
        trails and lodging, and the{' '}
        <Link href="/blog/gulf-state-park-campground-guide">Gulf State Park campground guide</Link>{' '}
        is the place to start if you want to stay inside the park and get the guest fishing discount.
        For more around town, see our{' '}
        <Link href="/blog/best-things-to-do-gulf-shores">best things to do in Gulf Shores</Link>.
      </p>

      <h2>FAQ</h2>
      <h3>Is the Gulf State Park Pier open 24 hours?</h3>
      <p>
        Yes. The pier is open 24 hours. Staff are on site for set hours that change by season; outside
        those hours, pay with the honor box or QR code.
      </p>
      <h3>How much does it cost to go on the Gulf State Park Pier?</h3>
      <p>
        Parking is $15 all day for a personal vehicle. Fishing is $10 all day for adults and
        sightseeing is $3. Paying daily parking includes one fishing permit or three sightseeing
        admissions. Kids 11 and under are free.
      </p>
      <h3>Do you need a fishing license on the Gulf State Park Pier?</h3>
      <p>
        Yes. The pier fee doesn&apos;t include an Alabama saltwater and/or pier fishing license, and
        anglers must have a valid license and follow creel and size limits.
      </p>
      <h3>Can you rent fishing gear at the pier?</h3>
      <p>
        Yes. Rod and reel rentals are $10 for 4 hours, and the Bait and Tackle Shop sells tackle.
      </p>

      <h2>Where to Stay</h2>
      <p>
        Staying in Gulf Shores puts the pier a short drive away for early or late fishing.
      </p>
      <div className="not-prose flex flex-col sm:flex-row gap-3 my-6">
        <AffiliateLink href="vrbo-gulf-shores" label="Browse Gulf Shores Rentals" provider="vrbo" />
        <AffiliateLink href="booking-gulf-shores" label="Find Gulf Shores Hotels" provider="booking" />
      </div>
    </>
  )
}
