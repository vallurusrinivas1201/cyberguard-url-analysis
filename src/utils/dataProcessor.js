/**
 * Utility to process and aggregate data for visualizations
 */

import { detectUrl } from './urlDetector';

export const processData = (data) => {
  let totalMessages = data.length;
  let urlThreats = 0;
  let nonUrlThreats = 0;
  
  const threatTypesMap = {};
  const urlThreatTypesMap = {};
  const nonUrlThreatTypesMap = {};

  // New Mappings for additional visualizations
  const timeSeriesMap = {};
  const sourceDistributionMap = {};
  const threatsBySourceMap = {};
  const urlVsNonUrlBySourceMap = {};

  // Keywords for risk scoring
  const RISK_KEYWORDS = ['urgent', 'password', 'login', 'bank', 'win', 'free', 'prize', 'verify', 'account', 'update'];

  // Data processing and cleaning loop
  data.forEach(item => {
    // 1. Clean dataset
    item.message_text = (item.message_text || '').toString().trim();
    item.source = (item.source || 'Unknown').toString().trim();
    item.threat_type = (item.threat_type || 'Unknown').toString().trim();
    
    // Determine if it has a URL using our detector or relying on existing data
    const hasUrl = detectUrl(item.message_text) || (item.contains_url && item.contains_url.toLowerCase() === 'yes');
    item.hasUrlProcessed = hasUrl;
    
    // 2. Compute risk_score using URL + keywords
    let riskScore = 10; // Base score
    if (item.threat_type.toLowerCase() === 'safe') {
        riskScore = 0;
    } else {
        if (hasUrl) riskScore += 40;
        
        const lowercasedMessage = item.message_text.toLowerCase();
        RISK_KEYWORDS.forEach(keyword => {
            if (lowercasedMessage.includes(keyword)) {
                riskScore += 15;
            }
        });
    }
    // Cap score at 100
    item.risk_score = Math.min(riskScore, 100);
    
    // Normalize logic
    const isThreat = item.threat_type && item.threat_type.toLowerCase() !== 'safe';
    
    // 1. Time Series Data processing (Group by 'YYYY-MM-DD HH:00')
    if (item.timestamp) {
      // Extract up to hour part 'YYYY-MM-DD HH' from 'YYYY-MM-DD HH:MM:SS'
      const timeMatch = item.timestamp.match(/^(\d{4}-\d{2}-\d{2} \d{2}):/);
      const timeKey = timeMatch ? `${timeMatch[1]}:00` : item.timestamp.split(' ')[0]; // Fallback to date
      
      if (!timeSeriesMap[timeKey]) {
        timeSeriesMap[timeKey] = { total: 0, threats: 0 };
      }
      timeSeriesMap[timeKey].total += 1;
      if (isThreat) timeSeriesMap[timeKey].threats += 1;
    }

    // 2. Source extraction
    const src = item.source || 'Unknown';
    if (!sourceDistributionMap[src]) sourceDistributionMap[src] = { total: 0, threats: 0 };
    sourceDistributionMap[src].total += 1;

    // 3. Overall threat processing
    if (isThreat) {
      sourceDistributionMap[src].threats += 1;

      // Threats by source mapping
      if (!threatsBySourceMap[src]) threatsBySourceMap[src] = {};
      threatsBySourceMap[src][item.threat_type] = (threatsBySourceMap[src][item.threat_type] || 0) + 1;

      if (hasUrl) {
        urlThreats++;
        urlThreatTypesMap[item.threat_type] = (urlThreatTypesMap[item.threat_type] || 0) + 1;
      } else {
        nonUrlThreats++;
        nonUrlThreatTypesMap[item.threat_type] = (nonUrlThreatTypesMap[item.threat_type] || 0) + 1;
      }
    }

    // 4. URL vs Non-URL by Source Map
    if (!urlVsNonUrlBySourceMap[src]) urlVsNonUrlBySourceMap[src] = { urlMsg: 0, nonUrlMsg: 0 };
    if (hasUrl) {
      urlVsNonUrlBySourceMap[src].urlMsg += 1;
    } else {
      urlVsNonUrlBySourceMap[src].nonUrlMsg += 1;
    }

    // Overall threat types (including safe)
    if (item.threat_type) {
      threatTypesMap[item.threat_type] = (threatTypesMap[item.threat_type] || 0) + 1;
    }
  });

  const totalThreats = urlThreats + nonUrlThreats;
  const threatPercentage = totalMessages > 0 ? ((totalThreats / totalMessages) * 100).toFixed(1) : 0;

  // Sorting time series keys
  let sortedTimeSeries = {};
  Object.keys(timeSeriesMap).sort().forEach(key => {
    sortedTimeSeries[key] = timeSeriesMap[key];
  });

  return {
    metrics: {
      totalMessages,
      totalThreats,
      urlThreats,
      nonUrlThreats,
      threatPercentage
    },
    threatTypesMap,
    urlThreatTypesMap,
    nonUrlThreatTypesMap,
    
    // New metrics for charts
    timeSeriesMap: sortedTimeSeries,
    sourceDistributionMap,
    threatsBySourceMap,
    urlVsNonUrlBySourceMap,

    processedData: data
  };
};
