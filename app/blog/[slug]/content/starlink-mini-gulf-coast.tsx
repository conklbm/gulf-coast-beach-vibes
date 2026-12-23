import TipCallout from '@/components/TipCallout'
import AffiliateLink from '@/components/AffiliateLink'
import Link from 'next/link'
import Image from 'next/image'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

const HOLIDAY_OFFER = 'https://starlink.com/roam/order?promoCode=6a577c9c-e8e4-472f-9491-528fff4a474d'
const REFERRAL = 'https://starlink.com/?referral=RC-DF-18449060-12941-95'

export default function StarlinkMiniGulfCoastContent() {
  return (
    <>
      <p className="text-xl text-navy/80 leading-relaxed font-medium">
        If you live anywhere around Mobile, Baldwin County, Gulf Shores, or Orange Beach, you already
        know the drill. A summer thunderstorm rolls through, or a tropical system heads our way, and
        suddenly the power flickers and the internet drops. And if you&apos;ve ever tried to get a
        signal out on the water or at a quiet campsite, you know cell coverage can disappear fast.
      </p>
      <p>
        That&apos;s why a lot of Gulf Coast folks have started looking at the Starlink Mini. It&apos;s
        a small, portable satellite internet dish that doesn&apos;t rely on cell towers or cable
        lines. And right now, there&apos;s a holiday deal that brings the price down quite a bit.
      </p>
      <p>
        Here&apos;s what it is, who it&apos;s good for, and how to get the deal plus a $150 referral
        bonus.
      </p>

      <h2>Why Gulf Coast Locals Are Looking at Starlink Mini</h2>

      <h3>Storm and Hurricane Backup Internet</h3>
      <p>
        When a storm knocks out the lines, a satellite connection can keep you online as long as you
        have power for it. That means you can check weather updates, stay in touch with family, and
        keep working if you need to. Plenty of people keep one packed away and pull it out when the
        forecast looks rough.
      </p>

      <h3>Boating and Fishing</h3>
      <p>
        Cell service gets spotty once you&apos;re out past the pass or down the bay. A portable dish
        can give you internet on the boat for weather radar, maps, and staying connected.
      </p>

      <h3>RV Trips and Camping</h3>
      <p>
        <Link href="/blog/gulf-state-park-campground-guide">Gulf State Park</Link>,{' '}
        <Link href="/destinations/dauphin-island">Dauphin Island</Link>, and the quieter campgrounds
        along the coast are great places to unplug. But sometimes you still need to check in for work
        or look something up. The Mini is small enough to bring along.
      </p>

      <h3>Beach Trips and Remote Work</h3>
      <p>
        If you&apos;re staying at a beach house or condo with slow Wi-Fi, or you want to work a few
        days from the coast, having your own internet connection is a nice backup.
      </p>

      <h3>Rural Homes</h3>
      <p>
        If you live out in the country in Baldwin or Mobile County where cable and fiber don&apos;t
        reach, satellite internet can be a solid option at home too.
      </p>

      <h2>The Starlink Holiday Deal, Explained</h2>

      <figure className="not-prose my-6">
        <Image
          src="/images/starlink-holiday-offer-50-percent-off-residential-ends-dec-26.webp"
          alt="Starlink homepage holiday offer showing 50% off Residential service in select areas, ending December 26, with At Home and On the Go ($99 Mini, typically $249) options"
          width={1920}
          height={945}
          className="rounded-2xl w-full h-auto"
        />
        <figcaption className="text-sm text-navy/60 mt-2">
          Starlink holiday offer: 50% off Residential service in select areas, ends December 26.
        </figcaption>
      </figure>

      <p>Starlink is running two holiday offers right now:</p>
      <ul>
        <li>
          <strong>On the Go (Roam):</strong> The Tesla Holiday offer runs{' '}
          <strong>through December 31</strong>. It includes the{' '}
          <strong>Starlink Mini for $99</strong> (normally $249) and a{' '}
          <strong>free first month</strong> of any Roam service. This is the portable option for
          travel, camping, and boating.
        </li>
        <li>
          <strong>At Home (Residential):</strong> There&apos;s{' '}
          <strong>50% off Residential service</strong> in select areas, and that offer{' '}
          <strong>ends December 26</strong>.
        </li>
      </ul>
      <p>
        If you want something you can move around, from the house to the boat to the campsite, the
        Roam Mini is the one to look at.
      </p>

      <h2>About the Referral Link in This Post</h2>
      <p>
        The link below is a <strong>Starlink customer referral link</strong> from Brooks, who runs
        Gulf Coast Beach Vibes and recently picked up a Starlink Mini himself. It&apos;s not an
        official Starlink or SpaceX partnership. If you&apos;re a new customer and order through the
        link, <strong>you and Brooks each get $150</strong>, as cash or service credit.
      </p>

      <figure className="not-prose my-6">
        <Image
          src="/images/starlink-roam-holiday-offer-one-time-payment-150-referral.webp"
          alt="Starlink Roam order page showing the Tesla Holiday offer through December 31, Starlink Mini for $99 (typically $249), the $150 referral bonus for each person, and One-Time Payment selected"
          width={1920}
          height={945}
          className="rounded-2xl w-full h-auto"
        />
        <figcaption className="text-sm text-navy/60 mt-2">
          The Roam order page: Tesla Holiday offer through December 31, Mini for $99, and $150 each
          with the referral.
        </figcaption>
      </figure>

      <h2>Step-by-Step: How to Stack the Holiday Deal and the Referral</h2>
      <p>The order matters, so follow these steps in the same browser tab.</p>
      <ol>
        <li>
          <strong>Open the holiday offer in a fresh browser tab:</strong>{' '}
          <a href={HOLIDAY_OFFER} {...ext}>
            starlink.com/roam/order (holiday offer)
          </a>
        </li>
        <li>
          <strong>In that same tab, paste the referral link into the address bar and press Enter:</strong>{' '}
          <a href={REFERRAL} {...ext}>
            {REFERRAL}
          </a>
        </li>
        <li>
          <strong>Choose &quot;On the Go&quot;</strong> ($99 Mini) and click &quot;Get Started.&quot;
        </li>
        <li>
          <strong>Look at the top right and make sure all 3 offers show up:</strong>
          <ul>
            <li>Tesla Holiday Offer (1 free month)</li>
            <li>Starlink Mini for $99</li>
            <li>$150 referral bonus for each of you</li>
          </ul>
        </li>
        <li>
          <strong>Select &quot;One-Time Payment&quot;</strong> (not installments) and{' '}
          <strong>&quot;Roam - Unlimited.&quot;</strong> You need both to get the free car adapter.
        </li>
        <li>
          <strong>Under Accessories, check the Car Adapter.</strong> It should change from $45 to
          Free.
        </li>
        <li>
          <strong>Check out.</strong> The total due today should be <strong>$119 plus tax</strong>:
          $99 for the Mini plus $20 for standard delivery. Your first month of service is free.
        </li>
      </ol>

      <figure className="not-prose my-6">
        <Image
          src="/images/starlink-mini-checkout-roam-unlimited-free-car-adapter-119.webp"
          alt="Starlink checkout with Roam Unlimited selected, the Car Adapter checked and marked Free, Mini Kit $99, Standard Delivery $20, and $119 due today before tax"
          width={1920}
          height={945}
          className="rounded-2xl w-full h-auto"
        />
        <figcaption className="text-sm text-navy/60 mt-2">
          Checkout with Roam Unlimited and the free Car Adapter: $119 due today before tax.
        </figcaption>
      </figure>

      <h2>Picking a Roam Plan</h2>
      <p>The order page lists a few Roam plans:</p>
      <ul>
        <li>
          <strong>Roam - 100GB:</strong> for occasional trips, camping, and getaways
        </li>
        <li>
          <strong>Roam - 300GB:</strong> for regular travelers with a few trips a month
        </li>
        <li>
          <strong>Roam - Unlimited:</strong> unlimited high-speed data, including international
          travel in 140+ countries
        </li>
      </ul>
      <p>
        Keep in mind that the free car adapter only comes with Roam Unlimited and a one-time payment.
        If you mainly want storm backup or lighter use, you can move to a smaller plan later, like the
        $55/month Roam 100GB plan. Choose what fits how you&apos;ll actually use it.
      </p>

      <TipCallout title="Order of the Links Matters" variant="tip">
        Open the holiday offer first, then paste the referral link into that same tab. If you do it
        the other way around, one of the offers may not show up. Check the top right of the order
        page before you check out.
      </TipCallout>

      <h2>How to Make Sure Your $150 Bonus Actually Tracks</h2>
      <p>A few things can keep the referral bonus from counting, so double-check these:</p>
      <ul>
        <li>
          <strong>You must be a new Starlink customer.</strong> It won&apos;t count if you&apos;ve
          had Starlink before.
        </li>
        <li>
          <strong>Order directly on starlink.com through the referral link.</strong> Kits bought at
          Best Buy, Home Depot, or from resellers don&apos;t qualify.
        </li>
        <li>
          <strong>Choose an eligible Residential or Roam plan.</strong> Business and Priority plans
          don&apos;t count.
        </li>
        <li>
          <strong>Make sure the $150 referral line shows on the order page</strong> before you check
          out.
        </li>
        <li>
          <strong>Keep your service active for 2 full monthly billing cycles.</strong> The bonus is
          paid after that. Standby Mode doesn&apos;t count toward those 2 cycles.
        </li>
        <li>
          <strong>Your service address needs to be in the US,</strong> the same country as the person
          who referred you.
        </li>
      </ul>

      <h2>A Few Practical Tips</h2>
      <ul>
        <li>
          <strong>Power matters.</strong> Starlink needs electricity, so if the power is out during a
          storm, you&apos;ll need a generator, battery station, or your vehicle to run it.
        </li>
        <li>
          <strong>Give it a clear view of the sky.</strong> Trees, roofs, and tall buildings can get
          in the way, so set it somewhere open.
        </li>
        <li>
          <strong>Test it before you need it.</strong> Set it up on a calm day so you know how it
          works before a storm is on the way.
        </li>
      </ul>

      <h2>The Bottom Line</h2>
      <p>
        For Gulf Coast families, boaters, campers, and remote workers, the Starlink Mini is a handy
        piece of gear to have around, especially during storm season. With the Mini at $99 instead of
        $249, a free first month, and a free car adapter, the holiday deal is a good time to grab one
        if you&apos;ve been thinking about it.
      </p>
      <p>
        Just remember the dates. The Residential 50% off offer ends <strong>December 26</strong>, and
        the Roam holiday offer runs <strong>through December 31</strong>.
      </p>
      <p>
        Here&apos;s the referral link again:{' '}
        <a href={REFERRAL} {...ext}>
          {REFERRAL}
        </a>
        . Open the{' '}
        <a href={HOLIDAY_OFFER} {...ext}>
          holiday offer
        </a>{' '}
        first, then paste this link into the same tab.
      </p>

      <h2>Where to Stay on the Gulf Coast</h2>
      <p>
        Planning a beach trip or a camping weekend? Browse rentals in{' '}
        <Link href="/destinations/gulf-shores">Gulf Shores</Link> and{' '}
        <Link href="/destinations/orange-beach">Orange Beach</Link>, or check our guide to{' '}
        <Link href="/blog/gulf-coast-camping">camping on the Gulf Coast</Link>.
      </p>
      <div className="not-prose flex flex-col sm:flex-row gap-3 my-6">
        <AffiliateLink href="vrbo-gulf-shores" label="Browse Gulf Shores Rentals" provider="vrbo" />
        <AffiliateLink href="vrbo-orange-beach" label="Browse Orange Beach Rentals" provider="vrbo" />
      </div>

      <h2>FAQ</h2>
      <h3>Does Starlink Mini work during a power outage?</h3>
      <p>
        Only if you can power it. Starlink needs electricity, so during a storm outage you&apos;ll
        need a generator, battery station, or your vehicle.
      </p>
      <h3>Can I use Starlink Mini on a boat or at a campsite?</h3>
      <p>
        Yes. The Mini is built to be portable, and Starlink&apos;s Roam plans are made for travel,
        camping, and boating. Give it a clear view of the sky.
      </p>
      <h3>How much is the Starlink Mini holiday deal?</h3>
      <p>
        With the Tesla Holiday offer, the Mini is $99 (normally $249), the first month of Roam
        service is free, and the car adapter is free with Roam Unlimited and a one-time payment.
        With $20 standard delivery, that&apos;s $119 due today before tax. The Roam offer runs
        through December 31.
      </p>
      <h3>How do I get the $150 referral bonus?</h3>
      <p>
        Be a new Starlink customer, order directly on starlink.com through the referral link on an
        eligible Residential or Roam plan, and keep the service active for 2 full monthly billing
        cycles.
      </p>
    </>
  )
}
