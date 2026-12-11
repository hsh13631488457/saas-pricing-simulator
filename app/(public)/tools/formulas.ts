export function paymentFees(price: number, count: number, rate: number, fixed: number, monthly: number) {
  const gross = price * count;
  const variableFees = gross * rate / 100 + fixed * count;
  const fees = variableFees + monthly;
  return { gross, fees, proceeds: gross - fees, effectiveRate: gross > 0 ? fees / gross * 100 : null };
}

export function adRevenue(dau: number, requestsPerUser: number, fill: number, ecpm: number, days: number) {
  const requests = dau * requestsPerUser * days;
  const impressions = requests * fill / 100;
  const revenue = impressions / 1000 * ecpm;
  return { requests, impressions, revenue, dailyRevenue: days > 0 ? revenue / days : 0 };
}
