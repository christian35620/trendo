export type DegradedDependency = "youtube" | "redis" | "python";

export type ProcessingLifecycleStatus = "queued" | "processing" | "completed" | "failed";

export type SyncTriggerOutcome = "accepted" | "deduplicated" | "deferred";

export type SyncIngestSummary = {
  channelsProcessed: number;
  videosUpserted: number;
  videosNew: number;
};

export type SyncSubscriptionsResponse = {
  syncedAt: string;
  outcome: SyncTriggerOutcome;
  correlationId: string;
  channelsDiscovered: number;
  channelsUpserted: number;
  subscriptionsUpserted: number;
  ingest: SyncIngestSummary;
  degradedDependencies: DegradedDependency[];
};

export type FeedQueryInput = {
  limit?: number;
  cursor?: string;
  from?: Date;
  to?: Date;
  channelId?: string;
  analysisStatus?: "pending" | ProcessingLifecycleStatus;
};

export type FeedItem = {
  videoId: string;
  youtubeVideoId: string;
  title: string;
  thumbnailUrl: string;
  publishedAt: string;
  channel: {
    id: string;
    youtubeChannelId: string;
    title: string;
    handle: string | null;
  };
  analysisStatus: ProcessingLifecycleStatus;
  analysisSummary?: string | null;
};

export type FeedResponse = {
  items: FeedItem[];
  nextCursor?: string;
};

export type VideoDetailResponse = {
  videoId: string;
  youtubeVideoId: string;
  title: string;
  description: string;
  canonicalUrl: string;
  publishedAt: string;
  channel: {
    id: string;
    youtubeChannelId: string;
    title: string;
    handle: string | null;
  };
  analysis: {
    status: ProcessingLifecycleStatus;
    summary?: string | null;
    topics?: unknown;
    classification?: unknown;
    relevanceScore?: number | null;
    signals?: unknown;
    error?: string | null;
    analyzedAt?: string | null;
  };
};

export type MonitoringSubscriptionStatus = "active" | "paused" | "canceled";

export type MonitoringChannel = {
  id: string;
  youtubeChannelId: string;
  title: string;
  handle: string | null;
  isActive: boolean;
  lastSyncedAt: string | null;
  subscription: {
    status: MonitoringSubscriptionStatus;
    subscribedAt: string | null;
    lastSeenAt: string;
  };
};

export type MonitoringChannelsResponse = {
  items: MonitoringChannel[];
};

export type AdminFailureInventoryItem = {
  videoId: string;
  youtubeVideoId: string;
  channelId: string;
  channelTitle: string;
  lifecycleStatus: ProcessingLifecycleStatus;
  failureReason: string;
  failedAt: string;
  latestFailedJob?: {
    jobId: string;
    jobType: "channel_sync" | "video_ingest" | "video_analysis";
    error: string | null;
    finishedAt: string | null;
  };
};

export type AdminFailureInventoryResponse = {
  from: string;
  to: string;
  items: AdminFailureInventoryItem[];
};

export type ReconciliationDriftType = "missing_in_db" | "stale_in_db";

export type ReconciliationDriftItem = {
  userId: string;
  providerAccountId: string;
  youtubeChannelId: string;
  driftType: ReconciliationDriftType;
};

export type AdminReconciliationResponse = {
  checkedUsers: number;
  driftedUsers: number;
  items: ReconciliationDriftItem[];
  degradedDependencies: DegradedDependency[];
};
