import { GuideLink, usd } from './editorial';
import { sources } from './guide-sources';

const purchases = [
  {
    label: 'Lavex upright vacuum',
    pack: '1 × 12-inch vacuum',
    price: 184.99,
    url: 'https://www.webstaurantstore.com/lavex-janitorial-12-upright-bagged-vacuum-cleaner/457LAVEX12.html',
  },
  {
    label: 'Lavex wet mop kit',
    pack: '35 qt bucket, handle, sign and 12 mop heads',
    price: 82.99,
    url: 'https://www.webstaurantstore.com/lavex-janitorial-wet-mop-kit-with-35-qt-yellow-mop-bucket-wet-floor-sign-mop-head-and-handle/274MOPKITYE.html',
  },
  {
    label: 'Unger microfiber cloths',
    pack: '10 cloths',
    price: 47.8,
    url: 'https://www.webstaurantstore.com/unger-mb40r-smartcolor-microwipe-16-x-16-red-medium-duty-microfiber-cleaning-cloth-pack/905MB40R.html',
  },
  {
    label: 'Noble floor cleaning concentrate',
    pack: '4 × 1 gallon',
    price: 88.49,
    url: 'https://www.webstaurantstore.com/noble-eco-step-and-shine-1-gallon-concentrated-no-rinse-floor-cleaner-case/147ENZFC1G.html',
  },
  { ...sources.liners, label: 'Lavex 55-gallon liners', pack: '50 bags', price: 29.99 },
  {
    label: 'Cordova nitrile gloves',
    pack: '12 pairs, large',
    price: 23.49,
    url: 'https://www.webstaurantstore.com/nitrile-glove-flock-lined-15-mil-large-pair-pack/1678126NL.html',
  },
];

const subtotal = purchases.reduce((sum, item) => sum + item.price, 0);
const llcFiling = 300;
const annualInsuranceSample = 705;

export function StartupBudget() {
  return (
    <section id="startup-budget" className="startup article-body" aria-labelledby="budget-heading">
      <h2 id="budget-heading">Startup cost example: Austin, Texas</h2>
      <p>
        This example assumes one owner cleaning small offices with an existing vehicle. The six purchases
        below use public retail prices checked December 7, 2026, before sales tax and shipping. Match bag
        sizes and cleaning products to the actual site before buying.
      </p>
      <dl className="directory">
        {purchases.map(({ label, pack, price, url }) => (
          <div key={url}>
            <dt>
              <a href={url}>{label}</a>
            </dt>
            <dd>
              {usd(price)} · {pack}
            </dd>
          </div>
        ))}
        <div>
          <dt>Equipment and initial supplies</dt>
          <dd>
            <strong>{usd(subtotal)}</strong>
          </dd>
        </div>
      </dl>
      <p>
        With the <a href={sources.travisDba.url}>$23 Travis County assumed-name base filing fee</a>, the sole
        proprietor’s subtotal is <strong>{usd(subtotal + 23)}</strong>. With the{' '}
        <a href={sources.texasFees.url}>{usd(llcFiling)} Texas LLC formation fee</a>, the subtotal is{' '}
        <strong>{usd(subtotal + llcFiling)}</strong> for an LLC using its legal name. See the{' '}
        <GuideLink name="texas">Texas registration and tax checklist</GuideLink> for applicable fees and
        permit details.
      </p>
      <p>
        <a href={sources.insuranceCosts.url}>Insureon’s general liability sample</a> reports $59 monthly or{' '}
        {usd(annualInsuranceSample)} annually for cleaning businesses buying through its platform, with
        typical limits of $1 million per occurrence and $2 million aggregate. Using that annual figure, the
        LLC filing, initial purchases and one year of general liability total{' '}
        <strong>{usd(subtotal + llcFiling + annualInsuranceSample)}</strong>. Use your own quote when building
        your budget.
      </p>
      <p>
        Budget separately for coverage, other cleaning products and customer paper goods, equipment upkeep,
        travel, labor and the cash you need until the first invoice clears.
      </p>
    </section>
  );
}
