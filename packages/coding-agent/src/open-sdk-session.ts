/**
 * open-sdk — session lookup for external extensions.
 *
 * Extension handlers receive `ctx.sessionManager` (read-only) but no
 * `AgentSession`. Hosts construct AgentSession and ExtensionRunner with the
 * same SessionManager instance, so registering each session here lets
 * open-sdk helpers resolve the owning session for an extension context
 * without touching host or runner code.
 */
import type { AgentSession } from "./session/agent-session";

const sessions = new WeakMap<object, AgentSession>();

export function registerOpenSdkSession(session: AgentSession): void {
	sessions.set(session.sessionManager, session);
}

export function getOpenSdkSession(sessionManager: object): AgentSession | undefined {
	return sessions.get(sessionManager);
}
