import { siteConfig } from '@/lib/constants';

export function absoluteUrl(path = '/') {
  return new URL(path, siteConfig.url).toString();
}

export function buildTitle(title?: string) {
  return title ? `${title} · ${siteConfig.name}` : siteConfig.name;
}