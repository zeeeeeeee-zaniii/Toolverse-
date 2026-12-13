import { createTextTool, FINANCE_CALCULATORS_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';
import { financeDepth8 } from '../calculator-depth/specs8.ts';
import { financeDepth } from '../calculator-depth/specs.ts';
import { specialisedDepth } from '../calculator-depth/specs2.ts';
import { financeDepth3 } from '../calculator-depth/specs3.ts';
import { financeResearch } from '../mega-depth/specs5.ts';
import { financeTraffic } from '../mega-depth/specs6.ts';
import { financeDepth4 } from '../calculator-depth/specs4.ts';
import { financeDepth5 } from '../calculator-depth/specs5.ts';
import { financeDepth6 } from '../calculator-depth/specs6.ts';
import { financeDepth7 } from '../calculator-depth/specs7.ts';

// Step 65 mega expansion — 25 Finance Calculators from the verified CSV
// (TV-T-6817–6819, 6824–6827, 6831, 6836, 6838, 6843–6847, 6850–6853,
// 6858–6859, 6873, 6893, 6897, 8727). Exact formulas, assumptions stated in
// each result. Zakat is not in the verified CSV, so it is not invented here.

type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, titleUr: string, summaryEn: string,
  keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return {
    slug, titleEn, titleUr, summaryEn,
    summaryUr: 'براؤزر میں مفت مالی کیلکولیٹر — فارمولا اور مفروضے نتیجے کے ساتھ لکھے ہیں۔',
    methodText, keywords, fields, compute,
  };
}
const f = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
function num(value: string | number, label: string, min: number, max = 1e12): number {
  const n = Number(value);
  if (!Number.isFinite(n) || n < min || n > max) throw new Error(`${label} must be between ${min} and ${max}.`);
  return n;
}
const money = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 });
function emi(principal: number, annualRate: number, months: number): number {
  const r = annualRate / 1200;
  if (r === 0) return principal / months;
  return (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
}
function loanResult(principal: number, rate: number, years: number, label: string) {
  const months = Math.round(years * 12);
  if (months < 1) throw new Error('Term must be at least one month.');
  const monthly = emi(principal, rate, months);
  const total = monthly * months;
  return {
    formattedResult: `${label}: ${money(monthly)} per month\nTotal paid: ${money(total)}\nTotal interest: ${money(total - principal)}`,
    detailText: `${months} monthly payments at ${rate}% yearly interest (fixed rate assumed)`,
  };
}
const loanFields = [f('principal', 'Loan amount', 500000), f('rate', 'Yearly interest rate %', 12), f('years', 'Term (years)', 5)];

const specs: TextToolSpec[] = [
  mk('emi-calculator', 'EMI Calculator', 'ای ایم آئی کیلکولیٹر (EMI Calculator)',
    'Calculate the monthly EMI for any loan amount, rate and term.',
    ['emi calculator', 'monthly installment calculator', 'qist calculator'],
    loanFields,
    ({ principal, rate, years }) => loanResult(num(principal, 'Loan amount', 1), num(rate, 'Rate', 0, 100), num(years, 'Term', 0.1, 50), 'EMI'),
    'EMI = P·r·(1+r)^n / ((1+r)^n − 1), r = monthly rate'),

  mk('loan-calculator', 'Loan Calculator', 'قرض کیلکولیٹر (Loan Calculator)',
    'Monthly payment, total paid and total interest for a loan.',
    ['loan calculator', 'loan payment calculator'],
    loanFields,
    ({ principal, rate, years }) => loanResult(num(principal, 'Loan amount', 1), num(rate, 'Rate', 0, 100), num(years, 'Term', 0.1, 50), 'Monthly payment'),
    'Standard amortising-loan formula, fixed rate'),

  mk('mortgage-calculator', 'Mortgage Calculator', 'رہن کیلکولیٹر (Mortgage Calculator)',
    'Monthly mortgage payment from home price, deposit and rate.',
    ['mortgage calculator', 'home loan calculator', 'ghar ka loan'],
    [f('price', 'Home price', 10000000), f('deposit', 'Deposit / down payment', 2000000),
     f('rate', 'Yearly interest rate %', 11), f('years', 'Term (years)', 20)],
    ({ price, deposit, rate, years }) => {
      const p = num(price, 'Home price', 1); const d = num(deposit, 'Deposit', 0);
      if (d >= p) throw new Error('Deposit must be less than the home price.');
      const res = loanResult(p - d, num(rate, 'Rate', 0, 100), num(years, 'Term', 0.1, 50), 'Monthly mortgage');
      return { ...res, detailText: `Loan ${money(p - d)} after ${money(d)} deposit · ${res.detailText} · taxes/insurance not included` };
    },
    'EMI formula on (price − deposit); taxes and insurance excluded'),

  mk('compound-interest-calculator', 'Compound Interest Calculator', 'مرکب سود کیلکولیٹر (Compound Interest)',
    'Future value with compound interest, monthly additions optional.',
    ['compound interest calculator', 'compound munafa'],
    [f('principal', 'Starting amount', 100000), f('rate', 'Yearly rate %', 10),
     f('years', 'Years', 10), f('monthly', 'Monthly addition', 5000)],
    ({ principal, rate, years, monthly }) => {
      const p = num(principal, 'Starting amount', 0); const r = num(rate, 'Rate', 0, 100) / 1200;
      const months = Math.round(num(years, 'Years', 0.1, 60) * 12); const m = num(monthly, 'Monthly addition', 0);
      const fv = r === 0 ? p + m * months : p * (1 + r) ** months + m * (((1 + r) ** months - 1) / r);
      const invested = p + m * months;
      return {
        formattedResult: `Future value: ${money(fv)}\nYou put in: ${money(invested)}\nGrowth: ${money(fv - invested)}`,
        detailText: 'Monthly compounding; additions at each month end',
      };
    },
    'FV = P(1+r)^n + monthly × (((1+r)^n − 1) / r)'),

  mk('sip-calculator', 'SIP Calculator', 'ایس آئی پی کیلکولیٹر (SIP Calculator)',
    'Value of a monthly SIP investment at an expected return.',
    ['sip calculator', 'monthly investment calculator'],
    [f('monthly', 'Monthly investment', 10000), f('rate', 'Expected yearly return %', 12), f('years', 'Years', 10)],
    ({ monthly, rate, years }) => {
      const m = num(monthly, 'Monthly investment', 1); const r = num(rate, 'Return', 0, 100) / 1200;
      const months = Math.round(num(years, 'Years', 0.1, 60) * 12);
      const fv = r === 0 ? m * months : m * (((1 + r) ** months - 1) / r) * (1 + r);
      return {
        formattedResult: `Future value: ${money(fv)}\nInvested: ${money(m * months)}\nEstimated gains: ${money(fv - m * months)}`,
        detailText: 'SIP at month start; return is an estimate, not guaranteed',
      };
    },
    'FV = monthly × (((1+r)^n − 1) / r) × (1+r)'),

  mk('fd-calculator', 'FD Calculator', 'فکسڈ ڈپازٹ کیلکولیٹر (FD Calculator)',
    'Maturity value of a fixed deposit with quarterly compounding.',
    ['fd calculator', 'fixed deposit calculator'],
    [f('principal', 'Deposit amount', 200000), f('rate', 'Yearly rate %', 9), f('years', 'Years', 3)],
    ({ principal, rate, years }) => {
      const p = num(principal, 'Deposit', 1); const r = num(rate, 'Rate', 0, 100) / 100;
      const y = num(years, 'Years', 0.1, 30);
      const fv = p * (1 + r / 4) ** (4 * y);
      return {
        formattedResult: `Maturity value: ${money(fv)}\nInterest earned: ${money(fv - p)}`,
        detailText: 'Quarterly compounding assumed — check your bank terms',
      };
    },
    'FV = P(1 + r/4)^(4 × years)'),

  mk('rd-calculator', 'RD Calculator', 'ریکورنگ ڈپازٹ کیلکولیٹر (RD Calculator)',
    'Maturity value of monthly recurring deposits.',
    ['rd calculator', 'recurring deposit calculator'],
    [f('monthly', 'Monthly deposit', 10000), f('rate', 'Yearly rate %', 8), f('years', 'Years', 5)],
    ({ monthly, rate, years }) => {
      const m = num(monthly, 'Monthly deposit', 1); const r = num(rate, 'Rate', 0, 100) / 1200;
      const months = Math.round(num(years, 'Years', 0.1, 30) * 12);
      const fv = r === 0 ? m * months : m * (((1 + r) ** months - 1) / r) * (1 + r);
      return {
        formattedResult: `Maturity value: ${money(fv)}\nDeposited: ${money(m * months)}\nInterest: ${money(fv - m * months)}`,
        detailText: 'Monthly compounding approximation — bank RD uses quarterly compounding',
      };
    },
    'Annuity-due formula with monthly rate'),

  mk('retirement-calculator', 'Retirement Calculator', 'ریٹائرمنٹ کیلکولیٹر (Retirement Calculator)',
    'How much to save monthly to reach a retirement target.',
    ['retirement calculator', 'retirement savings planner'],
    [f('target', 'Target amount at retirement', 20000000), f('current', 'Already saved', 500000),
     f('rate', 'Expected yearly return %', 10), f('years', 'Years until retirement', 25)],
    ({ target, current, rate, years }) => {
      const t = num(target, 'Target', 1); const c = num(current, 'Already saved', 0);
      const r = num(rate, 'Return', 0, 100) / 1200; const months = Math.round(num(years, 'Years', 0.5, 60) * 12);
      const grownCurrent = c * (1 + r) ** months;
      const gap = t - grownCurrent;
      const monthly = gap <= 0 ? 0 : r === 0 ? gap / months : (gap * r) / (((1 + r) ** months - 1) * (1 + r));
      return {
        formattedResult: gap <= 0
          ? `Your current savings alone may reach ${money(grownCurrent)} — target covered at this return.`
          : `Save ${money(monthly)} per month\nCurrent savings grow to: ${money(grownCurrent)}\nRemaining gap: ${money(gap)}`,
        detailText: 'Estimate only — inflation and taxes not included',
      };
    },
    'Monthly saving solved from future-value annuity formula'),

  mk('savings-goal-calculator', 'Savings Goal Calculator', 'بچت ہدف کیلکولیٹر (Savings Goal)',
    'Monthly saving needed to reach any goal amount.',
    ['savings goal calculator', 'bachat calculator'],
    [f('goal', 'Goal amount', 600000), f('saved', 'Already saved', 50000),
     f('months', 'Months to save', 12), f('rate', 'Yearly return %', 0)],
    ({ goal, saved, months, rate }) => {
      const g = num(goal, 'Goal', 1); const s = num(saved, 'Already saved', 0);
      const n = Math.round(num(months, 'Months', 1, 600)); const r = num(rate, 'Return', 0, 100) / 1200;
      const gap = g - s * (1 + r) ** n;
      const monthly = gap <= 0 ? 0 : r === 0 ? gap / n : (gap * r) / (((1 + r) ** n - 1) * (1 + r));
      return {
        formattedResult: gap <= 0 ? 'Goal already covered by current savings.' : `Save ${money(monthly)} per month for ${n} months`,
        detailText: r === 0 ? 'No return assumed — plain division' : 'Monthly compounding at your return rate',
      };
    },
    'Annuity formula solved for monthly payment'),

  mk('credit-card-payoff-calculator', 'Credit Card Payoff Calculator', 'کریڈٹ کارڈ ادائیگی (Credit Card Payoff)',
    'Months and interest to clear a card balance with fixed payments.',
    ['credit card payoff calculator', 'card debt calculator'],
    [f('balance', 'Card balance', 150000), f('apr', 'APR %', 36), f('payment', 'Monthly payment', 10000)],
    ({ balance, apr, payment }) => {
      let bal = num(balance, 'Balance', 1); const r = num(apr, 'APR', 0, 200) / 1200;
      const pay = num(payment, 'Monthly payment', 1);
      if (pay <= bal * r) throw new Error('Payment does not cover monthly interest — balance would never clear.');
      let months = 0; let interest = 0;
      while (bal > 0 && months < 1200) {
        const i = bal * r; interest += i; bal = bal + i - Math.min(pay, bal + i); months += 1;
      }
      return {
        formattedResult: `Debt-free in ${months} months\nTotal interest: ${money(interest)}\nTotal paid: ${money(num(balance, 'Balance', 1) + interest)}`,
        detailText: 'Fixed payment, no new spending assumed',
      };
    },
    'Month-by-month amortisation at APR/12'),

  mk('debt-payoff-calculator', 'Debt Payoff Calculator', 'قرض ختم کرنے کا کیلکولیٹر (Debt Payoff)',
    'Time and interest to pay off a debt with extra payments.',
    ['debt payoff calculator', 'debt free calculator'],
    [f('debt', 'Total debt', 800000), f('rate', 'Yearly rate %', 14),
     f('payment', 'Monthly payment', 25000), f('extra', 'Extra monthly payment', 5000)],
    ({ debt, rate, payment, extra }) => {
      let bal = num(debt, 'Debt', 1); const r = num(rate, 'Rate', 0, 200) / 1200;
      const pay = num(payment, 'Monthly payment', 1) + num(extra, 'Extra', 0);
      if (pay <= bal * r) throw new Error('Payment does not cover monthly interest.');
      let months = 0; let interest = 0;
      while (bal > 0 && months < 1200) {
        const i = bal * r; interest += i; bal = bal + i - Math.min(pay, bal + i); months += 1;
      }
      return {
        formattedResult: `Debt-free in ${months} months (${(months / 12).toFixed(1)} years)\nTotal interest: ${money(interest)}`,
        detailText: 'Payment plus extra applied every month',
      };
    },
    'Month-by-month amortisation'),

  mk('loan-comparison-calculator', 'Loan Comparison Calculator', 'قرض موازنہ کیلکولیٹر (Loan Comparison)',
    'Compare two loan offers by monthly payment and total cost.',
    ['compare loans calculator', 'loan comparison'],
    [f('amount', 'Loan amount', 1000000),
     f('rateA', 'Offer A rate %', 12), f('yearsA', 'Offer A years', 5),
     f('rateB', 'Offer B rate %', 10), f('yearsB', 'Offer B years', 7)],
    ({ amount, rateA, yearsA, rateB, yearsB }) => {
      const p = num(amount, 'Loan amount', 1);
      const aM = emi(p, num(rateA, 'Rate A', 0, 100), Math.round(num(yearsA, 'Years A', 0.1, 50) * 12));
      const bM = emi(p, num(rateB, 'Rate B', 0, 100), Math.round(num(yearsB, 'Years B', 0.1, 50) * 12));
      const aT = aM * Math.round(num(yearsA, 'Years A', 0.1, 50) * 12);
      const bT = bM * Math.round(num(yearsB, 'Years B', 0.1, 50) * 12);
      return {
        formattedResult: `Offer A: ${money(aM)}/month · total ${money(aT)}\nOffer B: ${money(bM)}/month · total ${money(bT)}\nCheaper overall: Offer ${aT <= bT ? 'A' : 'B'} (saves ${money(Math.abs(aT - bT))})`,
        detailText: 'Lower monthly payment can still cost more overall — compare totals',
      };
    },
    'EMI formula applied to both offers'),

  mk('refinance-calculator', 'Refinance Calculator', 'ریفنانس کیلکولیٹر (Refinance Calculator)',
    'See if refinancing a loan saves money after fees.',
    ['refinance calculator', 'loan refinance savings'],
    [f('balance', 'Remaining balance', 2000000), f('oldRate', 'Current rate %', 14),
     f('newRate', 'New rate %', 10), f('years', 'Remaining years', 10), f('fees', 'Refinance fees', 30000)],
    ({ balance, oldRate, newRate, years, fees }) => {
      const p = num(balance, 'Balance', 1); const months = Math.round(num(years, 'Years', 0.1, 50) * 12);
      const oldM = emi(p, num(oldRate, 'Current rate', 0, 100), months);
      const newM = emi(p, num(newRate, 'New rate', 0, 100), months);
      const saving = (oldM - newM) * months - num(fees, 'Fees', 0);
      const breakEven = oldM > newM ? Math.ceil(num(fees, 'Fees', 0) / (oldM - newM)) : Infinity;
      return {
        formattedResult: `Current: ${money(oldM)}/month\nNew: ${money(newM)}/month\nMonthly saving: ${money(oldM - newM)}\nNet saving after fees: ${money(saving)}${Number.isFinite(breakEven) ? `\nFees recovered in ${breakEven} months` : ''}`,
        detailText: 'Same remaining term assumed for both loans',
      };
    },
    'EMI difference × months − fees'),

  mk('down-payment-calculator', 'Down Payment Calculator', 'ڈاؤن پیمنٹ کیلکولیٹر (Down Payment)',
    'Deposit needed and monthly saving to reach it.',
    ['down payment calculator', 'deposit calculator'],
    [f('price', 'Home / item price', 8000000), f('percent', 'Down payment %', 20), f('months', 'Months to save', 24)],
    ({ price, percent, months }) => {
      const p = num(price, 'Price', 1); const pct = num(percent, 'Percent', 0, 100);
      const down = p * pct / 100; const n = Math.round(num(months, 'Months', 1, 600));
      return {
        formattedResult: `Down payment: ${money(down)}\nLoan needed: ${money(p - down)}\nSave ${money(down / n)} per month for ${n} months`,
        detailText: 'Saving figure ignores interest earned while saving',
      };
    },
    'Down payment = price × percent'),

  mk('salary-calculator', 'Salary Calculator', 'تنخواہ کیلکولیٹر (Salary Calculator)',
    'Convert salary between monthly, yearly, weekly and hourly.',
    ['salary calculator', 'monthly to yearly salary', 'tankhwah calculator'],
    [f('monthly', 'Monthly salary', 150000), f('hours', 'Hours per week', 40)],
    ({ monthly, hours }) => {
      const m = num(monthly, 'Monthly salary', 0); const h = num(hours, 'Hours per week', 1, 100);
      const yearly = m * 12;
      return {
        formattedResult: `Monthly: ${money(m)}\nYearly: ${money(yearly)}\nWeekly: ${money(yearly / 52)}\nDaily (5-day week): ${money(yearly / 260)}\nHourly: ${money(yearly / (52 * h))}`,
        detailText: '52 weeks a year; daily uses 260 working days',
      };
    },
    'Yearly = monthly × 12; hourly = yearly / (52 × weekly hours)'),

  mk('take-home-pay-calculator', 'Take-Home Pay Calculator', 'اصل تنخواہ کیلکولیٹر (Take-Home Pay)',
    'Net pay after tax and deductions you enter.',
    ['take home pay calculator', 'net salary calculator'],
    [f('gross', 'Gross monthly salary', 200000), f('tax', 'Income tax %', 10), f('other', 'Other deductions', 5000)],
    ({ gross, tax, other }) => {
      const g = num(gross, 'Gross salary', 0); const t = g * num(tax, 'Tax %', 0, 100) / 100;
      const o = num(other, 'Other deductions', 0);
      return {
        formattedResult: `Gross: ${money(g)}\nTax: −${money(t)}\nOther deductions: −${money(o)}\nTake-home: ${money(g - t - o)}`,
        detailText: 'Enter your actual tax % — slabs differ by country and year',
      };
    },
    'Take-home = gross − tax − deductions'),

  mk('overtime-pay-calculator', 'Overtime Pay Calculator', 'اوور ٹائم کیلکولیٹر (Overtime Pay)',
    'Overtime earnings at 1.5× or your multiplier.',
    ['overtime calculator', 'overtime pay calculator'],
    [f('hourly', 'Hourly rate', 800), f('hours', 'Overtime hours', 10), f('multiplier', 'Multiplier (1.5 = time-and-a-half)', 1.5)],
    ({ hourly, hours, multiplier }) => {
      const rate = num(hourly, 'Hourly rate', 0); const h = num(hours, 'Hours', 0, 200);
      const mult = num(multiplier, 'Multiplier', 1, 5);
      return {
        formattedResult: `Overtime rate: ${money(rate * mult)} per hour\nOvertime pay: ${money(rate * mult * h)}`,
        detailText: `${h} hours at ${mult}× your hourly rate`,
      };
    },
    'Pay = hourly × multiplier × hours'),

  mk('freelance-rate-calculator', 'Freelance Rate Calculator', 'فری لانس ریٹ کیلکولیٹر (Freelance Rate)',
    'Hourly rate needed to hit a monthly income goal.',
    ['freelance hourly rate calculator', 'freelancer rate'],
    [f('goal', 'Monthly income goal', 200000), f('billable', 'Billable hours per month', 80),
     f('expenses', 'Monthly expenses', 20000), f('tax', 'Tax set-aside %', 10)],
    ({ goal, billable, expenses, tax }) => {
      const g = num(goal, 'Goal', 0) + num(expenses, 'Expenses', 0);
      const grossNeeded = g / (1 - num(tax, 'Tax %', 0, 90) / 100);
      const hours = num(billable, 'Billable hours', 1, 400);
      return {
        formattedResult: `Charge at least ${money(grossNeeded / hours)} per hour\nDay rate (8h): ${money(grossNeeded / hours * 8)}\nGross needed monthly: ${money(grossNeeded)}`,
        detailText: 'Covers goal + expenses + tax set-aside at your billable hours',
      };
    },
    'Rate = (goal + expenses) / (1 − tax%) / billable hours'),

  mk('break-even-calculator', 'Break-Even Calculator', 'بریك ایون کیلکولیٹر (Break-Even)',
    'Units you must sell to cover fixed costs.',
    ['break even calculator', 'break even point business'],
    [f('fixed', 'Fixed costs', 300000), f('price', 'Price per unit', 2000), f('variable', 'Cost per unit', 1200)],
    ({ fixed, price, variable }) => {
      const margin = num(price, 'Price', 0) - num(variable, 'Cost per unit', 0);
      if (margin <= 0) throw new Error('Price must be higher than cost per unit.');
      const units = num(fixed, 'Fixed costs', 0) / margin;
      return {
        formattedResult: `Break-even: ${Math.ceil(units)} units\nRevenue at break-even: ${money(Math.ceil(units) * num(price, 'Price', 0))}\nMargin per unit: ${money(margin)}`,
        detailText: 'Rounded up — selling one less still loses money',
      };
    },
    'Units = fixed costs / (price − variable cost)'),

  mk('roi-calculator', 'ROI Calculator', 'آر او آئی کیلکولیٹر (ROI Calculator)',
    'Return on investment percentage and profit.',
    ['roi calculator', 'return on investment'],
    [f('invested', 'Amount invested', 500000), f('returned', 'Amount returned', 650000)],
    ({ invested, returned }) => {
      const i = num(invested, 'Invested', 1); const r = num(returned, 'Returned', 0);
      return {
        formattedResult: `Profit: ${money(r - i)}\nROI: ${((r - i) / i * 100).toFixed(2)}%`,
        detailText: 'Simple ROI — use CAGR for yearly growth over time',
      };
    },
    'ROI = (returned − invested) / invested × 100'),

  mk('cagr-calculator', 'CAGR Calculator', 'سی اے جی آر کیلکولیٹر (CAGR Calculator)',
    'Compound annual growth rate between two values.',
    ['cagr calculator', 'annual growth rate'],
    [f('start', 'Starting value', 100000), f('end', 'Ending value', 250000), f('years', 'Years', 5)],
    ({ start, end, years }) => {
      const s = num(start, 'Starting value', 1); const e = num(end, 'Ending value', 0);
      const y = num(years, 'Years', 0.1, 100);
      const cagr = ((e / s) ** (1 / y) - 1) * 100;
      return {
        formattedResult: `CAGR: ${cagr.toFixed(2)}% per year\nTotal growth: ${((e / s - 1) * 100).toFixed(2)}%`,
        detailText: 'Smoothed yearly rate — real growth may vary year to year',
      };
    },
    'CAGR = (end/start)^(1/years) − 1'),

  mk('npv-calculator', 'NPV Calculator', 'این پی وی کیلکولیٹر (NPV Calculator)',
    'Net present value of yearly cash flows.',
    ['npv calculator', 'net present value'],
    [f('initial', 'Initial investment', 1000000), f('yearly', 'Cash flow per year', 300000),
     f('years', 'Years', 5), f('discount', 'Discount rate %', 10)],
    ({ initial, yearly, years, discount }) => {
      const init = num(initial, 'Initial investment', 0); const cf = num(yearly, 'Cash flow', -1e12);
      const n = Math.round(num(years, 'Years', 1, 50)); const r = num(discount, 'Discount rate', 0, 100) / 100;
      let pv = 0;
      for (let t = 1; t <= n; t += 1) pv += cf / (1 + r) ** t;
      return {
        formattedResult: `NPV: ${money(pv - init)}\nPresent value of cash flows: ${money(pv)}\n${pv - init > 0 ? 'Positive NPV — project beats the discount rate' : 'Negative NPV — project underperforms the discount rate'}`,
        detailText: 'Equal yearly cash flows at year end assumed',
      };
    },
    'NPV = Σ CF/(1+r)^t − initial investment'),

  mk('irr-calculator', 'IRR Calculator', 'آئی آر آر کیلکولیٹر (IRR Calculator)',
    'Internal rate of return for equal yearly cash flows.',
    ['irr calculator', 'internal rate of return'],
    [f('initial', 'Initial investment', 1000000), f('yearly', 'Cash flow per year', 300000), f('years', 'Years', 5)],
    ({ initial, yearly, years }) => {
      const init = num(initial, 'Initial investment', 1); const cf = num(yearly, 'Cash flow', 1);
      const n = Math.round(num(years, 'Years', 1, 50));
      const npvAt = (r: number) => {
        let pv = 0;
        for (let t = 1; t <= n; t += 1) pv += cf / (1 + r) ** t;
        return pv - init;
      };
      if (npvAt(0) < 0) throw new Error('Cash flows never repay the investment — IRR is negative.');
      let lo = 0; let hi = 10;
      for (let i = 0; i < 100; i += 1) {
        const mid = (lo + hi) / 2;
        if (npvAt(mid) > 0) lo = mid; else hi = mid;
      }
      return {
        formattedResult: `IRR: ${(((lo + hi) / 2) * 100).toFixed(2)}% per year`,
        detailText: 'Equal yearly cash flows; solved by bisection',
      };
    },
    'Rate where NPV = 0, found by bisection'),

  mk('inflation-calculator', 'Inflation Calculator', 'مہنگائی کیلکولیٹر (Inflation Calculator)',
    'What money will be worth after inflation.',
    ['inflation calculator', 'money value future', 'mehngai calculator'],
    [f('amount', 'Amount today', 100000), f('rate', 'Yearly inflation %', 8), f('years', 'Years', 10)],
    ({ amount, rate, years }) => {
      const a = num(amount, 'Amount', 0); const r = num(rate, 'Inflation', 0, 100) / 100;
      const y = num(years, 'Years', 0, 60);
      return {
        formattedResult: `You will need ${money(a * (1 + r) ** y)} in ${y} years to buy the same things\nToday's ${money(a)} will feel like ${money(a / (1 + r) ** y)}`,
        detailText: 'Constant inflation rate assumed',
      };
    },
    'Future cost = amount × (1 + inflation)^years'),

  mk('gratuity-calculator', 'Gratuity Calculator', 'گریچوئٹی کیلکولیٹر (Gratuity Calculator)',
    'End-of-service gratuity estimate from salary and years.',
    ['gratuity calculator', 'end of service gratuity'],
    [f('salary', 'Last monthly salary', 120000), f('years', 'Years of service', 8),
     f('days', 'Gratuity days per year', 30)],
    ({ salary, years, days }) => {
      const s = num(salary, 'Salary', 0); const y = num(years, 'Years', 0, 50);
      const d = num(days, 'Days per year', 1, 90);
      const amount = (s / 30) * d * y;
      return {
        formattedResult: `Estimated gratuity: ${money(amount)}`,
        detailText: `Based on ${d} days per year of service — actual rules differ by employer and country, confirm with HR`,
      };
    },
    'Gratuity = (monthly salary / 30) × days per year × years'),
];

export const tools = [...specs, ...financeDepth, ...specialisedDepth, ...financeDepth3, ...financeResearch, ...financeTraffic, ...financeDepth4, ...financeDepth5, ...financeDepth6, ...financeDepth7, ...financeDepth8].map((spec) => createTextTool(spec, {
  slug: 'finance-calculators',
  categoryId: 'cat-finance-calculators',
  filterGroup: 'finance-calculators',
  categoryName: FINANCE_CALCULATORS_CATEGORY,
}));
export default tools;
