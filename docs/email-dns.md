# Cloudflare Email DNS Configuration for emberhq.ai

## SPF Record
```
Type: TXT
Name: @
Content: v=spf1 include:_spf.google.com include:_spf.mx.cloudflare.net ~all
TTL: Auto
```

## DKIM (Google Workspace)
1. Get DKIM key from Google Admin Console
2. Create TXT record:
```
Type: TXT
Name: google._domainkey
Content: v=DKIM1; k=rsa; p=[YOUR_GOOGLE_DKIM_KEY]
TTL: Auto
```

## DMARC Record
```
Type: TXT
Name: _dmarc
Content: v=DMARC1; p=none; rua=mailto:postmaster@emberhq.ai
TTL: Auto
```

⚠️ After 72 hours, change DMARC to:
```
v=DMARC1; p=quarantine; rua=mailto:postmaster@emberhq.ai
```