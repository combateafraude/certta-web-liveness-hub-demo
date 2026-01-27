/**
 * Decodes a JWT into a JavaScript object.
 *
 * @param {string} jwt - The JWT to decode.
 * @returns {object} The decoded payload.
 */
export function decodeJwt(jwt) {
  const parts = jwt.split(".");

  if (parts.length !== 3) {
    throw new Error("Invalid JWT token");
  }

  const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join(""),
  );

  return JSON.parse(jsonPayload);
}

/**
 * Dynamically loads a JS script from the given URL.
 *
 * @param {string} src - The URL of the script to load.
 * @returns {Promise<void>}
 */
export async function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector(`script[src="${src}"]`);
    if (existingScript) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
    document.body.appendChild(script);
  });
}

/**
 * Exchanges an Authentication Token for a Session Token.
 *
 * The Session Token is used to initialize the SDK and is obtained by calling
 * the /session-tokens endpoint with your Authentication Token.
 *
 * @param {string} authenticationToken - The JWT signed with your client-secret.
 * @returns {Promise<string>} The Mobile Token used to initialize the SDK.
 * @see https://docs.caf.io/caf-sdk/authentication
 */
export async function exchangeForSessionToken(authenticationToken) {
  const response = await fetch("https://web.us.prd.caf.io/bff/session-tokens", {
    method: "GET",
    headers: {
      Authorization: authenticationToken,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to exchange for session token: ${response.status}`);
  }

  const data = await response.json();

  return data.sessionToken; // API returns sessionToken, also known as Mobile Token
}
