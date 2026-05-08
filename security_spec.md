# Security Specification for VitalCare Hospital

## Data Invariants
1. A user cannot modify their own `role` or `uid`.
2. An appointment must have a valid `patientId` and `doctorId`.
3. A patient can only access their own appointments and reports.
4. Doctors' data is public for browsing but only editable by admins.
5. All IDs must be valid (alphanumeric, max length).

## The Dirty Dozen (Test Payloads for PERMISSION_DENIED)
1. **Identity Theft**: User A trying to update User B's profile.
2. **Privilege Escalation**: Patient trying to change their own role to 'admin'.
3. **Ghost Appointment**: Creating an appointment for a different patient ID.
4. **Report Snooping**: User A trying to read User B's medical report.
5. **Doctor Vandalism**: Non-admin trying to update a doctor's rating or specialty.
6. **Shadow Update**: Adding a field `verified: true` to a user profile using a general update.
7. **Orphaned Write**: Creating an appointment for a non-existent doctor ID.
8. **Resource Exhaustion**: Sending 1MB string as a doctor's bio.
9. **Timestamp Spoofing**: Sending a manual `createdAt` date instead of `request.time`.
10. **State Skipping**: Manually setting an appointment to 'Completed' without it being 'InProgress'.
11. **Admin Spoofing**: Attempting to perform admin actions by only checking the `email` string in rules without `email_verified`.
12. **Blanket Query**: Querying the entire `appointments` collection without a `where` filter for `patientId`.

## Test Runner (firestore.rules.test.ts)
I will implement this to verify the rules.
