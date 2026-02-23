"use client";

import { useState } from "react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bot,
  Cable,
  ChevronDown,
  Cpu,
  Filter,
  Globe2,
  Network,
  Radar,
  RefreshCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type AttributionModel = "data-driven" | "linear" | "last-click";
type RangeOption = 7 | 14 | 30;

type PerfPoint = {
  day: string;
  spend: number;
  revenue: number;
  conversions: number;
  capiSent: number;
  capiAccepted: number;
  capiRejected: number;
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const formatCompactCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);

const formatPercent = (value: number) => `${value.toFixed(1)}%`;
const formatTooltipCurrency = (value: number | string | undefined) =>
  formatCurrency(Number(value ?? 0));

const formatDay = (date: Date) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(
    date,
  );

const performanceSeries: PerfPoint[] = Array.from({ length: 30 }, (_, index) => {
  const date = new Date(Date.UTC(2026, 1, index + 1));
  const weekdayFactor = [0.94, 0.98, 1.01, 1.05, 1.08, 1.12, 0.9][index % 7];
  const trend = 1 + index * 0.018;
  const spend = Math.round((6200 + (index % 5) * 480) * weekdayFactor * trend);
  const conversions = Math.round((130 + (index % 6) * 11) * weekdayFactor);
  const revenue = Math.round(spend * (1.53 + (index % 4) * 0.07));
  const capiSent = Math.round(conversions * (26 + (index % 3) * 2.4));
  const rejectionRate = 0.03 + (index % 4) * 0.005;
  const capiRejected = Math.round(capiSent * rejectionRate);
  const capiAccepted = capiSent - capiRejected;

  return {
    day: formatDay(date),
    spend,
    revenue,
    conversions,
    capiSent,
    capiAccepted,
    capiRejected,
  };
});

const channelMix = [
  { channel: "Meta", spend: 78200, attributedRevenue: 141900, conversions: 2144, color: "#2563eb" },
  { channel: "Google Ads", spend: 64300, attributedRevenue: 102600, conversions: 1569, color: "#10b981" },
  { channel: "TikTok", spend: 51100, attributedRevenue: 87100, conversions: 1405, color: "#f97316" },
  { channel: "Native", spend: 28600, attributedRevenue: 43800, conversions: 711, color: "#7c3aed" },
  { channel: "Affiliates", spend: 19700, attributedRevenue: 36600, conversions: 592, color: "#ef4444" },
];

const campaigns = [
  {
    name: "US Keto VSL - Scale",
    source: "Meta",
    status: "Scaling",
    spend: 21430,
    revenue: 38470,
    roas: 1.79,
    cpa: 43.2,
    capiHealth: 98,
    alerts: 0,
  },
  {
    name: "Sleep Gummies - Broad",
    source: "TikTok",
    status: "Learning",
    spend: 14680,
    revenue: 21790,
    roas: 1.48,
    cpa: 51.6,
    capiHealth: 93,
    alerts: 2,
  },
  {
    name: "Skin Serum - Intent",
    source: "Google Ads",
    status: "Stable",
    spend: 18340,
    revenue: 33410,
    roas: 1.82,
    cpa: 47.8,
    capiHealth: 99,
    alerts: 0,
  },
  {
    name: "Finance Lead Gen - Push",
    source: "Native",
    status: "Watch",
    spend: 12210,
    revenue: 15580,
    roas: 1.28,
    cpa: 69.4,
    capiHealth: 88,
    alerts: 3,
  },
  {
    name: "Supps - Affiliate Burst",
    source: "Affiliates",
    status: "Scaling",
    spend: 9610,
    revenue: 20150,
    roas: 2.1,
    cpa: 39.8,
    capiHealth: 95,
    alerts: 1,
  },
  {
    name: "Weight Loss Quiz - Retarget",
    source: "Meta",
    status: "Stable",
    spend: 8420,
    revenue: 14930,
    roas: 1.77,
    cpa: 41.3,
    capiHealth: 97,
    alerts: 0,
  },
];

type CampaignRow = (typeof campaigns)[number];

type MetaAdPoint = {
  day: string;
  spend: number;
  revenue: number;
  conversions: number;
};

type MetaAdBreakdown = {
  id: string;
  adId: string;
  name: string;
  format: "Video" | "Image" | "Carousel";
  spend: number;
  revenue: number;
  impressions: number;
  clicks: number;
  conversions: number;
  ctr: number;
  cvr: number;
  cpc: number;
  series: MetaAdPoint[];
};

type MetaPlacementBreakdown = {
  id: string;
  name: string;
  publisher: "Facebook" | "Instagram" | "Audience Network" | "Messenger";
  spend: number;
  revenue: number;
  impressions: number;
  clicks: number;
  conversions: number;
  ctr: number;
  cvr: number;
  cpc: number;
  ads: MetaAdBreakdown[];
};

type MetaCampaignDrilldown = {
  campaignName: string;
  adAccount: string;
  pixel: string;
  placements: MetaPlacementBreakdown[];
};

const metaPlacementBlueprints = [
  {
    id: "facebook-feed",
    name: "Facebook Feed",
    publisher: "Facebook" as const,
    weight: 0.29,
    ctrBase: 1.42,
    cvrBase: 5.2,
  },
  {
    id: "instagram-reels",
    name: "Instagram Reels",
    publisher: "Instagram" as const,
    weight: 0.24,
    ctrBase: 1.88,
    cvrBase: 4.6,
  },
  {
    id: "facebook-stories",
    name: "Facebook Stories",
    publisher: "Facebook" as const,
    weight: 0.17,
    ctrBase: 1.74,
    cvrBase: 4.3,
  },
  {
    id: "instagram-explore",
    name: "Instagram Explore",
    publisher: "Instagram" as const,
    weight: 0.13,
    ctrBase: 1.31,
    cvrBase: 4.1,
  },
  {
    id: "audience-network",
    name: "Audience Network",
    publisher: "Audience Network" as const,
    weight: 0.11,
    ctrBase: 0.92,
    cvrBase: 2.9,
  },
  {
    id: "messenger-inbox",
    name: "Messenger Inbox",
    publisher: "Messenger" as const,
    weight: 0.06,
    ctrBase: 1.08,
    cvrBase: 3.5,
  },
];

const adNamePrefixes = [
  "UGC Hook",
  "Pain Point Callout",
  "Before/After Proof",
  "Expert Testimonial",
  "Offer Stack",
  "Quiz Angle",
];

const adFormats: MetaAdBreakdown["format"][] = ["Video", "Image", "Carousel"];

function round2(value: number) {
  return Math.round(value * 100) / 100;
}

function buildScaledAdSeries(seed: number, totalSpend: number, roas: number) {
  const raw = performanceSeries.map((point, index) => {
    const wave = 0.7 + ((seed * 13 + index * 7) % 15) / 20;
    const spend = Math.max(4, Math.round(wave * (1 + index * 0.006) * 10));
    return { day: point.day, spend };
  });
  const rawSpendTotal = raw.reduce((sum, row) => sum + row.spend, 0);

  return raw.map((row, index) => {
    const scaledSpend = Math.max(1, Math.round((row.spend / rawSpendTotal) * totalSpend));
    const dailyRoas = roas + (((seed + index) % 5) - 2) * 0.04;
    const revenue = Math.round(scaledSpend * dailyRoas);
    const conversions = Math.max(
      1,
      Math.round((revenue / (92 + ((seed + index) % 4) * 11)) * 1.02),
    );

    return {
      day: row.day,
      spend: scaledSpend,
      revenue,
      conversions,
    };
  });
}

function buildMetaDrilldownForCampaign(campaign: CampaignRow, seedBase: number): MetaCampaignDrilldown {
  const placements = metaPlacementBlueprints.map((placement, placementIndex) => {
    const adCount = placement.publisher === "Audience Network" ? 2 : 3;
    const placementSpendTarget = Math.round(
      campaign.spend * (placement.weight + ((seedBase + placementIndex) % 3) * 0.01),
    );
    const shareWeights = Array.from({ length: adCount }, (_, index) =>
      1.15 - index * 0.18 + ((seedBase + index + placementIndex) % 2) * 0.04,
    );
    const totalWeight = shareWeights.reduce((sum, value) => sum + value, 0);

    const ads = shareWeights.map((weight, adIndex) => {
      const spend = Math.max(300, Math.round((placementSpendTarget * weight) / totalWeight));
      const ctr = round2(
        placement.ctrBase + adIndex * 0.14 + (((seedBase + adIndex) % 3) - 1) * 0.09,
      );
      const cvr = round2(
        placement.cvrBase + (((seedBase + placementIndex + adIndex) % 4) - 1.5) * 0.38,
      );
      const cpc = round2(
        1.05 + placementIndex * 0.19 + adIndex * 0.07 + (campaign.name.length % 3) * 0.05,
      );
      const clicks = Math.max(80, Math.round(spend / Math.max(cpc, 0.2)));
      const conversions = Math.max(3, Math.round(clicks * (cvr / 100)));
      const revenue = Math.round(spend * (campaign.roas + (placementIndex % 3) * 0.06 - 0.05 + adIndex * 0.03));
      const impressions = Math.max(1000, Math.round((clicks / Math.max(ctr, 0.1)) * 100));
      const format = adFormats[(seedBase + placementIndex + adIndex) % adFormats.length];
      const creativeSeed = (seedBase + placementIndex + 1) * (adIndex + 3);
      const adId = `${1000000000 + creativeSeed * 177}`;
      const name = `${adNamePrefixes[(creativeSeed + adIndex) % adNamePrefixes.length]} • ${
        placement.publisher === "Instagram" ? "IG" : placement.publisher === "Facebook" ? "FB" : "AN"
      } ${format}`;

      return {
        id: `${campaign.name}-${placement.id}-${adIndex}`.toLowerCase().replaceAll(" ", "-"),
        adId,
        name,
        format,
        spend,
        revenue,
        impressions,
        clicks,
        conversions,
        ctr,
        cvr,
        cpc,
        series: buildScaledAdSeries(creativeSeed, spend, revenue / Math.max(spend, 1)),
      };
    });

    const spend = ads.reduce((sum, ad) => sum + ad.spend, 0);
    const revenue = ads.reduce((sum, ad) => sum + ad.revenue, 0);
    const impressions = ads.reduce((sum, ad) => sum + ad.impressions, 0);
    const clicks = ads.reduce((sum, ad) => sum + ad.clicks, 0);
    const conversions = ads.reduce((sum, ad) => sum + ad.conversions, 0);

    return {
      id: placement.id,
      name: placement.name,
      publisher: placement.publisher,
      spend,
      revenue,
      impressions,
      clicks,
      conversions,
      ctr: round2((clicks / Math.max(impressions, 1)) * 100),
      cvr: round2((conversions / Math.max(clicks, 1)) * 100),
      cpc: round2(spend / Math.max(clicks, 1)),
      ads,
    };
  });

  return {
    campaignName: campaign.name,
    adAccount: campaign.name.includes("Keto")
      ? "Nutra Scale - US (act_44199207)"
      : "Quiz Retargeting - US (act_44199207)",
    pixel: "PX-RT-9F3A-21D",
    placements,
  };
}

const metaCampaignDrilldowns = campaigns
  .filter((campaign) => campaign.source === "Meta")
  .map((campaign, index) => buildMetaDrilldownForCampaign(campaign, index + 1));

const automationRules = [
  {
    name: "Budget Guardrail",
    trigger: "ROAS < 1.30 for 90m",
    action: "Reduce campaign budget by 20%",
    impact: 12300,
    enabled: true,
  },
  {
    name: "CAPI Failure Rescue",
    trigger: "Accepted rate < 92%",
    action: "Switch to backup endpoint + Slack alert",
    impact: 8700,
    enabled: true,
  },
  {
    name: "Creative Winner Promotion",
    trigger: "CVR +18% vs ad set average",
    action: "Clone to scale bucket + increase cap",
    impact: 19600,
    enabled: true,
  },
  {
    name: "Fraud Velocity Watch",
    trigger: "Clicks spike > 3.5x baseline",
    action: "Route through validation pre-lander",
    impact: 5100,
    enabled: false,
  },
];

const eventStream = [
  {
    time: "10:41:23",
    type: "conversion",
    campaign: "US Keto VSL - Scale",
    source: "Meta",
    status: "accepted",
    latencyMs: 248,
    detail: "Purchase / order value $129",
  },
  {
    time: "10:41:17",
    type: "capi",
    campaign: "Sleep Gummies - Broad",
    source: "TikTok",
    status: "retry",
    latencyMs: 911,
    detail: "5xx on destination endpoint, queued",
  },
  {
    time: "10:40:58",
    type: "click",
    campaign: "Skin Serum - Intent",
    source: "Google Ads",
    status: "routed",
    latencyMs: 61,
    detail: "Landing split test route B / geo US-CA",
  },
  {
    time: "10:40:42",
    type: "rule",
    campaign: "Finance Lead Gen - Push",
    source: "Native",
    status: "applied",
    latencyMs: 142,
    detail: "Budget Guardrail set bid cap to $1.72",
  },
  {
    time: "10:40:11",
    type: "fraud",
    campaign: "Supps - Affiliate Burst",
    source: "Affiliates",
    status: "blocked",
    latencyMs: 88,
    detail: "Datacenter ASN cluster blocked (17 clicks)",
  },
  {
    time: "10:39:47",
    type: "postback",
    campaign: "Weight Loss Quiz - Retarget",
    source: "Meta",
    status: "accepted",
    latencyMs: 219,
    detail: "Partner postback delivered (202)",
  },
];

const integrations = [
  { name: "Meta Conversions API", category: "CAPI", status: "Healthy", latency: "208 ms", lastSync: "14s ago" },
  { name: "Google Ads Offline Conversions", category: "Upload", status: "Healthy", latency: "1.1s", lastSync: "2m ago" },
  { name: "TikTok Events API", category: "CAPI", status: "Degraded", latency: "944 ms", lastSync: "31s ago" },
  { name: "Voluum Import Bridge", category: "Migration", status: "Healthy", latency: "412 ms", lastSync: "5m ago" },
  { name: "Slack Alerts", category: "Automation", status: "Healthy", latency: "92 ms", lastSync: "Live" },
  { name: "Webhook Warehouse", category: "Streaming", status: "Healthy", latency: "166 ms", lastSync: "7s ago" },
];

const attributionPaths = [
  { path: "Meta -> Google Brand -> Purchase", share: 31.4, conversions: 842, revenue: 108900 },
  { path: "TikTok -> Meta Retarget -> Purchase", share: 22.9, conversions: 615, revenue: 79400 },
  { path: "Google Nonbrand -> Purchase", share: 17.6, conversions: 472, revenue: 63100 },
  { path: "Affiliate -> Meta Retarget -> Purchase", share: 14.2, conversions: 382, revenue: 50700 },
  { path: "Native -> Quiz -> Email -> Purchase", share: 8.8, conversions: 236, revenue: 31200 },
];

const geoPerformance = [
  { geo: "US", sessions: 146200, cvr: 5.1, revenue: 238900 },
  { geo: "CA", sessions: 31200, cvr: 4.6, revenue: 45200 },
  { geo: "UK", sessions: 28100, cvr: 4.4, revenue: 39900 },
  { geo: "AU", sessions: 15300, cvr: 4.9, revenue: 27100 },
  { geo: "DE", sessions: 12100, cvr: 3.7, revenue: 17900 },
];

const navItems = [
  { label: "Overview", icon: Radar, sectionId: "overview" },
  { label: "Campaigns", icon: Target, sectionId: "campaigns" },
  { label: "Attribution", icon: Network, sectionId: "attribution" },
  { label: "Automation", icon: Bot, sectionId: "automation" },
  { label: "Integrations", icon: Cable, sectionId: "integrations" },
] as const;

type NavSection = (typeof navItems)[number]["label"];

const modelMultipliers: Record<AttributionModel, number> = {
  "data-driven": 1,
  linear: 0.96,
  "last-click": 0.92,
};

function statusTone(status: string) {
  if (status === "Healthy" || status === "Stable" || status === "Scaling") {
    return "bg-emerald-500/15 text-emerald-700 border-emerald-500/25";
  }
  if (status === "Degraded" || status === "Learning" || status === "Watch") {
    return "bg-amber-500/15 text-amber-700 border-amber-500/25";
  }
  return "bg-slate-500/15 text-slate-700 border-slate-500/25";
}

function eventTone(status: string) {
  if (status === "accepted" || status === "routed" || status === "applied") {
    return "text-emerald-700 bg-emerald-500/12";
  }
  if (status === "retry") {
    return "text-amber-700 bg-amber-500/12";
  }
  return "text-rose-700 bg-rose-500/12";
}

function sparklineSum(points: PerfPoint[], key: keyof PerfPoint) {
  return points.reduce((acc, point) => acc + Number(point[key]), 0);
}

export function RedtrackReplica() {
  const [range, setRange] = useState<RangeOption>(14);
  const [model, setModel] = useState<AttributionModel>("data-driven");
  const [activeNav, setActiveNav] = useState<NavSection>("Overview");
  const [campaignSourceFilter, setCampaignSourceFilter] = useState<string>("All");
  const [selectedCampaignName, setSelectedCampaignName] = useState<string>(campaigns[0]?.name ?? "");
  const [drilldownCampaignName, setDrilldownCampaignName] = useState<string>(
    metaCampaignDrilldowns[0]?.campaignName ?? "",
  );
  const [selectedPlacementId, setSelectedPlacementId] = useState<string>(
    metaCampaignDrilldowns[0]?.placements[0]?.id ?? "",
  );
  const [selectedMetaAdId, setSelectedMetaAdId] = useState<string>(
    metaCampaignDrilldowns[0]?.placements[0]?.ads[0]?.id ?? "",
  );
  const [selectedEventKey, setSelectedEventKey] = useState<string>(
    eventStream[0]
      ? `${eventStream[0].time}-${eventStream[0].type}-${eventStream[0].campaign}`
      : "",
  );
  const [selectedIntegrationName, setSelectedIntegrationName] = useState<string>(
    integrations[0]?.name ?? "",
  );
  const [automationEnabled, setAutomationEnabled] = useState<Record<string, boolean>>(
    Object.fromEntries(automationRules.map((rule) => [rule.name, rule.enabled])),
  );
  const [incidentExpanded, setIncidentExpanded] = useState(false);
  const [optimizeRuns, setOptimizeRuns] = useState(0);

  const series = performanceSeries.slice(-range);
  const multiplier = modelMultipliers[model];
  const spend = sparklineSum(series, "spend");
  const rawRevenue = sparklineSum(series, "revenue");
  const revenue = Math.round(rawRevenue * multiplier);
  const conversions = sparklineSum(series, "conversions");
  const capiSent = sparklineSum(series, "capiSent");
  const capiAccepted = sparklineSum(series, "capiAccepted");
  const capiRejected = sparklineSum(series, "capiRejected");
  const roas = revenue / Math.max(spend, 1);
  const profit = revenue - spend;
  const capiAcceptanceRate = (capiAccepted / Math.max(capiSent, 1)) * 100;
  const modeledPathRows = attributionPaths.map((row) => ({
    ...row,
    revenue: Math.round(row.revenue * multiplier),
    share:
      model === "last-click"
        ? Math.max(3.5, row.share - (row.path.includes("->") ? 2.4 : -2.1))
        : model === "linear"
          ? row.share
          : row.share + (row.path.split("->").length > 2 ? 1.2 : 0),
  }));
  const selectedCampaign = campaigns.find((campaign) => campaign.name === selectedCampaignName) ?? campaigns[0];
  const filteredCampaigns = campaigns.filter(
    (campaign) => campaignSourceFilter === "All" || campaign.source === campaignSourceFilter,
  );
  const sourceFilterOptions = ["All", ...new Set(campaigns.map((campaign) => campaign.source))];

  const metaDrilldown =
    metaCampaignDrilldowns.find((item) => item.campaignName === drilldownCampaignName) ??
    metaCampaignDrilldowns[0];
  const activePlacement =
    metaDrilldown?.placements.find((placement) => placement.id === selectedPlacementId) ??
    metaDrilldown?.placements[0];
  const activeMetaAd =
    activePlacement?.ads.find((ad) => ad.id === selectedMetaAdId) ?? activePlacement?.ads[0];
  const selectedEvent =
    eventStream.find(
      (event) => `${event.time}-${event.type}-${event.campaign}` === selectedEventKey,
    ) ?? eventStream[0];
  const selectedIntegration =
    integrations.find((integration) => integration.name === selectedIntegrationName) ??
    integrations[0];
  const optimizeMessages = [
    "No changes applied yet. Click Optimize to simulate a JohnTrack rules pass.",
    "Optimization pass: shifted 12% spend from Audience Network to Facebook Feed (projected +$3.2k).",
    "Optimization pass: paused 2 underperforming ads and scaled the top Reel creative (+17% CVR).",
    "Optimization pass: routing updated to prioritize IG Reels for mobile iOS traffic (+0.11 ROAS).",
  ];
  const optimizeMessage = optimizeMessages[optimizeRuns % optimizeMessages.length];

  const activePlacementSeries = performanceSeries.slice(-range).map((point, index) => {
    const matchingPoint =
      activePlacement?.ads[0]?.series.find((row) => row.day === point.day) ??
      activeMetaAd?.series.find((row) => row.day === point.day);
    const placementAds = activePlacement?.ads ?? [];
    const spendValue =
      placementAds.length > 0
        ? placementAds.reduce((sum, ad) => {
            const item = ad.series.find((row) => row.day === point.day);
            return sum + (item?.spend ?? 0);
          }, 0)
        : matchingPoint?.spend ?? 0;
    const revenueValue =
      placementAds.length > 0
        ? placementAds.reduce((sum, ad) => {
            const item = ad.series.find((row) => row.day === point.day);
            return sum + (item?.revenue ?? 0);
          }, 0)
        : matchingPoint?.revenue ?? 0;

    return {
      day: point.day,
      spend: spendValue,
      revenue: revenueValue,
      index,
    };
  });

  return (
    <div className="min-h-screen bg-[#eef3fa] text-slate-900">
      <div className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_15%_15%,rgba(239,68,68,0.18),transparent_55%),radial-gradient(circle_at_85%_10%,rgba(59,130,246,0.16),transparent_60%)]" />
        <div className="mx-auto max-w-[1540px] px-4 py-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="rounded-2xl border border-white/70 bg-white/85 p-4 shadow-sm backdrop-blur">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="grid size-8 place-items-center rounded-lg bg-rose-500 text-white shadow-sm">
                      <Radar className="size-4" />
                    </div>
                    <div className="text-sm font-semibold tracking-tight">
                      JohnTrack
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Powered by obsidian
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setActiveNav(item.label);
                      document
                        .getElementById(item.sectionId)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition ${
                      activeNav === item.label
                        ? "bg-slate-900 text-white shadow-sm"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <item.icon className="size-4" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              <Card className="mt-4 gap-3 border-slate-200/70 py-4 shadow-none">
                <CardHeader className="px-4 pb-0">
                  <CardTitle className="text-sm">System Health</CardTitle>
                  <CardDescription>
                    Tracking endpoints, postbacks, and CAPI relay
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 px-4">
                  <MiniHealthRow label="Click Router" value="99.98%" tone="emerald" />
                  <MiniHealthRow label="CAPI Acceptance" value={formatPercent(capiAcceptanceRate)} tone="blue" />
                  <MiniHealthRow label="Rule Engine" value="12 active" tone="amber" />
                  <MiniHealthRow label="Fraud Signals" value="37 blocked" tone="rose" />
                </CardContent>
              </Card>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Alert Queue</span>
                  <Badge variant="secondary" className="bg-rose-50 text-rose-700">
                    4 open
                  </Badge>
                </div>
                <p className="mt-2 text-sm font-medium text-slate-800">
                  TikTok CAPI latency is trending high in the last 15 minutes.
                </p>
                <button
                  type="button"
                  onClick={() => setIncidentExpanded((value) => !value)}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  {incidentExpanded ? "Hide incident" : "Review incident"}{" "}
                  <ArrowRight className="size-3" />
                </button>
                {incidentExpanded && (
                  <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-2 text-xs text-amber-900">
                    TikTok Events API p95 latency hit 944ms. Retry queue is active and backup endpoint is
                    available in `Integrations`.
                  </div>
                )}
              </div>
            </aside>

            <main className="space-y-4">
              <div className="rounded-2xl border border-white/70 bg-white/90 p-4 shadow-sm backdrop-blur">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-rose-500 text-white">JohnTrack Demo</Badge>
                      <Badge variant="outline" className="border-slate-300">
                        <ShieldCheck className="size-3" /> Server-side tracking
                      </Badge>
                      <Badge variant="outline" className="border-slate-300">
                        <Cpu className="size-3" /> Rule automation
                      </Badge>
                    </div>
                    <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                      Attribution without blind spots
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                      JohnTrack command center for click routing, CAPI relay,
                      source-level ROAS, and automated optimization decisions.
                    </p>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2 xl:min-w-[380px]">
                    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                      <Search className="size-4 text-slate-400" />
                      <span className="text-sm text-slate-500">
                        Search campaigns, flows, domains...
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
                      <span className="text-slate-500">Workspace</span>
                      <span className="font-medium">Nutra Global</span>
                      <ChevronDown className="size-4 text-slate-400" />
                    </div>
                    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
                      <Filter className="size-4 text-slate-400" />
                      <span className="text-sm text-slate-600">Geo: US, CA, UK</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2">
                      <span className="text-slate-500">Refresh</span>
                      <span className="text-sm font-medium">15s</span>
                      <RefreshCcw className="size-4 text-slate-400" />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex flex-wrap gap-2">
                    {[7, 14, 30].map((option) => (
                      <Button
                        key={option}
                        size="sm"
                        variant={range === option ? "default" : "outline"}
                        className={
                          range === option
                            ? "bg-slate-900 text-white hover:bg-slate-800"
                            : "bg-white"
                        }
                        onClick={() => setRange(option as RangeOption)}
                      >
                        {option}D
                      </Button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        ["data-driven", "Data-Driven"],
                        ["linear", "Linear"],
                        ["last-click", "Last Click"],
                      ] as [AttributionModel, string][]
                    ).map(([value, label]) => (
                      <Button
                        key={value}
                        size="sm"
                        variant="outline"
                        className={
                          model === value
                            ? "border-rose-300 bg-rose-50 text-rose-700"
                            : "bg-white"
                        }
                        onClick={() => setModel(value)}
                      >
                        {label}
                      </Button>
                    ))}
                    <Button
                      size="sm"
                      className="bg-rose-500 text-white hover:bg-rose-600"
                      onClick={() => setOptimizeRuns((value) => value + 1)}
                    >
                      <Sparkles className="size-4" />
                      Optimize
                    </Button>
                  </div>
                </div>
                <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
                  <span className="font-medium text-slate-900">Optimizer:</span> {optimizeMessage}
                </div>
              </div>

              <section id="overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard
                  icon={BarChart3}
                  label="Attributed Revenue"
                  value={formatCompactCurrency(revenue)}
                  sub={`ROAS ${roas.toFixed(2)}x`}
                  tone="blue"
                />
                <MetricCard
                  icon={Target}
                  label="Ad Spend"
                  value={formatCompactCurrency(spend)}
                  sub={`${conversions.toLocaleString()} conversions`}
                  tone="slate"
                />
                <MetricCard
                  icon={Zap}
                  label="Profit"
                  value={formatCompactCurrency(profit)}
                  sub={`${formatCurrency(Math.round(profit / range))}/day avg`}
                  tone={profit >= 0 ? "emerald" : "rose"}
                />
                <MetricCard
                  icon={Cable}
                  label="CAPI Acceptance"
                  value={formatPercent(capiAcceptanceRate)}
                  sub={`${capiRejected.toLocaleString()} rejected / ${capiSent.toLocaleString()} sent`}
                  tone={capiAcceptanceRate >= 95 ? "emerald" : "amber"}
                />
              </section>

              <section className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
                <Card className="border-white/70 bg-white/90 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="size-4 text-rose-500" />
                      Revenue vs Spend Trend
                    </CardTitle>
                    <CardDescription>
                      Modeled with {model.replace("-", " ")} attribution across the last {range} days
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={series}>
                          <defs>
                            <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} />
                              <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="spendFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                          <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 12 }} />
                          <YAxis
                            tick={{ fill: "#64748b", fontSize: 12 }}
                            tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                          />
                          <Tooltip
                            formatter={formatTooltipCurrency}
                            contentStyle={{
                              borderRadius: 12,
                              border: "1px solid #e2e8f0",
                              boxShadow: "0 10px 30px rgba(15,23,42,0.08)",
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#2563eb"
                            fill="url(#revenueFill)"
                            strokeWidth={2}
                          />
                          <Area
                            type="monotone"
                            dataKey="spend"
                            stroke="#f97316"
                            fill="url(#spendFill)"
                            strokeWidth={2}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-white/70 bg-white/90 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe2 className="size-4 text-blue-500" />
                      Channel Mix
                    </CardTitle>
                    <CardDescription>
                      Source-level contribution by attributed revenue
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="h-56">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={channelMix}
                            dataKey="attributedRevenue"
                            nameKey="channel"
                            innerRadius={56}
                            outerRadius={82}
                            paddingAngle={2}
                          >
                            {channelMix.map((entry) => (
                              <Cell key={entry.channel} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            formatter={(value) =>
                              formatCurrency(
                                Math.round(Number(value ?? 0) * multiplier),
                              )
                            }
                            contentStyle={{
                              borderRadius: 12,
                              border: "1px solid #e2e8f0",
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-2">
                      {channelMix.map((row) => (
                        <button
                          key={row.channel}
                          type="button"
                          onClick={() => {
                            setCampaignSourceFilter(row.channel);
                            const nextCampaign = campaigns.find((campaign) => campaign.source === row.channel);
                            if (nextCampaign) {
                              setSelectedCampaignName(nextCampaign.name);
                              if (nextCampaign.source === "Meta") {
                                setDrilldownCampaignName(nextCampaign.name);
                              }
                            }
                            setActiveNav("Campaigns");
                            document
                              .getElementById("campaigns")
                              ?.scrollIntoView({ behavior: "smooth", block: "start" });
                          }}
                          className={`flex w-full items-center justify-between gap-3 rounded-lg px-2 py-1 text-left transition ${
                            campaignSourceFilter === row.channel
                              ? "bg-blue-50 ring-1 ring-blue-200"
                              : "hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center gap-2 text-sm">
                            <span
                              className="size-2 rounded-full"
                              style={{ backgroundColor: row.color }}
                            />
                            <span className="text-slate-700">{row.channel}</span>
                          </div>
                          <div className="text-right text-sm">
                            <div className="font-medium text-slate-900">
                              {formatCompactCurrency(Math.round(row.attributedRevenue * multiplier))}
                            </div>
                            <div className="text-xs text-slate-500">
                              {row.conversions.toLocaleString()} conv
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </section>

              <section className="grid gap-4 xl:grid-cols-[1.2fr_1fr_1fr]">
                <Card id="automation" className="border-white/70 bg-white/90 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Network className="size-4 text-indigo-500" />
                      Conversion API Delivery
                    </CardTitle>
                    <CardDescription>
                      Sent vs accepted events and rejection trend
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={series}>
                          <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                          <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 12 }} />
                          <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
                          <Tooltip
                            contentStyle={{
                              borderRadius: 12,
                              border: "1px solid #e2e8f0",
                            }}
                          />
                          <Line type="monotone" dataKey="capiSent" stroke="#334155" strokeWidth={2} dot={false} />
                          <Line type="monotone" dataKey="capiAccepted" stroke="#10b981" strokeWidth={2} dot={false} />
                          <Line type="monotone" dataKey="capiRejected" stroke="#ef4444" strokeWidth={2} dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-white/70 bg-white/90 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bot className="size-4 text-emerald-500" />
                      Automation Rules
                    </CardTitle>
                    <CardDescription>
                      Rule engine triggers and savings impact
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {automationRules.map((rule) => (
                      <button
                        key={rule.name}
                        type="button"
                        onClick={() =>
                          setAutomationEnabled((current) => ({
                            ...current,
                            [rule.name]: !current[rule.name],
                          }))
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left transition hover:border-slate-300 hover:bg-slate-50"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-sm font-medium text-slate-900">
                              {rule.name}
                            </div>
                            <div className="mt-1 text-xs text-slate-500">
                              {rule.trigger}
                            </div>
                          </div>
                          <Badge
                            variant="outline"
                            className={
                              automationEnabled[rule.name]
                                ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                                : "border-slate-300 bg-white text-slate-600"
                            }
                          >
                            {automationEnabled[rule.name] ? "On" : "Off"}
                          </Badge>
                        </div>
                        <p className="mt-2 text-xs text-slate-600">{rule.action}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs text-slate-500">30D impact</span>
                          <span className="text-sm font-semibold text-slate-900">
                            {formatCompactCurrency(
                              automationEnabled[rule.name]
                                ? rule.impact
                                : Math.round(rule.impact * 0.22),
                            )}
                          </span>
                        </div>
                      </button>
                    ))}
                  </CardContent>
                </Card>

                <Card id="integrations" className="border-white/70 bg-white/90 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Cable className="size-4 text-amber-500" />
                      Integrations
                    </CardTitle>
                    <CardDescription>
                      Destinations, uploads, and streaming connectors
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {integrations.map((integration) => (
                      <button
                        key={integration.name}
                        type="button"
                        onClick={() => setSelectedIntegrationName(integration.name)}
                        className={`w-full rounded-xl border p-3 text-left transition ${
                          selectedIntegrationName === integration.name
                            ? "border-amber-300 bg-amber-50/50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-sm font-medium">{integration.name}</div>
                            <div className="text-xs text-slate-500">
                              {integration.category} • {integration.lastSync}
                            </div>
                          </div>
                          <Badge
                            variant="outline"
                            className={statusTone(integration.status)}
                          >
                            {integration.status}
                          </Badge>
                        </div>
                        <div className="mt-2 text-xs text-slate-500">
                          Latency: <span className="font-medium text-slate-700">{integration.latency}</span>
                        </div>
                      </button>
                    ))}
                    {selectedIntegration && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
                        <span className="font-medium text-slate-900">
                          {selectedIntegration.name}
                        </span>{" "}
                        is currently {selectedIntegration.status.toLowerCase()} and synced{" "}
                        {selectedIntegration.lastSync}. Click another integration to inspect status.
                      </div>
                    )}
                  </CardContent>
                </Card>
              </section>

              <section id="campaigns" className="grid gap-4 2xl:grid-cols-[1.65fr_1fr]">
                <Card className="border-white/70 bg-white/90 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="size-4 text-rose-500" />
                      Campaign Command Center
                    </CardTitle>
                    <CardDescription>
                      Click rows to inspect channel performance. Meta rows feed the placements/ads explorer below.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4 flex flex-wrap gap-2">
                      {sourceFilterOptions.map((source) => (
                        <Button
                          key={source}
                          type="button"
                          size="sm"
                          variant="outline"
                          className={
                            campaignSourceFilter === source
                              ? "border-slate-900 bg-slate-900 text-white"
                              : "bg-white"
                          }
                          onClick={() => setCampaignSourceFilter(source)}
                        >
                          {source}
                        </Button>
                      ))}
                    </div>
                    {selectedCampaign && (
                      <div className="mb-4 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                        <span className="text-slate-500">Selected:</span>{" "}
                        <span className="font-medium text-slate-900">{selectedCampaign.name}</span>{" "}
                        <span className="text-slate-500">({selectedCampaign.source})</span>
                        {selectedCampaign.source === "Meta" && (
                          <Badge variant="outline" className="ml-2 border-blue-200 bg-blue-50 text-blue-700">
                            Placements + ads available
                          </Badge>
                        )}
                      </div>
                    )}
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Campaign</TableHead>
                          <TableHead>Source</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Spend</TableHead>
                          <TableHead className="text-right">Revenue</TableHead>
                          <TableHead className="text-right">ROAS</TableHead>
                          <TableHead className="text-right">CPA</TableHead>
                          <TableHead className="text-right">CAPI</TableHead>
                          <TableHead className="text-right">Alerts</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredCampaigns.map((campaign) => (
                          <TableRow
                            key={campaign.name}
                            onClick={() => {
                              setSelectedCampaignName(campaign.name);
                              setActiveNav("Campaigns");
                              if (campaign.source === "Meta") {
                                const nextMetaCampaign = metaCampaignDrilldowns.find(
                                  (item) => item.campaignName === campaign.name,
                                );
                                setDrilldownCampaignName(campaign.name);
                                setSelectedPlacementId(nextMetaCampaign?.placements[0]?.id ?? "");
                                setSelectedMetaAdId(nextMetaCampaign?.placements[0]?.ads[0]?.id ?? "");
                              }
                            }}
                            className={`cursor-pointer ${
                              selectedCampaign?.name === campaign.name
                                ? "bg-slate-100/80 ring-1 ring-inset ring-slate-200"
                                : ""
                            }`}
                          >
                            <TableCell className="font-medium">
                              <div className="flex items-center gap-2">
                                <span>{campaign.name}</span>
                                {campaign.source === "Meta" && (
                                  <Badge variant="outline" className="border-blue-200 bg-blue-50 text-blue-700">
                                    FB
                                  </Badge>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>{campaign.source}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className={statusTone(campaign.status)}>
                                {campaign.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              {formatCurrency(campaign.spend)}
                            </TableCell>
                            <TableCell className="text-right">
                              {formatCurrency(Math.round(campaign.revenue * multiplier))}
                            </TableCell>
                            <TableCell className="text-right font-medium">
                              {(campaign.roas * multiplier).toFixed(2)}x
                            </TableCell>
                            <TableCell className="text-right">
                              {formatCurrency(campaign.cpa)}
                            </TableCell>
                            <TableCell className="text-right">
                              <span className="font-medium text-slate-900">
                                {campaign.capiHealth}%
                              </span>
                            </TableCell>
                            <TableCell className="text-right">
                              <Badge
                                variant={campaign.alerts > 0 ? "secondary" : "outline"}
                                className={
                                  campaign.alerts > 0
                                    ? "bg-amber-50 text-amber-700"
                                    : "bg-white text-slate-600"
                                }
                              >
                                {campaign.alerts}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  <Card className="border-white/70 bg-white/90 shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-base">Live Event Stream</CardTitle>
                      <CardDescription>
                        Click any event to inspect details and jump context.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {eventStream.map((event) => {
                        const key = `${event.time}-${event.type}-${event.campaign}`;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => {
                              setSelectedEventKey(key);
                              setSelectedCampaignName(event.campaign);
                              if (event.source === "Meta") {
                                const nextMetaCampaign = metaCampaignDrilldowns.find(
                                  (item) => item.campaignName === event.campaign,
                                );
                                if (nextMetaCampaign) {
                                  setDrilldownCampaignName(nextMetaCampaign.campaignName);
                                  setSelectedPlacementId(nextMetaCampaign.placements[0]?.id ?? "");
                                  setSelectedMetaAdId(nextMetaCampaign.placements[0]?.ads[0]?.id ?? "");
                                }
                              }
                            }}
                            className={`w-full rounded-xl border p-3 text-left transition ${
                              selectedEventKey === key
                                ? "border-slate-300 bg-slate-50"
                                : "border-slate-200 hover:border-slate-300"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="border-slate-300 text-slate-700">
                                  {event.type}
                                </Badge>
                                <span
                                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${eventTone(
                                    event.status,
                                  )}`}
                                >
                                  {event.status}
                                </span>
                              </div>
                              <span className="text-xs text-slate-500">{event.time}</span>
                            </div>
                            <p className="mt-2 text-sm font-medium text-slate-900">
                              {event.campaign}
                            </p>
                            <p className="mt-1 text-xs text-slate-600">
                              {event.source} • {event.detail}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              Latency {event.latencyMs} ms
                            </p>
                          </button>
                        );
                      })}
                    </CardContent>
                  </Card>
                  {selectedEvent && (
                    <Card className="border-white/70 bg-white/90 shadow-sm">
                      <CardHeader>
                        <CardTitle className="text-base">Selected Event Details</CardTitle>
                        <CardDescription>
                          Event trace for {selectedEvent.campaign}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        <div className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2">
                          <span className="text-slate-500">Type</span>
                          <span className="font-medium">{selectedEvent.type}</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2">
                          <span className="text-slate-500">Status</span>
                          <span className="font-medium">{selectedEvent.status}</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2">
                          <span className="text-slate-500">Latency</span>
                          <span className="font-medium">{selectedEvent.latencyMs} ms</span>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
                          {selectedEvent.detail}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </section>

              <section className="grid gap-4 2xl:grid-cols-[1.35fr_1fr]">
                <Card className="border-white/70 bg-white/90 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe2 className="size-4 text-blue-600" />
                      Facebook Placement & Ad Drilldown
                    </CardTitle>
                    <CardDescription>
                      Click through Meta campaigns, placements, and individual ads to inspect performance.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {metaCampaignDrilldowns.map((campaign) => (
                        <Button
                          key={campaign.campaignName}
                          size="sm"
                          variant="outline"
                          className={
                            drilldownCampaignName === campaign.campaignName
                              ? "border-blue-300 bg-blue-50 text-blue-700"
                              : "bg-white"
                          }
                          onClick={() => {
                            setDrilldownCampaignName(campaign.campaignName);
                            setSelectedCampaignName(campaign.campaignName);
                            setSelectedPlacementId(campaign.placements[0]?.id ?? "");
                            setSelectedMetaAdId(campaign.placements[0]?.ads[0]?.id ?? "");
                          }}
                        >
                          {campaign.campaignName}
                        </Button>
                      ))}
                    </div>

                    {selectedCampaign?.source !== "Meta" && (
                      <div className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-900">
                        You selected a non-Meta campaign in the command center. The explorer stays on the last Meta
                        campaign for placement/ad drilldown.
                      </div>
                    )}

                    {metaDrilldown && activePlacement && activeMetaAd && (
                      <>
                        <div className="grid gap-3 lg:grid-cols-3">
                          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                            <div className="text-xs text-slate-500">Ad Account</div>
                            <div className="text-sm font-medium text-slate-900">{metaDrilldown.adAccount}</div>
                          </div>
                          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                            <div className="text-xs text-slate-500">Pixel</div>
                            <div className="text-sm font-medium text-slate-900">{metaDrilldown.pixel}</div>
                          </div>
                          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                            <div className="text-xs text-slate-500">Selected Placement</div>
                            <div className="text-sm font-medium text-slate-900">{activePlacement.name}</div>
                          </div>
                        </div>

                        <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
                          <div className="space-y-2">
                            <div className="text-sm font-medium text-slate-900">Placements</div>
                            {metaDrilldown.placements.map((placement) => (
                              <button
                                key={placement.id}
                                type="button"
                                onClick={() => {
                                  setSelectedPlacementId(placement.id);
                                  setSelectedMetaAdId(placement.ads[0]?.id ?? "");
                                }}
                                className={`w-full rounded-xl border p-3 text-left transition ${
                                  activePlacement.id === placement.id
                                    ? "border-blue-300 bg-blue-50/70"
                                    : "border-slate-200 hover:border-slate-300"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <div>
                                    <div className="text-sm font-medium text-slate-900">
                                      {placement.name}
                                    </div>
                                    <div className="text-xs text-slate-500">
                                      {placement.publisher} • {placement.impressions.toLocaleString()} imps
                                    </div>
                                  </div>
                                  <Badge
                                    variant="outline"
                                    className="border-slate-300 bg-white text-slate-700"
                                  >
                                    {round2(placement.revenue / Math.max(placement.spend, 1))}x
                                  </Badge>
                                </div>
                                <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
                                  <div className="rounded-md bg-white px-2 py-1">
                                    <div className="text-slate-500">Spend</div>
                                    <div className="font-medium text-slate-900">
                                      {formatCurrency(placement.spend)}
                                    </div>
                                  </div>
                                  <div className="rounded-md bg-white px-2 py-1">
                                    <div className="text-slate-500">CTR</div>
                                    <div className="font-medium text-slate-900">{placement.ctr}%</div>
                                  </div>
                                  <div className="rounded-md bg-white px-2 py-1">
                                    <div className="text-slate-500">CVR</div>
                                    <div className="font-medium text-slate-900">{placement.cvr}%</div>
                                  </div>
                                </div>
                              </button>
                            ))}
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-2">
                              <div className="text-sm font-medium text-slate-900">
                                Placement Trend ({activePlacement.name})
                              </div>
                              <Badge variant="outline" className="border-blue-200 bg-blue-50 text-blue-700">
                                {activePlacement.ads.length} ads
                              </Badge>
                            </div>
                            <div className="h-56 rounded-xl border border-slate-200 bg-white p-2">
                              <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={activePlacementSeries}>
                                  <defs>
                                    <linearGradient id="placementSpendFill" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="5%" stopColor="#0f172a" stopOpacity={0.18} />
                                      <stop offset="95%" stopColor="#0f172a" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="placementRevenueFill" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                  </defs>
                                  <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                                  <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 12 }} />
                                  <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
                                  <Tooltip formatter={formatTooltipCurrency} />
                                  <Area
                                    type="monotone"
                                    dataKey="spend"
                                    stroke="#0f172a"
                                    fill="url(#placementSpendFill)"
                                    strokeWidth={2}
                                  />
                                  <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#3b82f6"
                                    fill="url(#placementRevenueFill)"
                                    strokeWidth={2}
                                  />
                                </AreaChart>
                              </ResponsiveContainer>
                            </div>
                            <div className="space-y-2">
                              <div className="text-sm font-medium text-slate-900">
                                Ads in {activePlacement.name}
                              </div>
                              {activePlacement.ads.map((ad) => (
                                <button
                                  key={ad.id}
                                  type="button"
                                  onClick={() => setSelectedMetaAdId(ad.id)}
                                  className={`w-full rounded-xl border p-3 text-left transition ${
                                    activeMetaAd.id === ad.id
                                      ? "border-rose-300 bg-rose-50/60"
                                      : "border-slate-200 hover:border-slate-300"
                                  }`}
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <div>
                                      <div className="text-sm font-medium text-slate-900">{ad.name}</div>
                                      <div className="text-xs text-slate-500">
                                        Ad ID {ad.adId} • {ad.format}
                                      </div>
                                    </div>
                                    <Badge variant="outline" className="border-slate-300 bg-white">
                                      {round2(ad.revenue / Math.max(ad.spend, 1))}x
                                    </Badge>
                                  </div>
                                  <div className="mt-2 grid grid-cols-4 gap-2 text-xs">
                                    <div>
                                      <div className="text-slate-500">Spend</div>
                                      <div className="font-medium">{formatCurrency(ad.spend)}</div>
                                    </div>
                                    <div>
                                      <div className="text-slate-500">CTR</div>
                                      <div className="font-medium">{ad.ctr}%</div>
                                    </div>
                                    <div>
                                      <div className="text-slate-500">CVR</div>
                                      <div className="font-medium">{ad.cvr}%</div>
                                    </div>
                                    <div>
                                      <div className="text-slate-500">Conv</div>
                                      <div className="font-medium">{ad.conversions}</div>
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>

                <Card className="border-white/70 bg-white/90 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-base">Selected Ad Performance</CardTitle>
                    <CardDescription>
                      Click a placement and ad to inspect metrics and trend history.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {activeMetaAd && activePlacement ? (
                      <>
                        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-rose-600 p-4 text-white">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-xs uppercase tracking-[0.18em] text-white/70">
                                {activeMetaAd.format} Creative
                              </div>
                              <div className="mt-1 text-sm font-semibold leading-tight">
                                {activeMetaAd.name}
                              </div>
                              <div className="mt-1 text-xs text-white/75">
                                {activePlacement.name} • Ad ID {activeMetaAd.adId}
                              </div>
                            </div>
                            <Badge className="bg-white/15 text-white">{activePlacement.publisher}</Badge>
                          </div>
                          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                            <div className="rounded-lg bg-white/10 px-3 py-2">
                              <div className="text-xs text-white/70">Spend</div>
                              <div className="font-semibold">{formatCurrency(activeMetaAd.spend)}</div>
                            </div>
                            <div className="rounded-lg bg-white/10 px-3 py-2">
                              <div className="text-xs text-white/70">Revenue</div>
                              <div className="font-semibold">{formatCurrency(activeMetaAd.revenue)}</div>
                            </div>
                            <div className="rounded-lg bg-white/10 px-3 py-2">
                              <div className="text-xs text-white/70">CTR / CVR</div>
                              <div className="font-semibold">
                                {activeMetaAd.ctr}% / {activeMetaAd.cvr}%
                              </div>
                            </div>
                            <div className="rounded-lg bg-white/10 px-3 py-2">
                              <div className="text-xs text-white/70">ROAS</div>
                              <div className="font-semibold">
                                {round2(activeMetaAd.revenue / Math.max(activeMetaAd.spend, 1))}x
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="h-60 rounded-xl border border-slate-200 bg-white p-2">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={activeMetaAd.series.slice(-range)}>
                              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                              <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 12 }} />
                              <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
                              <Tooltip formatter={formatTooltipCurrency} />
                              <Line type="monotone" dataKey="spend" stroke="#0f172a" strokeWidth={2} dot={false} />
                              <Line type="monotone" dataKey="revenue" stroke="#ef4444" strokeWidth={2} dot={false} />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                          <div className="mb-2 text-sm font-medium text-slate-900">Ad Stats</div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <StatPill label="Impressions" value={activeMetaAd.impressions.toLocaleString()} />
                            <StatPill label="Clicks" value={activeMetaAd.clicks.toLocaleString()} />
                            <StatPill label="Conversions" value={activeMetaAd.conversions.toLocaleString()} />
                            <StatPill label="CPC" value={formatCurrency(activeMetaAd.cpc)} />
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
                        Select a Meta campaign and ad to inspect performance.
                      </div>
                    )}
                  </CardContent>
                </Card>
              </section>

              <section id="attribution" className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
                <Card className="border-white/70 bg-white/90 shadow-sm">
                  <CardHeader>
                    <CardTitle>Multi-Touch Attribution Paths</CardTitle>
                    <CardDescription>
                      Top conversion journeys for the selected attribution model
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {modeledPathRows.map((row) => (
                      <div
                        key={row.path}
                        className="rounded-xl border border-slate-200 bg-slate-50/60 p-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-sm font-medium text-slate-900">
                            {row.path}
                          </div>
                          <Badge variant="outline" className="border-slate-300">
                            {row.conversions} conv
                          </Badge>
                        </div>
                        <div className="mt-2 grid gap-2 sm:grid-cols-3">
                          <div>
                            <div className="text-xs text-slate-500">Revenue</div>
                            <div className="text-sm font-semibold">
                              {formatCurrency(row.revenue)}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500">Share</div>
                            <div className="text-sm font-semibold">
                              {formatPercent(row.share)}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500">Path depth</div>
                            <div className="text-sm font-semibold">
                              {row.path.split("->").length} steps
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-white/70 bg-white/90 shadow-sm">
                  <CardHeader>
                    <CardTitle>Geo Performance Snapshot</CardTitle>
                    <CardDescription>
                      Sessions, conversion rate, and attributed revenue by market
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-56">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={geoPerformance}>
                          <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                          <XAxis dataKey="geo" tick={{ fill: "#64748b", fontSize: 12 }} />
                          <YAxis
                            tick={{ fill: "#64748b", fontSize: 12 }}
                            tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                          />
                          <Tooltip
                            formatter={(value) =>
                              formatCurrency(
                                Math.round(Number(value ?? 0) * multiplier),
                              )
                            }
                            contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }}
                          />
                          <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                            {geoPerformance.map((_, index) => (
                              <Cell
                                key={index}
                                fill={["#2563eb", "#10b981", "#f97316", "#7c3aed", "#ef4444"][index]}
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-4 space-y-3">
                      {geoPerformance.map((row) => (
                        <div key={row.geo} className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <div className="font-medium text-slate-900">{row.geo}</div>
                            <div className="text-slate-600">
                              {row.sessions.toLocaleString()} sessions • CVR {row.cvr}%
                            </div>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-rose-500"
                              style={{ width: `${Math.min(100, (row.revenue / 240000) * 100)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </section>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  sub,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub: string;
  tone: "blue" | "slate" | "emerald" | "rose" | "amber";
}) {
  const toneMap = {
    blue: "from-blue-500/18 to-blue-500/4 text-blue-700",
    slate: "from-slate-500/18 to-slate-500/4 text-slate-700",
    emerald: "from-emerald-500/18 to-emerald-500/4 text-emerald-700",
    rose: "from-rose-500/18 to-rose-500/4 text-rose-700",
    amber: "from-amber-500/18 to-amber-500/4 text-amber-700",
  } as const;

  return (
    <Card className="border-white/70 bg-white/90 py-5 shadow-sm">
      <CardContent className="px-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">{value}</p>
            <p className="mt-1 text-xs text-slate-500">{sub}</p>
          </div>
          <div
            className={`grid size-10 place-items-center rounded-xl bg-gradient-to-br ${toneMap[tone]}`}
          >
            <Icon className="size-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MiniHealthRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "emerald" | "blue" | "amber" | "rose";
}) {
  const styles = {
    emerald: "bg-emerald-500",
    blue: "bg-blue-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
  } as const;

  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <div className="flex items-center gap-2 text-slate-600">
        <span className={`size-2 rounded-full ${styles[tone]}`} />
        <span>{label}</span>
      </div>
      <div className="font-medium text-slate-900">{value}</div>
    </div>
  );
}

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
      <div className="text-slate-500">{label}</div>
      <div className="mt-0.5 font-medium text-slate-900">{value}</div>
    </div>
  );
}

export default RedtrackReplica;
