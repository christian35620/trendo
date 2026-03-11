import { expect } from "vitest";

export type ParsedSetCookie = {
  name: string;
  value: string;
  attrs: Record<string, string | true>;
};

export type ExpectedCookieAttrs = {
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: "Lax" | "Strict" | "None";
  path?: string;
  hasExpires?: boolean;
};

export function normalizeSetCookieHeaders(setCookie: string | string[] | undefined): string[] | undefined {
  if (Array.isArray(setCookie)) {
    return setCookie;
  }

  if (typeof setCookie === "string") {
    return [setCookie];
  }

  return undefined;
}

export function parseSetCookieHeaders(setCookie: string[] | undefined): ParsedSetCookie[] {
  if (!setCookie?.length) {
    return [];
  }

  return setCookie
    .map(parseSetCookieHeader)
    .filter((cookie): cookie is ParsedSetCookie => cookie !== undefined);
}

export function findCookie(cookies: ParsedSetCookie[], name: string): ParsedSetCookie | undefined {
  return cookies.find((cookie) => cookie.name === name);
}

export function expectCookieAttrs(cookie: ParsedSetCookie, expected: ExpectedCookieAttrs): void {
  const attrs = cookie.attrs;

  if (expected.httpOnly !== undefined) {
    expect(Boolean(attrs.httponly)).toBe(expected.httpOnly);
  }

  if (expected.secure !== undefined) {
    expect(Boolean(attrs.secure)).toBe(expected.secure);
  }

  if (expected.sameSite !== undefined) {
    const sameSite = typeof attrs.samesite === "string" ? attrs.samesite : undefined;
    expect(sameSite?.toLowerCase()).toBe(expected.sameSite.toLowerCase());
  }

  if (expected.path !== undefined) {
    expect(attrs.path).toBe(expected.path);
  }

  if (expected.hasExpires !== undefined) {
    const hasExpires = attrs.expires !== undefined || attrs["max-age"] !== undefined;
    expect(hasExpires).toBe(expected.hasExpires);
  }
}

function parseSetCookieHeader(header: string): ParsedSetCookie | undefined {
  const [nameValuePair, ...rawAttributes] = header.split(";");
  if (!nameValuePair) {
    return undefined;
  }

  const separatorIndex = nameValuePair.indexOf("=");
  if (separatorIndex <= 0) {
    return undefined;
  }

  const name = nameValuePair.slice(0, separatorIndex).trim();
  const value = nameValuePair.slice(separatorIndex + 1).trim();
  const attrs: Record<string, string | true> = {};

  for (const rawAttribute of rawAttributes) {
    const normalizedAttribute = rawAttribute.trim();
    if (!normalizedAttribute) {
      continue;
    }

    const attributeSeparatorIndex = normalizedAttribute.indexOf("=");
    if (attributeSeparatorIndex === -1) {
      attrs[normalizedAttribute.toLowerCase()] = true;
      continue;
    }

    const key = normalizedAttribute.slice(0, attributeSeparatorIndex).trim().toLowerCase();
    const rawValue = normalizedAttribute.slice(attributeSeparatorIndex + 1).trim();
    attrs[key] = stripWrappingQuotes(rawValue);
  }

  return {
    name,
    value,
    attrs,
  };
}

function stripWrappingQuotes(value: string): string {
  if (value.length >= 2 && value.startsWith("\"") && value.endsWith("\"")) {
    return value.slice(1, -1);
  }

  return value;
}
