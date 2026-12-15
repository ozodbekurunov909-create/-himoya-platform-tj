# ҲИМОЯ Firestore Security Specification (Phase 0)

## Data Invariants
1. **Default Deny**: All paths not explicitly matched are denied for reads and writes.
2. **PII Isolation**: Private passport verification records live strictly under `/users/{userId}/private/verification` and are readable/writable only by `request.auth.uid == userId` with verified email.
3. **Verified Publishers Only**: Documents in `/media_bulletins/{recordId}` can only be created when `request.auth.uid` matches `authorUid`, the user has a valid `/users/{uid}/private/verification` document with `isPassportVerified == true`, `victimPrivacyConfirmed == true`, exact `YYYY-MM-DD` `publishedAt`, and `createdAt == request.time`.
4. **Immutable Published Bulletins**: Published bulletins cannot be altered (`allow update: if false`), preserving date and statutory source integrity.
5. **Owner-Scoped Push Tokens**: Device tokens under `/push_subscriptions/{subId}` can only be read, created, updated, or deleted by `ownerUid == request.auth.uid`.

## Dirty Dozen Rejection Payloads (All Must Yield PERMISSION_DENIED)
1. Unauthenticated `create` to `/media_bulletins/rec_1`.
2. Authenticated `create` to `/media_bulletins/rec_1` without `/users/{uid}/private/verification`.
3. `create` to `/media_bulletins/rec_1` with `authorUid` spoofed to another UID.
4. `create` to `/media_bulletins/rec_1` with `victimPrivacyConfirmed: false`.
5. `create` to `/media_bulletins/rec_1` with extra ghost field `isAdminApproved: true`.
6. `create` to `/media_bulletins/rec_1` with client-forged `createdAt` not equal to `request.time`.
7. `create` to `/media_bulletins/rec_1` with invalid `publishedAt: "today"`.
8. `create` to `/media_bulletins/rec_1` with oversized `hashtags` array (> 6 items) or non-string first element.
9. `update` attempt on `/media_bulletins/rec_1` trying to alter `source` or `publishedAt`.
10. Cross-user `get` attempt on `/users/{otherUid}/private/verification`.
11. `create` on `/users/{uid}/private/verification` with spoofed `ownerUid` or `isPassportVerified: false`.
12. Cross-user `list` or `get` on `/push_subscriptions/{subId}` where `ownerUid != request.auth.uid`.
