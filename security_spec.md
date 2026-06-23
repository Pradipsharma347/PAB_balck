# Security Specification: PAB Tech

## Data Invariants
1. Contact submissions must have a valid email and non-empty message.
2. Newsletter subscribers must have a valid email.
3. Only Admins can view contact submissions and subscriber lists.
4. Services, Portfolio, Blog, and Pricing are public for reading but restricted to Admins for writing.
5. Users can only manage their own profiles.
6. Roles cannot be self-assigned; 'admin' role requires manual database adjustment or special validation.

## The "Dirty Dozen" Payloads (Deny Cases)
1. **Admin Spoofing**: Attempt to create a user with `role: 'admin'`.
2. **Contact Extraction**: Attempt to list `contacts` collection as an unauthenticated user.
3. **Newsletter Scraping**: Attempt to read `newsletters` collection as a standard logged-in user.
4. **Service Tampering**: Attempt to update a `service` document as a non-admin.
5. **Portfolio Injection**: Attempt to create a `portfolio` item with a 1MB description string.
6. **Blog Hijacking**: Attempt to delete a `blog_post` as anyone other than an admin.
7. **Identity Theft**: Attempt to read/update another user's profile in `users/{uid}`.
8. **Contact Poisoning**: Attempt to send a contact form with a 10KB message.
9. **Newsletter Junk**: Attempt to subscribe with an invalid email format.
10. **Admin Mutation**: Attempt to change own role from 'user' to 'admin' via profile update.
11. **Future Dating**: Attempt to set `publishedAt` on a blog post to a future date manually.
12. **System Field Overwrite**: Attempt to update `createdAt` on any document.

## The Test Runner (Plan)
Tests will be implemented in `firestore.rules` and verified through logical structure.
