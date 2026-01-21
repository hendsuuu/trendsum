declare module "google-trends-api" {
  type Options = Record<string, unknown>;

  const googleTrends: {
    dailyTrends: (options: { geo: string }) => Promise<string>;
    realTimeTrends?: (options: Options) => Promise<string>;
    interestOverTime?: (options: Options) => Promise<string>;
  };

  export default googleTrends;
}
