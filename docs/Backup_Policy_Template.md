# Backup Policy Template

**Scope**: File servers, M365 data, critical apps.

**Schedule**
- Daily incremental at 22:00
- Weekly full on Saturday
- Retention: 30 days

**Validation**
- Monthly test restore
- Keep audit log of results

**Storage**
- Primary NAS + cloud copy
- Encrypt at rest and in transit
