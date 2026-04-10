/**
 * Detects presence of URLs in a string
 */

export const detectUrl = (text) => {
  if (!text) return false;
  
  // Standard Regex for catching URLs starting with http/https or www
  const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)/gi;
  
  return urlRegex.test(text);
};

export const extractUrls = (text) => {
    if (!text) return [];
    
    const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)/gi;
    return text.match(urlRegex) || [];
};
