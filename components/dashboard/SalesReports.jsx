import React from 'react';
import { MetricCard } from '../ui/MetricCard';
import { ChartContainer, CustomTooltip, COLORS } from '../ui/Charts';
import { BarChart3, Users, ArrowRightLeft, Users2 } from 'lucide-react';
import { useSalesData } from '../../hooks/useSalesData';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
  LineChart,
  Line,
  ComposedChart
} from 'recharts';
import { ResponsiveTreeMap } from '@nivo/treemap';

const TREND_BAR_COLORS = ['#2563EB','#1D4ED8','#0EA5E9','#22C55E','#F97316','#A855F7','#F59E0B','#EF4444'];
const REGION_BAR_COLORS = ['#0EA5E9','#2563EB','#7C3AED','#EC4899','#F97316','#10B981','#F59E0B','#38BDF8','#A855F7','#F43F5E'];
const TREEMAP_COLORS = COLORS.mixed;
const COUNTRY_NAME_ALIASES = {
  unitedstatesofamerica: 'unitedstates',
  usa: 'unitedstates',
  uae: 'unitedarabemirates',
  uk: 'unitedkingdom',
  britain: 'unitedkingdom',
  unitedrepublicoftanzania: 'tanzania',
  tanzaniaunitedrepublic: 'tanzania',
  korearepublicof: 'southkorea',
  southkorea: 'southkorea',
  koreapeoplesdemocraticrepublic: 'northkorea',
  northkorea: 'northkorea',
  ivorycoast: 'cotedivoire',
  boliviaplurinationalstateof: 'bolivia',
  moldovarepublicof: 'moldova',
  russianfederation: 'russia',
  syrianarabrepublic: 'syria',
  iranislamicrepublicof: 'iran',
  vietnamsocialistrepublic: 'vietnam',
  laopeoplesdemocraticrepublic: 'laos',
  venezuelabolivarianrepublicof: 'venezuela',
  congodemocraticrepublic: 'congokinshasa',
  democraticrepublicofthecongo: 'congokinshasa',
  congo: 'congobrazzaville',
  republicofthecongo: 'congobrazzaville',
  stateofpalestine: 'palestine',
  bruneidarussalam: 'brunei',
  macedonia: 'northmacedonia',
  slovakrepublic: 'slovakia',
  czechrepublic: 'czechia',
  burma: 'myanmar',
  swaziland: 'eswatini',
  burkinafaso: 'burkinafaso'
};

const ISO_REGION_CODES = [
  'AD','AE','AF','AG','AI','AL','AM','AO','AQ','AR','AS','AT','AU','AW','AX','AZ',
  'BA','BB','BD','BE','BF','BG','BH','BI','BJ','BL','BM','BN','BO','BQ','BR','BS',
  'BT','BV','BW','BY','BZ','CA','CC','CD','CF','CG','CH','CI','CK','CL','CM','CN',
  'CO','CR','CU','CV','CW','CX','CY','CZ','DE','DJ','DK','DM','DO','DZ','EC','EE',
  'EG','EH','ER','ES','ET','FI','FJ','FK','FM','FO','FR','GA','GB','GD','GE','GF',
  'GG','GH','GI','GL','GM','GN','GP','GQ','GR','GS','GT','GU','GW','GY','HK','HM',
  'HN','HR','HT','HU','ID','IE','IL','IM','IN','IO','IQ','IR','IS','IT','JE','JM',
  'JO','JP','KE','KG','KH','KI','KM','KN','KP','KR','KW','KY','KZ','LA','LB','LC',
  'LI','LK','LR','LS','LT','LU','LV','LY','MA','MC','MD','ME','MF','MG','MH','MK',
  'ML','MM','MN','MO','MP','MQ','MR','MS','MT','MU','MV','MW','MX','MY','MZ','NA',
  'NC','NE','NF','NG','NI','NL','NO','NP','NR','NU','NZ','OM','PA','PE','PF','PG',
  'PH','PK','PL','PM','PN','PR','PS','PT','PW','PY','QA','RE','RO','RS','RU','RW',
  'SA','SB','SC','SD','SE','SG','SH','SI','SJ','SK','SL','SM','SN','SO','SR','SS',
  'ST','SV','SX','SY','SZ','TC','TD','TF','TG','TH','TJ','TK','TL','TM','TN','TO',
  'TR','TT','TV','TW','TZ','UA','UG','UM','US','UY','UZ','VA','VC','VE','VG','VI',
  'VN','VU','WF','WS','YE','YT','ZA','ZM','ZW'
];

const DEFAULT_FLAG = String.fromCodePoint(0x1F310);

const normalizeCountryName = (name = '') =>
  name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '');

const resolveCountryKey = (name = '') => {
  const normalized = normalizeCountryName(name);
  return COUNTRY_NAME_ALIASES[normalized] ?? normalized;
};

const buildCountryCodeMap = () => {
  if (typeof Intl === 'undefined' || typeof Intl.DisplayNames === 'undefined') {
    return {};
  }

  const displayNames = new Intl.DisplayNames(['en'], { type: 'region' });
  const entries = ISO_REGION_CODES.map((code) => {
    const label = displayNames.of(code);
    if (!label) {
      return null;
    }
    return [normalizeCountryName(label), code];
  }).filter(Boolean);

  const map = Object.fromEntries(entries);
  Object.entries(COUNTRY_NAME_ALIASES).forEach(([alias, canonical]) => {
    const canonicalCode = map[canonical];
    const aliasCode = map[alias];
    const resolvedCode = canonicalCode ?? aliasCode;

    if (resolvedCode) {
      map[alias] = resolvedCode;
      map[canonical] = resolvedCode;
    }
  });

  return map;
};

const toFlagEmoji = (countryCode) => {
  if (!countryCode || countryCode.length !== 2) {
    return DEFAULT_FLAG;
  }

  return countryCode
    .toUpperCase()
    .split('')
    .map((char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
    .join('');
};

const formatAxisValue = (value) => {
  if (value === null || value === undefined) return '';
  const absValue = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  const crore = 1e7;
  const lakh = 1e5;
  const thousand = 1e3;

  if (absValue >= crore) {
    const formatted = Number((absValue / crore).toFixed(2));
    return `${sign}${formatted} Cr`;
  }

  if (absValue >= lakh) {
    const formatted = Number((absValue / lakh).toFixed(2));
    return `${sign}${formatted} Lakh`;
  }

  if (absValue >= thousand) {
    const formatted = Number((absValue / thousand).toFixed(1));
    return `${sign}${formatted} K`;
  }

  return value.toLocaleString('en-IN');
};

const formatTrendBarLabel = (value) => {
  if (!Number.isFinite(value)) {
    return '';
  }

  const crore = 1e7;
  const lakh = 1e5;
  const absValue = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (absValue >= crore) {
    return `${sign}${(absValue / crore).toFixed(2)} Cr`;
  }

  if (absValue >= lakh) {
    return `${sign}${(absValue / lakh).toFixed(2)}Lakh`;
  }

  return `${sign}${absValue.toLocaleString('en-IN')}`;
};

const formatMetricCurrency = (value) => {
  if (!Number.isFinite(value)) {
    return '\u20B9 0';
  }
  const formatted = formatAxisValue(value);
  return formatted ? `\u20B9 ${formatted}` : `\u20B9 ${value.toLocaleString('en-IN')}`;
};

const formatCustomerLabel = (name = '') => {
  const words = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length <= 2) {
    return words.join(' ');
  }

  return `${words.slice(0, 2).join(' ')}...`;
};
 
export const SalesReports = ({
  rptData,
  isRefreshing = false
}) => {
  const { filteredData, interUnitSummary, directSalesSummary, totalSalesAmount } = useSalesData(rptData);

  const billingCount = filteredData.length;

  const plantSeries = React.useMemo(() => {
    if (!filteredData.length) {
      return [];
    }

    const totals = new Map();
    filteredData.forEach((entry) => {
      const bucket =
        entry?.PlantDescription ||
        entry?.YY1_Plant_BDH ||
        'Unknown Plant';
      const amount = Number(entry?.TotalINRSaleValue);
      if (!Number.isFinite(amount)) {
        return;
      }
      totals.set(bucket, (totals.get(bucket) ?? 0) + amount);
    });

    const series = Array.from(totals.entries()).map(([bucket, amount]) => ({
      bucket,
      amount: Math.round(amount)
    }));

    series.sort((a, b) => b.amount - a.amount);

    const total = series.reduce((sum, item) => sum + item.amount, 0);
    let cumulative = 0;

    return series.map((item) => {
      cumulative += item.amount;
      const percentage = total ? (cumulative / total) * 100 : 0;
      return {
        ...item,
        percentage: Number.isFinite(percentage) ? Number(percentage.toFixed(2)) : 0
      };
    });
  }, [filteredData]);

  const uniqueCustomersServed = React.useMemo(() => {
    if (!filteredData.length) {
      return 0;
    }

    const customers = new Set();

    filteredData.forEach((entry) => {
      const soldTo =
        (typeof entry?.SoldToParty === 'string' && entry.SoldToParty.trim()) ||
        (typeof entry?.Customer === 'string' && entry.Customer.trim()) ||
        null;
      if (soldTo) {
        customers.add(soldTo);
      }
    });

    return customers.size;
  }, [filteredData]);

  const trendChartData = React.useMemo(
    () =>
      plantSeries.map((item) => ({
        ...item,
        amountLabel: formatTrendBarLabel(item.amount)
      })),
    [plantSeries]
  );

  const regionSeries = React.useMemo(() => {
    if (!filteredData.length) {
      return [];
    }

    const totals = new Map();
    filteredData.forEach((entry) => {
      const name =
        entry?.CountryName ||
        entry?.Country ||
        'Unknown Country';
      const sales = Number(entry?.TotalINRSaleValue);
      if (!Number.isFinite(sales)) {
        return;
      }
      totals.set(name, (totals.get(name) ?? 0) + sales);
    });

    const series = Array.from(totals.entries()).map(([name, sales]) => ({
      name,
      sales: Math.round(sales)
    }));

    const total = series.reduce((sum, item) => sum + item.sales, 0);

    return series
      .map((item) => {
        const key = resolveCountryKey(item.name);
        const share = total ? (item.sales / total) * 100 : 0;
        return {
          ...item,
          value: Number.isFinite(share) ? Number(share.toFixed(2)) : 0,
          key
        };
      })
      .filter((item) => item.key);
  }, [filteredData]);

  const countryCodeMap = React.useMemo(() => buildCountryCodeMap(), []);
  const sortedRegions = React.useMemo(() => {
    if (!regionSeries.length) {
      return [];
    }
    return [...regionSeries].sort((a, b) => b.sales - a.sales);
  }, [regionSeries]);

  const totalCountriesServed = React.useMemo(() => {
    if (!sortedRegions.length) {
      return 0;
    }
    const uniqueKeys = new Set(sortedRegions.map((region) => region.key || region.name));
    return uniqueKeys.size;
  }, [sortedRegions]);

  const customersServedLabel = React.useMemo(() => {
    const count = Number.isFinite(uniqueCustomersServed) ? uniqueCustomersServed : 0;
    const suffix = count === 1 ? 'Customer' : 'Customers';
    return `${count.toLocaleString()} ${suffix}`;
  }, [uniqueCustomersServed]);

  const salesMetrics = [
    {
      title: 'Total Sales',
      value: formatMetricCurrency(totalSalesAmount),
      subtitle: `Billing Count: ${Number.isFinite(billingCount) ? billingCount.toLocaleString() : '0'}`,
      change: null,
      color: 'emerald',
      highlight: true,
      icon: <BarChart3 className="w-5 h-5" />
    },
    {
      title: 'Direct Sales',
      value: formatMetricCurrency(directSalesSummary.totalValue),
      subtitle: `Billing Count: ${Number.isFinite(directSalesSummary.count) ? directSalesSummary.count.toLocaleString() : '0'}`,
      change: null,
      color: 'purple',
      highlight: true,
      icon: <Users2 className="w-5 h-5" />
    },
    {
      title: 'Inter-Unit Sales',
      value: formatMetricCurrency(interUnitSummary.totalValue),
      subtitle: `Billing Count: ${Number.isFinite(interUnitSummary.count) ? interUnitSummary.count.toLocaleString() : '0'}`,
      change: null,
      color: 'blue',
      highlight: true,
      icon: <ArrowRightLeft className="w-5 h-5" />
    },
    {
      title: 'Customers Served',
      value: customersServedLabel,
      subtitle: `Total Countries: ${totalCountriesServed.toLocaleString()}`,
      change: null,
      color: 'orange',
      highlight: true,
      icon: <Users className="w-5 h-5" />
    }
  ];

  const regionCount = sortedRegions.length;
  const totalRegionalSales = React.useMemo(
    () =>
      sortedRegions.reduce(
        (sum, region) => sum + (Number.isFinite(region.sales) ? region.sales : 0),
        0
      ),
    [sortedRegions]
  );

  const getRegionShare = React.useCallback(
    (region) => {
      if (Number.isFinite(region?.value)) {
        return region.value;
      }
      if (!totalRegionalSales || !Number.isFinite(region?.sales) || region.sales <= 0) {
        return 0;
      }
      return (region.sales / totalRegionalSales) * 100;
    },
    [totalRegionalSales]
  );

  const regionChartData = React.useMemo(() => {
    return sortedRegions.slice(0, 10).map((region, index) => {
      const share = getRegionShare(region);
      const countryCode = countryCodeMap[region.key] ?? null;
      const lowerCode = countryCode ? countryCode.toLowerCase() : null;
      const salesLabel = formatMetricCurrency(region.sales).replace('\u20B9 ', '');
      return {
        ...region,
        share,
        shareLabel: `${share.toFixed(1)}%`,
        color: REGION_BAR_COLORS[index % REGION_BAR_COLORS.length],
        flagEmoji: toFlagEmoji(countryCode),
        flagUrl: lowerCode ? `https://flagcdn.com/24x18/${lowerCode}.png` : null,
        salesLabel
      };
    });
  }, [sortedRegions, getRegionShare, countryCodeMap]);

  const regionBarSize = React.useMemo(() => {
    const itemCount = regionChartData.length;
    if (!itemCount) {
      return 20;
    }

    const availableHeight = 280; // approximate drawable height inside the chart
    const idealSize = availableHeight / itemCount;
    return Math.max(18, Math.min(42, Math.round(idealSize * 0.8)));
  }, [regionChartData.length]);

  const regionAxisConfig = React.useMemo(() => {
    const positiveSales = regionChartData
      .map((entry) => (Number.isFinite(entry.sales) ? entry.sales : null))
      .filter((value) => value !== null && value > 0);

    if (!positiveSales.length) {
      return {
        scale: 'linear',
        domain: ['auto', 'auto'],
        allowDataOverflow: false
      };
    }

    const minPositive = Math.min(...positiveSales);
    const domainMin = Math.max(
      Number.EPSILON,
      Math.pow(10, Math.floor(Math.log10(minPositive)))
    );

    return {
      scale: 'log',
      domain: [domainMin, 'auto'],
      allowDataOverflow: true
    };
  }, [regionChartData]);

  const documentTypeSeries = React.useMemo(() => {
    if (!filteredData.length) {
      return [];
    }

    const totals = new Map();

    filteredData.forEach((entry) => {
      const rawCode = (
        typeof entry?.BillingDocumentType === 'string' && entry.BillingDocumentType.trim()
      ) || '';
      const rawDescription = (
        typeof entry?.BillDocType === 'string' && entry.BillDocType.trim()
      ) || '';

      const code = rawCode || (rawDescription ? rawDescription : 'Unknown');
      const description =
        rawDescription && rawDescription.toLowerCase() !== code.toLowerCase()
          ? rawDescription
          : '';

      const label = description
        ? `${description} (${code})`
        : code || 'Unknown Type';
      const key = `${code}|${description}`;

      const amount = Number(entry?.TotalINRSaleValue);
      if (!Number.isFinite(amount)) {
        return;
      }

      if (!totals.has(key)) {
        totals.set(key, {
          amount: 0,
          code: code || 'N/A',
          description: description || code || 'Unknown Type',
          label
        });
      }

      totals.get(key).amount += amount;
    });

    const sortedTotals = Array.from(totals.values())
      .filter((item) => Number.isFinite(item.amount) && Math.abs(item.amount) > 0)
      .sort((a, b) => b.amount - a.amount);

    const grandTotal = sortedTotals.reduce(
      (sum, item) => sum + (Number.isFinite(item.amount) ? item.amount : 0),
      0
    );

    return sortedTotals.map((item, index) => {
      const share = grandTotal ? (item.amount / grandTotal) * 100 : 0;
      return {
        ...item,
        share,
        shareLabel: `${share.toFixed(2)}%`,
        amountLabel: formatMetricCurrency(item.amount).replace('\u20B9 ', ''),
        color: COLORS.mixed[index % COLORS.mixed.length]
      };
    });
  }, [filteredData]);
  const customerSeries = React.useMemo(() => {
    if (!filteredData.length) {
      return [];
    }

    const totals = new Map();
    filteredData.forEach((entry) => {
      const customerName =
        (typeof entry?.CustomerName === 'string' && entry.CustomerName.trim()) ||
        (typeof entry?.SoldToParty === 'string' && entry.SoldToParty.trim()) ||
        'Unknown Customer';
      const sales = Number(entry?.TotalINRSaleValue);
      if (!Number.isFinite(sales)) {
        return;
      }
      totals.set(customerName, (totals.get(customerName) ?? 0) + sales);
    });

    const aggregated = Array.from(totals.entries()).map(([customer, sales]) => ({
      customer,
      preciseSales: sales,
      sales: Math.round(sales)
    }));

    const totalSales = aggregated.reduce((sum, item) => {
      const value = Number(item.preciseSales);
      return sum + (Number.isFinite(value) ? value : 0);
    }, 0);

    const ordered = aggregated
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 12);

    return ordered.map((item, index) => {
      const shareValue = totalSales ? (item.preciseSales / totalSales) * 100 : 0;
      return {
        customer: item.customer,
        sales: item.sales,
        share: shareValue,
        shareLabel: `${shareValue.toFixed(2)}%`,
        customerLabel: formatCustomerLabel(item.customer),
        salesLabel: formatMetricCurrency(item.sales).replace('\u20B9 ', ''),
        color: TREEMAP_COLORS[index % TREEMAP_COLORS.length],
        preciseSales: item.preciseSales
      };
    });
  }, [filteredData]);

  const topCustomerSeries = React.useMemo(() => {
    if (!filteredData.length) {
      return [];
    }

    const summaries = new Map();

    filteredData.forEach((entry) => {
      const billingType = (entry?.BillingDocumentType || '').toString().trim().toUpperCase();
      if (billingType === 'JSTO') {
        return;
      }

      const customerName =
        (typeof entry?.CustomerName === 'string' && entry.CustomerName.trim()) ||
        (typeof entry?.SoldToParty === 'string' && entry.SoldToParty.trim()) ||
        'Unknown Customer';
      const amount = Number(entry?.TotalINRSaleValue);
      if (!Number.isFinite(amount)) {
        return;
      }

      const countryCode = (entry?.Country || '').toString().trim().toUpperCase().slice(0, 2);
      const normalizedCode = countryCode && countryCode.length === 2 ? countryCode : '';
      const flagUrl = normalizedCode
        ? `https://flagcdn.com/24x18/${normalizedCode.toLowerCase()}.png`
        : null;
      const flagEmoji = normalizedCode ? toFlagEmoji(normalizedCode) : DEFAULT_FLAG;

      const key = customerName;
      if (!summaries.has(key)) {
        summaries.set(key, {
          name: customerName,
          totalValue: 0,
          invoiceCount: 0,
          countryCode: normalizedCode,
          flagEmoji,
          flagUrl
        });
      }

      const current = summaries.get(key);
      current.totalValue += amount;
      current.invoiceCount += 1;
      if (!current.countryCode && normalizedCode) {
        current.countryCode = normalizedCode;
        current.flagEmoji = flagEmoji;
        current.flagUrl = flagUrl;
      }
    });

    const ordered = Array.from(summaries.values())
      .filter((item) => item.invoiceCount > 0 && Math.abs(item.totalValue) > 0)
      .sort((a, b) => b.totalValue - a.totalValue)
      .slice(0, 5);

    return ordered.map((item, index) => {
      const avgValue = item.totalValue / item.invoiceCount;
      return {
        key: `${item.name}-${index}`,
        name: item.name,
        totalValue: item.totalValue,
        invoiceCount: item.invoiceCount,
        averageValue: avgValue,
        countryCode: item.countryCode,
        flagEmoji: item.flagEmoji || DEFAULT_FLAG,
        flagUrl: item.flagUrl || null,
        totalValueLabel: formatMetricCurrency(item.totalValue),
        averageValueLabel: formatMetricCurrency(avgValue),
        invoiceCountLabel: item.invoiceCount.toLocaleString(),
        color: COLORS.mixed[index % COLORS.mixed.length]
      };
    });
  }, [filteredData]);

  const customerTreemapData = React.useMemo(() => {
    if (!customerSeries.length) {
      return null;
    }

    return {
      name: 'Customers',
      children: customerSeries.map((item) => ({
        id: item.customer,
        name: item.customerLabel,
        value: Number.isFinite(item.preciseSales) ? item.preciseSales : item.sales,
        displayName: item.customer,
        salesLabel: item.salesLabel,
        share: item.share,
        shareLabel: item.shareLabel,
        color: item.color
      }))
    };
  }, [customerSeries]);

  const renderCustomerTreemapTooltip = React.useCallback(
    ({ node }) => {
      const data = node?.data;
      if (!data) {
        return null;
      }

      const shareLabel =
        typeof data.share === 'number' && Number.isFinite(data.share)
          ? `${data.share.toFixed(2)}%`
          : '0.00%';

      const color = node?.color ?? data.color ?? '#3B82F6';

      return (
        <div className="bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg dark:shadow-xl/20 text-sm min-w-[180px] transition-colors duration-200">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: color }}
            />
            <p className="text-sm font-semibold text-slate-800">{data.displayName}</p>
          </div>
          <div className="mt-3 space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Sales</span>
              <span className="font-semibold text-blue-600">{data.salesLabel}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Contribution</span>
              <span className="font-semibold text-emerald-600">{shareLabel}</span>
            </div>
          </div>
        </div>
      );
    },
    []
  );

  const customerTreemapTheme = React.useMemo(
    () => ({
      labels: {
        text: {
          fontWeight: 700,
          fill: '#FFFFFF',
          fontSize: 12
        }
      },
      parentLabel: {
        text: {
          fontWeight: 700,
          fill: '#F8FAFC',
          fontSize: 12
        }
      },
      tooltip: {
        container: {
          background: '#FFFFFF',
          color: '#0F172A',
          borderRadius: 10,
          boxShadow: '0 12px 30px rgba(15,23,42,0.12)',
          padding: '12px 16px',
          border: '1px solid #CBD5F5'
        }
      }
    }),
    []
  );

  return (
    <div className="space-y-4 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {salesMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Sales Trend Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer 
          title="Sales Performance Trend" 
          subtitle="Plant Performance Pulse: Tracking Sales Momentum"
          height={350}
        >
          {trendChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={trendChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis
                  dataKey="bucket"
                  stroke="#6B7280"
                  tick={{ fontSize: 12 }}
                  angle={-30}
                  textAnchor="end"
                  height={70}
                  tickMargin={12}
                />
                <YAxis
                  yAxisId="left"
                  stroke="#6B7280"
                  tickFormatter={formatAxisValue}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#6B7280"
                  tickFormatter={(value) => `${value.toFixed(1)}%`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  yAxisId="left"
                  dataKey="amount"
                  name="Sales Value"
                  radius={[6, 6, 0, 0]}
                >
                  <LabelList
                    dataKey="amountLabel"
                    position="top"
                    offset={12}
                    className="fill-slate-700 text-xs font-semibold"
                  />
                  {trendChartData.map((entry, index) => (
                    <Cell
                      key={`trend-bar-${index}`}
                      fill={TREND_BAR_COLORS[index % TREND_BAR_COLORS.length]}
                    />
                  ))}
                </Bar>
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="percentage"
                  stroke={COLORS.success[0]}
                  strokeWidth={3}
                  name="Percentage"
                />
              </ComposedChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-500">
              No trend data available for the selected range.
            </div>
          )}
        </ChartContainer>

        <ChartContainer 
          title="Customer Segment Performance" 
          subtitle="Customer Spotlight: Revenue Leaders"
          height={350}
        >
          {customerTreemapData ? (
            <div className="h-full">
              <ResponsiveTreeMap
                data={customerTreemapData}
                identity="id"
                value="value"
                leavesOnly
                nodeOpacity={0.95}
                innerPadding={4}
                outerPadding={2}
                colors={{ datum: 'data.color' }}
                label={(node) => node.data?.name ?? node.id}
                labelSkipSize={8}
                labelTextColor="#FFFFFF"
                parentLabelTextColor="#F8FAFC"
                borderColor={{
                  from: 'color',
                  modifiers: [['darker', 0.4]]
                }}
                tooltip={renderCustomerTreemapTooltip}
                theme={customerTreemapTheme}
                animate
                motionConfig="gentle"
              />
            </div>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-500">
              No customer sales data available for the selected filters.
            </div>
          )}
        </ChartContainer>
      </div>

      {/* Order Status Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300 h-full">
            <h3 className="text-lg font-semibold text-slate-800">Billing Momentum By Type</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Share of total INR value by billing document type
            </p>
            {documentTypeSeries.length > 0 ? (
              <div className="flex flex-col gap-3">
                {documentTypeSeries.map((item, index) => (
                  <div
                    key={`${item.code}-${index}`}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="inline-flex h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm font-semibold text-slate-800">
                          {item.label}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-slate-800">
                          {item.amountLabel}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.shareLabel}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.max(3, Math.min(item.share, 100)).toFixed(1)}%`,
                          backgroundColor: item.color
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex h-40 items-center justify-center text-sm text-slate-500">
                No billing document data available.
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <ChartContainer 
            title="Regional Sales Distribution"
            subtitle="Top regional performers ranked by sales value and contribution"
            height={350}
          >
            {regionCount > 0 ? (
              <div className="flex h-full flex-col gap-6 lg:flex-row">
                <div className="flex-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                      data={regionChartData}
                      layout="vertical"
                      margin={{ top: 10, right: 24, left: 0, bottom: 10 }}
                    >
                      <CartesianGrid
                        stroke="#E5E7EB"
                        strokeDasharray="3 3"
                        horizontal
                        vertical={false}
                      />
                      <XAxis
                        type="number"
                        stroke="#6B7280"
                        tickFormatter={formatAxisValue}
                        tick={{ fontSize: 11 }}
                        scale={regionAxisConfig.scale}
                        domain={regionAxisConfig.domain}
                        allowDataOverflow={regionAxisConfig.allowDataOverflow}
                      />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={140}
                        tick={{ fontSize: 12 }}
                        stroke="#6B7280"
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar
                        dataKey="sales"
                        name="Sales Value"
                        radius={[0, 12, 12, 0]}
                        barSize={regionBarSize}
                      >
                        <LabelList
                          dataKey="salesLabel"
                          position="right"
                          offset={12}
                          className="fill-slate-800 text-xs font-semibold"
                        />
                        {regionChartData.map((entry) => (
                          <Cell
                            key={`region-bar-${entry.key}`}
                            fill={entry.color}
                          />
                        ))}
                      </Bar>
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-500">
                No regional distribution data available.
              </div>
            )}
          </ChartContainer>
        </div>
      </div>

      {/* Top Customer Performance */}
      <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Top Customer Performance</h3>
        {topCustomerSeries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {topCustomerSeries.map((customer) => (
              <div
                key={customer.key}
                className="bg-slate-50 rounded-lg p-4 border border-slate-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {customer.flagUrl ? (
                      <img
                        src={customer.flagUrl}
                        alt={`${customer.countryCode || 'Unknown'} flag`}
                        className="h-4 w-6 rounded border border-slate-200 object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <span className="text-xl" aria-hidden="true">
                        {customer.flagEmoji}
                      </span>
                    )}
                    <h4 className="font-medium text-slate-800">{customer.name}</h4>
                  </div>
                  <span
                    className="inline-flex h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: customer.color }}
                  />
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Sale Value</span>
                    <span className="font-semibold text-slate-800">
                      {customer.totalValueLabel}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Billings Count</span>
                    <span className="font-semibold text-slate-800">
                      {customer.invoiceCountLabel}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Average Billing Value</span>
                    <span className="font-semibold text-slate-800">
                      {customer.averageValueLabel}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex h-32 items-center justify-center text-sm text-slate-500">
            No customer performance data available.
          </div>
        )}
      </div>
    </div>
  );
};
''