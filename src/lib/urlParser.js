const LABELS = {
  protocol: 'Connection type',
  subdomain: 'Site section',
  domain: 'Main site name',
  tld: 'Address ending',
  port: 'Extra door number',
  path: 'Page location',
  'query-param': 'Filter setting',
  fragment: 'Jump marker'
};

const COLORS = {
  protocol: 'text-segment-protocol',
  subdomain: 'text-segment-subdomain',
  domain: 'text-segment-domain',
  tld: 'text-segment-tld',
  port: 'text-segment-port',
  path: 'text-segment-path',
  'query-param': 'text-segment-query',
  fragment: 'text-segment-fragment'
};

function isIpv4(hostname) {
  const parts = hostname.split('.');
  if (parts.length !== 4) {
    return false;
  }

  return parts.every((chunk) => {
    if (!/^\d+$/.test(chunk)) {
      return false;
    }

    const value = Number(chunk);
    return value >= 0 && value <= 255;
  });
}

function isIpv6(hostname) {
  return hostname.includes(':');
}

function getProtocolCard(url) {
  const raw = url.protocol.replace(':', '').toLowerCase();
  const value = `${raw}://`;

  if (raw === 'https') {
    return {
      id: 'protocol',
      component: 'protocol',
      label: LABELS.protocol,
      value,
      emoji: '🔒',
      explanation:
        'This means the website is secure 🔒. Any info you send, like passwords, is encrypted and protected.',
      colorClass: COLORS.protocol,
      urlSegment: value
    };
  }

  if (raw === 'http') {
    return {
      id: 'protocol',
      component: 'protocol',
      label: LABELS.protocol,
      value,
      emoji: '⚠️',
      explanation: '⚠️ This website is NOT secure. Avoid entering any personal info or passwords here.',
      colorClass: COLORS.protocol,
      urlSegment: value
    };
  }

  if (raw === 'ftp') {
    return {
      id: 'protocol',
      component: 'protocol',
      label: LABELS.protocol,
      value,
      emoji: '📦',
      explanation:
        'This is used for file delivery between computers, like sending packages through a special shipping lane.',
      colorClass: COLORS.protocol,
      urlSegment: value
    };
  }

  return {
    id: 'protocol',
    component: 'protocol',
    label: LABELS.protocol,
    value,
    emoji: '🧭',
    explanation: 'This is the travel rule your browser uses to reach this address.',
    colorClass: COLORS.protocol,
    urlSegment: value
  };
}

export function splitHostname(hostname) {
  if (!hostname) {
    return {};
  }

  if (hostname === 'localhost' || isIpv4(hostname) || isIpv6(hostname)) {
    return { domain: hostname };
  }

  const parts = hostname.split('.').filter(Boolean);

  if (parts.length === 1) {
    return { domain: parts[0] };
  }

  const tldPart = parts[parts.length - 1];
  const domainPart = parts[parts.length - 2];
  const subdomainPart = parts.slice(0, -2).join('.');

  const response = {
    domain: domainPart,
    tld: `.${tldPart}`
  };

  if (subdomainPart) {
    response.subdomain = subdomainPart;
  }

  return response;
}

function createBaseComponent(kind, value, emoji, explanation, urlSegment, id = kind) {
  return {
    id,
    component: kind,
    label: LABELS[kind],
    value,
    emoji,
    explanation,
    colorClass: COLORS[kind],
    urlSegment
  };
}

function parseUrlWithFallback(rawInput) {
  const input = rawInput.trim();

  if (!input) {
    return { error: 'Paste a URL first so I can break it down.' };
  }

  try {
    return { url: new URL(input) };
  } catch (firstError) {
    const hasScheme = /^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(input);

    if (hasScheme) {
      return { error: 'That does not look like a valid URL. Please double-check it.' };
    }

    try {
      return { url: new URL(`https://${input}`) };
    } catch (secondError) {
      return { error: 'That does not look like a valid URL. Please double-check it.' };
    }
  }
}

export function parseUserUrl(input) {
  const parsed = parseUrlWithFallback(input);

  if (parsed.error) {
    return {
      normalizedUrl: '',
      components: [],
      error: parsed.error
    };
  }

  const { url } = parsed;
  const components = [];

  components.push(getProtocolCard(url));

  const hostParts = splitHostname(url.hostname);

  if (hostParts.subdomain) {
    components.push(
      createBaseComponent(
        'subdomain',
        hostParts.subdomain,
        '🏢',
        'This is a specific section of the website — like a different department in the same building.',
        `${hostParts.subdomain}.`
      )
    );
  }

  if (hostParts.domain) {
    components.push(
      createBaseComponent(
        'domain',
        hostParts.domain,
        '🏠',
        "This is the website's main name and address — like the name on the front of a store.",
        hostParts.domain
      )
    );
  }

  if (hostParts.tld) {
    components.push(
      createBaseComponent(
        'tld',
        hostParts.tld,
        '🏷️',
        "This is the ending of the web address. '.com' is commercial, '.org' is usually a nonprofit, '.ca' means it's Canadian, etc.",
        hostParts.tld
      )
    );
  }

  if (url.port) {
    components.push(
      createBaseComponent(
        'port',
        url.port,
        '🚪',
        'This is a behind-the-scenes technical channel the website uses to communicate. Most websites hide this.',
        `:${url.port}`
      )
    );
  }

  if (url.pathname && url.pathname !== '/') {
    components.push(
      createBaseComponent(
        'path',
        url.pathname,
        '🗺️',
        "This is the specific page you're on — like following signs inside a store to find a specific aisle.",
        url.pathname
      )
    );
  }

  let queryIndex = 0;

  for (const [key, value] of url.searchParams.entries()) {
    const shownValue = value || '(empty)';
    const encodedKey = encodeURIComponent(key);
    const encodedValue = encodeURIComponent(value);

    components.push({
      ...createBaseComponent(
        'query-param',
        `${key}: ${shownValue}`,
        '🎛️',
        "These are filters or settings passed to the page — like telling a store 'show me only red shoes in size 10'.",
        `${encodedKey}=${encodedValue}`,
        `query-${queryIndex}`
      ),
      label: `${LABELS['query-param']} (${key})`
    });

    queryIndex += 1;
  }

  if (url.hash) {
    const cleanHash = url.hash.slice(1);

    components.push(
      createBaseComponent(
        'fragment',
        cleanHash,
        '🔖',
        'This jumps you to a specific section on the page — like a bookmark inside a book.',
        cleanHash
      )
    );
  }

  return {
    normalizedUrl: url.href,
    components
  };
}

function getFirst(components, kind) {
  return components.find((item) => item.component === kind);
}

export function buildDisplaySegments(components) {
  const segments = [];

  const protocol = getFirst(components, 'protocol');
  const subdomain = getFirst(components, 'subdomain');
  const domain = getFirst(components, 'domain');
  const tld = getFirst(components, 'tld');
  const port = getFirst(components, 'port');
  const path = getFirst(components, 'path');
  const fragment = getFirst(components, 'fragment');
  const queryParts = components.filter((item) => item.component === 'query-param');

  if (protocol) {
    segments.push({ id: 'seg-protocol', text: protocol.urlSegment, colorClass: protocol.colorClass });
  }

  if (subdomain) {
    segments.push({ id: 'seg-subdomain', text: subdomain.urlSegment, colorClass: subdomain.colorClass });
  }

  if (domain) {
    segments.push({ id: 'seg-domain', text: domain.urlSegment, colorClass: domain.colorClass });
  }

  if (tld) {
    segments.push({ id: 'seg-tld', text: tld.urlSegment, colorClass: tld.colorClass });
  }

  if (port) {
    segments.push({ id: 'seg-port', text: port.urlSegment, colorClass: port.colorClass });
  }

  if (path) {
    segments.push({ id: 'seg-path', text: path.urlSegment, colorClass: path.colorClass });
  }

  if (queryParts.length > 0) {
    segments.push({
      id: 'seg-query',
      text: `?${queryParts.map((item) => item.urlSegment).join('&')}`,
      colorClass: COLORS['query-param']
    });
  }

  if (fragment) {
    segments.push({
      id: 'seg-fragment',
      text: `#${fragment.urlSegment}`,
      colorClass: fragment.colorClass
    });
  }

  return segments;
}
