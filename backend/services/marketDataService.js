const { INDICES, INSTRUMENTS } = require("../data/instruments");

const CACHE_TTL_MS = 60 * 1000;
const HISTORY_CACHE_TTL_MS = 5 * 60 * 1000;
const FETCH_TIMEOUT_MS = 4500;

let snapshotCache = null;
let snapshotCachedAt = 0;
let inFlightPromise = null;

const historyCache = new Map();

const round2 = (value) => Math.round((Number(value) + Number.EPSILON) * 100) / 100;

const formatQuote = ({ symbol, name, sector, price, previousClose, source }) => {
  const safePrice = round2(price);
  const safePrev = round2(previousClose || safePrice);
  const change = round2(safePrice - safePrev);
  const pct = safePrev > 0 ? round2((change / safePrev) * 100) : 0;
  const isDown = change < 0;
  const percent = `${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%`;

  return {
    symbol,
    name,
    ...(sector ? { sector } : {}),
    price: safePrice,
    previousClose: safePrev,
    change,
    percent,
    isDown,
    source,
  };
};

const buildFallbackSnapshot = () => {
  const indices = INDICES.map((item) =>
    formatQuote({
      symbol: item.symbol,
      name: item.name,
      price: item.fallbackPrice,
      previousClose: item.fallbackPrev,
      source: "static-fallback",
    })
  );

  const watchlist = INSTRUMENTS.map((item) =>
    formatQuote({
      symbol: item.symbol,
      name: item.name,
      sector: item.sector,
      price: item.fallbackPrice,
      previousClose: item.fallbackPrev,
      source: "static-fallback",
    })
  );

  return {
    indices,
    watchlist,
    source: "static-fallback",
    updatedAt: new Date().toISOString(),
  };
};

const fetchSparkBatch = async (yahooSymbols) => {
  const query = encodeURIComponent(yahooSymbols.join(","));
  const url = `https://query1.finance.yahoo.com/v7/finance/spark?symbols=${query}&range=2d&interval=1d`;
  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Yahoo Finance returned HTTP ${response.status}`);
  }

  const data = await response.json();
  const results = data?.spark?.result || [];
  const priceMap = new Map();

  for (const entry of results) {
    const meta = entry?.response?.[0]?.meta;
    const marketPrice = Number(meta?.regularMarketPrice);
    const prevClose = Number(meta?.chartPreviousClose ?? meta?.previousClose ?? marketPrice);
    if (entry?.symbol && Number.isFinite(marketPrice) && marketPrice > 0) {
      priceMap.set(entry.symbol, {
        price: marketPrice,
        previousClose: Number.isFinite(prevClose) && prevClose > 0 ? prevClose : marketPrice,
      });
    }
  }

  return priceMap;
};

const refreshMarketSnapshot = async () => {
  const indexSymbols = INDICES.map((i) => i.symbol);
  const stockSymbols = INSTRUMENTS.map((i) => `${i.symbol}.NS`);

  try {
    const [indexPrices, batch1Prices, batch2Prices] = await Promise.all([
      fetchSparkBatch(indexSymbols),
      fetchSparkBatch(stockSymbols.slice(0, 25)),
      fetchSparkBatch(stockSymbols.slice(25)),
    ]);

    const mergedStocks = new Map([...batch1Prices, ...batch2Prices]);
    let liveCount = 0;

    const indices = INDICES.map((item) => {
      const live = indexPrices.get(item.symbol);
      if (live) liveCount += 1;
      return formatQuote({
        symbol: item.symbol,
        name: item.name,
        price: live ? live.price : item.fallbackPrice,
        previousClose: live ? live.previousClose : item.fallbackPrev,
        source: live ? "yahoo-delayed" : "static-fallback",
      });
    });

    const watchlist = INSTRUMENTS.map((item) => {
      const live = mergedStocks.get(`${item.symbol}.NS`);
      if (live) liveCount += 1;
      return formatQuote({
        symbol: item.symbol,
        name: item.name,
        sector: item.sector,
        price: live ? live.price : item.fallbackPrice,
        previousClose: live ? live.previousClose : item.fallbackPrev,
        source: live ? "yahoo-delayed" : "static-fallback",
      });
    });

    return {
      indices,
      watchlist,
      source: liveCount > 0 ? "yahoo-delayed" : "static-fallback",
      updatedAt: new Date().toISOString(),
    };
  } catch (err) {
    return buildFallbackSnapshot();
  }
};

const getMarketSnapshot = async ({ forceRefresh = false } = {}) => {
  const now = Date.now();
  if (!forceRefresh && snapshotCache && now - snapshotCachedAt < CACHE_TTL_MS) {
    return snapshotCache;
  }

  if (inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = refreshMarketSnapshot()
    .then((snapshot) => {
      snapshotCache = snapshot;
      snapshotCachedAt = Date.now();
      return snapshot;
    })
    .finally(() => {
      inFlightPromise = null;
    });

  return inFlightPromise;
};

const findCatalogInstrument = (identifier) => {
  if (typeof identifier !== "string") return null;
  const key = identifier.trim().toLowerCase();
  if (!key) return null;

  return (
    INSTRUMENTS.find(
      (item) =>
        item.symbol.toLowerCase() === key || item.name.toLowerCase() === key
    ) || null
  );
};

const getQuoteByIdentifier = async (identifier) => {
  const catalogEntry = findCatalogInstrument(identifier);
  if (!catalogEntry) return null;

  const snapshot = await getMarketSnapshot();
  return (
    snapshot.watchlist.find((item) => item.symbol === catalogEntry.symbol) ||
    formatQuote({
      symbol: catalogEntry.symbol,
      name: catalogEntry.name,
      sector: catalogEntry.sector,
      price: catalogEntry.fallbackPrice,
      previousClose: catalogEntry.fallbackPrev,
      source: "static-fallback",
    })
  );
};

const getQuotesMap = async () => {
  const snapshot = await getMarketSnapshot();
  const map = new Map();
  for (const quote of snapshot.watchlist) {
    map.set(quote.symbol.toLowerCase(), quote);
    map.set(quote.name.toLowerCase(), quote);
  }
  return { map, source: snapshot.source, updatedAt: snapshot.updatedAt };
};

const getHistoricalChart = async (identifier, range = "1mo") => {
  const catalogEntry = findCatalogInstrument(identifier);
  if (!catalogEntry) return null;

  const allowedRanges = ["5d", "1mo", "3mo"];
  const safeRange = allowedRanges.includes(range) ? range : "1mo";
  const cacheKey = `${catalogEntry.symbol}:${safeRange}`;
  const cached = historyCache.get(cacheKey);
  if (cached && Date.now() - cached.cachedAt < HISTORY_CACHE_TTL_MS) {
    return cached.payload;
  }

  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
      `${catalogEntry.symbol}.NS`
    )}?range=${safeRange}&interval=1d`;

    const response = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const result = data?.chart?.result?.[0];
    const timestamps = result?.timestamp || [];
    const closes = result?.indicators?.quote?.[0]?.close || [];

    const points = timestamps
      .map((ts, idx) => ({
        date: new Date(ts * 1000).toISOString().slice(0, 10),
        close: Number(closes[idx]),
      }))
      .filter((pt) => Number.isFinite(pt.close) && pt.close > 0)
      .map((pt) => ({ ...pt, close: round2(pt.close) }));

    if (points.length === 0) {
      throw new Error("Empty chart series");
    }

    const payload = {
      symbol: catalogEntry.symbol,
      name: catalogEntry.name,
      range: safeRange,
      source: "yahoo-delayed",
      points,
    };
    historyCache.set(cacheKey, { cachedAt: Date.now(), payload });
    return payload;
  } catch (err) {
    const base = catalogEntry.fallbackPrice;
    const points = Array.from({ length: 14 }, (_, idx) => {
      const date = new Date(Date.now() - (13 - idx) * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10);
      const drift = Math.sin(idx * 0.7) * 0.018;
      return {
        date,
        close: round2(base * (1 + drift)),
      };
    });

    return {
      symbol: catalogEntry.symbol,
      name: catalogEntry.name,
      range: safeRange,
      source: "static-fallback",
      points,
    };
  }
};

module.exports = {
  round2,
  getMarketSnapshot,
  getQuoteByIdentifier,
  getQuotesMap,
  getHistoricalChart,
  findCatalogInstrument,
};
