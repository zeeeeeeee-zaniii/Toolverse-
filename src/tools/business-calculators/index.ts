import { createTextTool, BUSINESS_CALCULATORS_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';
import { businessDepth } from '../calculator-depth/specs.ts';
import { businessDepth5 } from '../calculator-depth/specs5.ts';

// Step 67 mega expansion — 25 Business calculators from verified CSV.
// Exact formulas, currency-agnostic, browser-only (0 bytes uploaded).
type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Business)`, summaryEn,
    summaryUr: 'براؤزر میں مفت کاروباری کیلکولیٹر — فارمولا نتیجے کے ساتھ لکھا ہے۔',
    methodText, keywords, fields, compute };
}
const f = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
function pos(v: string | number, label: string, max = 1e15): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0 || n > max) throw new Error(`${label} must be above 0 and at most ${max}.`);
  return n;
}
function nonNeg(v: string | number, label: string, max = 1e15): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0 || n > max) throw new Error(`${label} must be 0 or more and at most ${max}.`);
  return n;
}
const r = (x: number) => Number(x.toPrecision(12)).toLocaleString('en-US', { maximumFractionDigits: 6 });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });

const specs: TextToolSpec[] = [
  mk('profit-calculator', 'Profit Calculator', 'Gross profit, margin and markup from revenue and cost.', ['profit calculator', 'munafa calculator'],
    [f('revenue', 'Revenue', 100000), f('cost', 'Total cost', 70000)], ({ revenue, cost }) => {
      const rev = pos(revenue,'Revenue'), c = nonNeg(cost,'Cost'), p = rev-c;
      return out(`Profit = ${r(p)}\nMargin = ${r(p/rev*100)} % of revenue\nMarkup = ${c>0?r(p/c*100):'—'} % on cost`, 'Margin is on revenue, markup is on cost — they are different'); }, 'profit = revenue − cost'),
  mk('revenue-calculator', 'Revenue Calculator', 'Revenue from units sold and price per unit.', ['revenue calculator'],
    [f('units', 'Units sold', 500), f('price', 'Price per unit', 200)], ({ units, price }) => {
      const u = pos(units,'Units'), p = pos(price,'Price');
      return out(`Revenue = units × price = ${r(u*p)}`, 'Before costs, discounts and tax'); }, 'revenue = units × price'),
  mk('pricing-calculator', 'Pricing Calculator', 'Selling price for a target margin on cost.', ['pricing calculator', 'price calculator business'],
    [f('cost', 'Unit cost', 700), f('margin', 'Target margin (%)', 30)], ({ cost, margin }) => {
      const c = pos(cost,'Unit cost'), m = pos(margin,'Margin',99.99);
      const price = c/(1-m/100);
      return out(`Selling price = cost ÷ (1 − margin) = ${r(price)}\nProfit per unit = ${r(price-c)}`, 'Margin on selling price, not markup on cost'); }, 'price = cost/(1−margin)'),
  mk('invoice-calculator', 'Invoice Calculator', 'Invoice total with discount and tax.', ['invoice calculator', 'bill calculator'],
    [f('subtotal', 'Subtotal before discount/tax', 100000), f('discount', 'Discount (%)', 10), f('tax', 'Tax / GST (%)', 18)], ({ subtotal, discount, tax }) => {
      const s = pos(subtotal,'Subtotal'), d = nonNeg(discount,'Discount',100), t = nonNeg(tax,'Tax',1000);
      const after = s*(1-d/100), taxAmt = after*t/100;
      return out(`After discount = ${r(after)}\nTax = ${r(taxAmt)}\nInvoice total = ${r(after+taxAmt)}`, 'Discount applied first, then tax on discounted amount — check your tax rules'); }, 'total = subtotal×(1−discount)×(1+tax)'),
  mk('budget-calculator', 'Budget Calculator', 'Monthly surplus/deficit and savings rate.', ['budget calculator', 'monthly budget'],
    [f('income', 'Monthly income', 150000), f('expenses', 'Monthly expenses', 110000)], ({ income, expenses }) => {
      const inc = pos(income,'Income'), exp = nonNeg(expenses,'Expenses'), left = inc-exp;
      return out(`${left>=0?'Surplus':'Deficit'} = ${r(Math.abs(left))} per month\nSavings rate = ${r(left/inc*100)} % of income`, '50/30/20 rule is a guide, not a requirement'); }, 'surplus = income − expenses'),
  mk('runway-calculator', 'Runway Calculator', 'Months of cash runway at current burn.', ['runway calculator', 'cash runway'],
    [f('cash', 'Cash in bank', 1200000), f('burn', 'Net monthly burn', 200000)], ({ cash, burn }) => {
      const c = pos(cash,'Cash'), b = pos(burn,'Monthly burn');
      return out(`Runway = cash ÷ burn = ${r(c/b)} months`, 'Assumes burn stays constant; revenue growth extends runway'); }, 'runway = cash ÷ burn'),
  mk('burn-rate-calculator', 'Burn Rate Calculator', 'Net and gross monthly burn rate.', ['burn rate calculator'],
    [f('expenses', 'Monthly expenses', 500000), f('revenue', 'Monthly revenue', 300000)], ({ expenses, revenue }) => {
      const e = pos(expenses,'Expenses'), rev = nonNeg(revenue,'Revenue');
      return out(`Gross burn = ${r(e)} /month\nNet burn = ${r(e-rev)} /month`, rev>=e ? 'Revenue covers expenses — net burn is zero or negative (cash-generating)' : 'Net burn is cash lost each month'); }, 'net burn = expenses − revenue'),
  mk('cac-calculator', 'CAC Calculator', 'Customer acquisition cost.', ['cac calculator', 'customer acquisition cost'],
    [f('spend', 'Sales + marketing spend', 300000), f('customers', 'New customers acquired', 150)], ({ spend, customers }) => {
      const s = pos(spend,'Spend'), c = pos(customers,'Customers');
      return out(`CAC = spend ÷ new customers = ${r(s/c)} per customer`, 'Use same period for spend and customers'); }, 'CAC = spend ÷ customers'),
  mk('ltv-calculator', 'LTV Calculator', 'Customer lifetime value from revenue, margin and lifetime.', ['ltv calculator', 'customer lifetime value', 'clv calculator'],
    [f('revenue', 'Revenue per customer / month', 2000), f('margin', 'Gross margin (%)', 60), f('months', 'Average lifetime (months)', 24)], ({ revenue, margin, months }) => {
      const rev = pos(revenue,'Revenue'), m = pos(margin,'Margin',100), mo = pos(months,'Lifetime',1200);
      return out(`LTV (gross profit) = ${r(rev*m/100*mo)}\nLTV (revenue) = ${r(rev*mo)}`, 'Undiscounted; compare LTV with CAC — LTV:CAC above 3:1 is a common healthy benchmark'); }, 'LTV = revenue × margin × lifetime'),
  mk('churn-calculator', 'Churn Calculator', 'Customer churn rate for a period.', ['churn calculator', 'churn rate'],
    [f('start', 'Customers at start', 1000), f('lost', 'Customers lost in period', 50)], ({ start, lost }) => {
      const s = pos(start,'Starting customers'), l = nonNeg(lost,'Customers lost');
      if (l > s) throw new Error('Customers lost cannot exceed starting customers.');
      return out(`Churn rate = ${r(l/s*100)} %\nRetained = ${r(s-l)} customers (${r((s-l)/s*100)} %)`, 'Exclude new customers added during the period'); }, 'churn = lost ÷ start × 100'),
  mk('mrr-calculator', 'MRR Calculator', 'Monthly recurring revenue and ARR.', ['mrr calculator', 'monthly recurring revenue'],
    [f('customers', 'Paying customers', 250), f('price', 'Average monthly price', 1500)], ({ customers, price }) => {
      const c = pos(customers,'Customers'), p = pos(price,'Monthly price');
      return out(`MRR = customers × price = ${r(c*p)}\nARR (run rate) = ${r(c*p*12)}`, 'ARR here is MRR × 12 run rate, not trailing revenue'); }, 'MRR = customers × price'),
  mk('arr-calculator', 'ARR Calculator', 'Annual recurring revenue from MRR and growth.', ['arr calculator', 'annual recurring revenue'],
    [f('mrr', 'Current MRR', 375000), f('growth', 'Monthly growth (%)', 5)], ({ mrr, growth }) => {
      const m = pos(mrr,'MRR'), g = Number(growth);
      if (!Number.isFinite(g) || g <= -100 || g > 1000) throw new Error('Monthly growth must be above −100%.');
      return out(`ARR (run rate) = MRR × 12 = ${r(m*12)}\nMRR in 12 months at ${r(g)}%/mo = ${r(m*(1+g/100)**12)}`, 'Growth compounds monthly'); }, 'ARR = MRR × 12'),
  mk('conversion-rate-calculator', 'Conversion Rate Calculator', 'Conversion rate from visitors and conversions.', ['conversion rate calculator'],
    [f('visitors', 'Visitors / sessions', 10000), f('conversions', 'Conversions', 350)], ({ visitors, conversions }) => {
      const v = pos(visitors,'Visitors'), c = nonNeg(conversions,'Conversions');
      if (c > v) throw new Error('Conversions cannot exceed visitors for a simple rate.');
      return out(`Conversion rate = ${r(c/v*100)} %`, 'Define conversion clearly (purchase, signup, lead)'); }, 'rate = conversions ÷ visitors × 100'),
  mk('ctr-calculator', 'CTR Calculator', 'Click-through rate from impressions and clicks.', ['ctr calculator', 'click through rate'],
    [f('impressions', 'Impressions', 50000), f('clicks', 'Clicks', 1500)], ({ impressions, clicks }) => {
      const i = pos(impressions,'Impressions'), c = nonNeg(clicks,'Clicks');
      if (c > i) throw new Error('Clicks cannot exceed impressions.');
      return out(`CTR = ${r(c/i*100)} %`, 'Benchmarks vary widely by channel and placement'); }, 'CTR = clicks ÷ impressions × 100'),
  mk('cpc-calculator', 'CPC Calculator', 'Average cost per click.', ['cpc calculator', 'cost per click'],
    [f('spend', 'Ad spend', 60000), f('clicks', 'Clicks', 1500)], ({ spend, clicks }) => {
      const s = pos(spend,'Ad spend'), c = pos(clicks,'Clicks');
      return out(`Average CPC = spend ÷ clicks = ${r(s/c)}`, 'Average across the campaign/period'); }, 'CPC = spend ÷ clicks'),
  mk('cpm-calculator', 'CPM Calculator', 'Cost per thousand impressions.', ['cpm calculator', 'cost per mille'],
    [f('spend', 'Ad spend', 60000), f('impressions', 'Impressions', 500000)], ({ spend, impressions }) => {
      const s = pos(spend,'Ad spend'), i = pos(impressions,'Impressions');
      return out(`CPM = spend ÷ impressions × 1000 = ${r(s/i*1000)}`, 'Cost to reach 1,000 impressions'); }, 'CPM = spend/impressions × 1000'),
  mk('roas-calculator', 'ROAS Calculator', 'Return on ad spend.', ['roas calculator', 'return on ad spend'],
    [f('revenue', 'Revenue from ads', 300000), f('spend', 'Ad spend', 60000)], ({ revenue, spend }) => {
      const rev = nonNeg(revenue,'Revenue'), s = pos(spend,'Ad spend');
      return out(`ROAS = revenue ÷ spend = ${r(rev/s)}× (${r(rev/s*100)} %)`, 'Revenue ROAS, not profit — subtract product costs for profit'); }, 'ROAS = revenue ÷ ad spend'),
  mk('aov-calculator', 'AOV Calculator', 'Average order value.', ['aov calculator', 'average order value'],
    [f('revenue', 'Total revenue', 900000), f('orders', 'Number of orders', 600)], ({ revenue, orders }) => {
      const rev = pos(revenue,'Revenue'), o = pos(orders,'Orders');
      return out(`AOV = revenue ÷ orders = ${r(rev/o)} per order`, 'Use same period for revenue and orders'); }, 'AOV = revenue ÷ orders'),
  mk('retention-calculator', 'Retention Calculator', 'Customer retention rate for a period.', ['retention calculator', 'retention rate'],
    [f('start', 'Customers at start', 1000), f('end', 'Customers at end', 1080), f('newCustomers', 'New customers added', 180)], ({ start, end, newCustomers }) => {
      const s = pos(start,'Starting customers'), e = nonNeg(end,'Ending customers'), n = nonNeg(newCustomers,'New customers');
      const retained = e-n;
      if (retained < 0 || retained > s) throw new Error('End minus new must be between 0 and starting customers.');
      return out(`Retention rate = (end − new) ÷ start = ${r(retained/s*100)} %\nChurn = ${r(100-retained/s*100)} %`, 'New customers excluded so growth does not hide churn'); }, 'retention = (E−N)/S × 100'),
  mk('market-share-calculator', 'Market Share Calculator', 'Market share by revenue or units.', ['market share calculator'],
    [f('yours', 'Your revenue / units', 2500000), f('market', 'Total market revenue / units', 20000000)], ({ yours, market }) => {
      const y = nonNeg(yours,'Your figure'), m = pos(market,'Market total');
      if (y > m) throw new Error('Your figure cannot exceed total market.');
      return out(`Market share = ${r(y/m*100)} %`, 'Define market (geography, segment, period) consistently'); }, 'share = yours ÷ market × 100'),
  mk('growth-rate-calculator', 'Growth Rate Calculator', 'Period growth and CAGR from start/end values.', ['growth rate calculator', 'cagr business'],
    [f('start', 'Starting value', 100000), f('end', 'Ending value', 161051), f('periods', 'Number of periods (years)', 5)], ({ start, end, periods }) => {
      const s = pos(start,'Starting value'), e = pos(end,'Ending value'), n = pos(periods,'Periods',1000);
      return out(`Total growth = ${r((e/s-1)*100)} %\nCAGR = ${r(((e/s)**(1/n)-1)*100)} % per period`, 'CAGR smooths growth; actual path may vary'); }, 'CAGR = (end/start)^(1/n) − 1'),
  mk('payback-calculator', 'Payback Calculator', 'Simple payback period for an investment.', ['payback calculator', 'payback period'],
    [f('investment', 'Initial investment', 600000), f('cashflow', 'Net cash inflow / month', 50000)], ({ investment, cashflow }) => {
      const inv = pos(investment,'Investment'), cf = pos(cashflow,'Monthly cash inflow');
      return out(`Payback = investment ÷ monthly inflow = ${r(inv/cf)} months (${r(inv/cf/12)} years)`, 'Simple payback ignores time value of money'); }, 'payback = investment ÷ inflow'),
  mk('valuation-calculator', 'Valuation Calculator', 'Revenue-multiple business valuation estimate.', ['valuation calculator', 'business valuation'],
    [f('revenue', 'Annual revenue', 12000000), f('multiple', 'Revenue multiple (×)', 3)], ({ revenue, multiple }) => {
      const rev = pos(revenue,'Annual revenue'), m = pos(multiple,'Multiple',1000);
      return out(`Estimated value = revenue × multiple = ${r(rev*m)}`, 'Rough estimate only — real valuation depends on profit, growth, risk and comparable deals'); }, 'value = revenue × multiple'),
  mk('equity-calculator', 'Equity Calculator', 'Investor equity share from investment and valuation.', ['equity calculator', 'startup equity'],
    [f('investment', 'Investment amount', 5000000), f('preMoney', 'Pre-money valuation', 20000000)], ({ investment, preMoney }) => {
      const inv = pos(investment,'Investment'), pre = pos(preMoney,'Pre-money valuation');
      const post = pre+inv;
      return out(`Post-money valuation = ${r(post)}\nInvestor equity = ${r(inv/post*100)} %\nExisting owners keep ${r(pre/post*100)} %`, 'Before option pools, convertibles and other terms'); }, 'equity = investment ÷ post-money'),
  mk('quote-calculator', 'Quote Calculator', 'Quote total from items, labour and margin.', ['quote calculator', 'quotation calculator'],
    [f('materials', 'Materials cost', 80000), f('labour', 'Labour cost', 30000), f('margin', 'Margin on cost (%)', 20)], ({ materials, labour, margin }) => {
      const m = nonNeg(materials,'Materials'), l = nonNeg(labour,'Labour'), mg = nonNeg(margin,'Margin',10000);
      const cost = m+l, total = cost*(1+mg/100);
      if (cost <= 0) throw new Error('Materials plus labour must be above 0.');
      return out(`Total cost = ${r(cost)}\nQuote total = ${r(total)}\nMargin amount = ${r(total-cost)}`, 'Tax not included — add separately if applicable'); }, 'quote = (materials+labour) × (1+margin)'),
];

export const tools = [...specs, ...businessDepth, ...businessDepth5].map((spec) => createTextTool(spec, {
  slug: 'business-calculators', categoryId: 'cat-business-calculators',
  filterGroup: 'business-calculators', categoryName: BUSINESS_CALCULATORS_CATEGORY,
}));
export default tools;
