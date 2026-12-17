// Candidate employer boards from existing catalog and public employer postings.
// Expand by confirming the employer's public board slug and permitted use.
export const employers = [
  ['greenhouse', 'tavily', 'Tavily'],
  ['greenhouse', 'anthropic', 'Anthropic'],
  ['greenhouse', 'turing', 'Turing'],
  ['ashby', 'aistudio', 'AiStudio'],
  ['ashby', 'notion', 'Notion'],
  ['ashby', 'datafold', 'Datafold'],
  ['ashby', 'blp-digital', 'BLP'],
  ['lever', 'palantir', 'Palantir'],
  ['lever', 'mactores', 'Mactores'],
  ['lever', 'paytm', 'Paytm'],
  ['lever', 'catena-clearing', 'Catena Clearing'],
  ['lever', 'turgon-ai', 'Turgon AI'],
  ['lever', 'wmg', 'Warner Music Group'],
  ['lever', 'weride', 'WeRide'],
  ['lever', 'nodal-networks', 'Nodal Networks'],
  ['lever', 'extremenetworks', 'Extreme Networks']
].map(([provider, board, company]) => ({ provider, board, company }));
