# Shubuhat Security Specification (Phase 0)

## Data Invariants
1. User profiles (`/users/{userId}`) are readable and writable only by the owning user (`request.auth.uid == userId`) or an administrator, and users may never escalate their `role` field on creation or self-update.
2. User subcollections (`bookmarks`, `history`, `learning_paths`) strictly verify `request.auth.uid == userId` and enforce exact field whitelists and server timestamps (`request.time`).
3. Knowledge Encyclopedia articles (`/articles/{articleId}`) are publicly readable only when `status == 'published'`, while creation, editorial workflow transitions, and deletion are restricted to verified administrators.
4. Submitted questions (`/submitted_questions/{questionId}`) only expose `visibility == 'public' && status == 'answered'` records to general readers, while `private` or `pending_review` questions are strictly limited to the owning submitter (`authorUid == request.auth.uid`) or verified administrators.
5. Reader feedback (`/question_feedback/{feedbackId}`) requires verified authentication, enforces `userId == request.auth.uid`, and restricts listing to owner or admin.
6. Digital Library sources (`/sources/{sourceId}`) are publicly readable reference entries, with writes restricted exclusively to verified administrators.
