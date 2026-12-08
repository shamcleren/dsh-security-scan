import type { Context } from '@deepseek-ai/cordis';
import type { Finding } from './report.js';
import type { NotifyImConfig, Run } from './ui-contract.js';
/** Structural contract for the optional IM notification service (no cross-plugin import). */
export interface OptionalIMNotifyService {
    listTargets(): Array<{
        id: string;
        platform: string;
        label: string;
        accountId: string;
    }>;
    send(request: {
        text: string;
        targetId?: string;
        platform?: string;
        idempotencyKey?: string;
        source?: string;
    }): Promise<{
        ok: boolean;
        error?: string;
    }>;
}
/** Structural contract for the optional GitHub Workspace repository discovery service (no cross-plugin import). */
export interface OptionalGitHubWorkspaceService {
    listManagedRepositories(): Promise<Array<{
        fullName: string;
        localPath: string;
        workspaceId?: string;
        branch?: string;
    }>>;
}
export interface SeverityCounts {
    critical: number;
    high: number;
    medium: number;
    low: number;
    info: number;
}
export declare function isIMNotifyService(value: unknown): value is OptionalIMNotifyService;
export declare function isGitHubWorkspaceService(value: unknown): value is OptionalGitHubWorkspaceService;
/** Look up an optional Cordis service without requiring a hard dependency or throwing when absent. */
export declare function lookupOptionalService<T>(ctx: Context, key: string, guard: (value: unknown) => value is T): T | undefined;
/** Count actionable (non-dismissed) findings by severity for threshold checks and safe summaries. */
export declare function countFindingSeverities(findings: readonly Pick<Finding, 'severity' | 'status'>[]): SeverityCounts;
/** Decide whether a terminal scan run triggers an optional IM notification. */
export declare function shouldNotifyIm(run: Pick<Run, 'status'>, counts: SeverityCounts, policy: NotifyImConfig | undefined): boolean;
/**
 * Format a concise, metadata-only notification summary for IM delivery.
 * Never includes source code snippets, file excerpts, evidence text, or secret values.
 */
export declare function formatImNotification(run: Pick<Run, 'id' | 'status' | 'reportId' | 'resultSummary' | 'config'>, counts: SeverityCounts | undefined): string;
