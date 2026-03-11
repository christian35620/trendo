import { describe, expect, it } from "vitest";
import { expectCookieAttrs, findCookie, parseSetCookieHeaders } from "./cookie-contract";

describe("cookie-contract helper", () => {
  it("parses multiple Set-Cookie headers with normalized attributes", () => {
    const cookies = parseSetCookieHeaders([
      "oauth_state=abc123; HttpOnly; Secure; SameSite=Lax",
      "refresh_token=refresh-value; Path=/auth; HttpOnly; SameSite=Strict; Expires=Wed, 01 Jan 2031 00:00:00 GMT",
    ]);

    expect(cookies).toHaveLength(2);
    expect(cookies[0]).toEqual({
      name: "oauth_state",
      value: "abc123",
      attrs: {
        httponly: true,
        secure: true,
        samesite: "Lax",
      },
    });

    expect(cookies[1]?.attrs.path).toBe("/auth");
    expect(cookies[1]?.attrs.expires).toBe("Wed, 01 Jan 2031 00:00:00 GMT");
  });

  it("returns an empty array when Set-Cookie header is missing", () => {
    expect(parseSetCookieHeaders(undefined)).toEqual([]);
    expect(parseSetCookieHeaders([])).toEqual([]);
  });

  it("finds cookies by name", () => {
    const cookies = parseSetCookieHeaders(["refresh_token=refresh-value; HttpOnly"]);
    expect(findCookie(cookies, "refresh_token")?.value).toBe("refresh-value");
    expect(findCookie(cookies, "oauth_state")).toBeUndefined();
  });

  it("supports case-insensitive SameSite checks and expiry assertions", () => {
    const [cookie] = parseSetCookieHeaders([
      "refresh_token=token; HttpOnly; Secure; SameSite=strict; Path=/auth; Max-Age=3600",
    ]);

    expect(cookie).toBeDefined();
    expectCookieAttrs(cookie!, {
      httpOnly: true,
      secure: true,
      sameSite: "Strict",
      path: "/auth",
      hasExpires: true,
    });
  });

  it("strips wrapping quotes from attribute values", () => {
    const [cookie] = parseSetCookieHeaders(["refresh_token=token; SameSite=\"None\"; Path=\"/auth\""]);

    expect(cookie?.attrs.samesite).toBe("None");
    expect(cookie?.attrs.path).toBe("/auth");
  });
});
