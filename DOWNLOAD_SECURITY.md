# One-Time Download Link Feature

## Overview
Your e-book store now has **one-time download link security** implemented! This prevents customers from sharing download links and ensures each purchase can only be downloaded once.

## How It Works

### For Customers (downloads.html)
1. **Before Download**: Customers see a "Download PDF (One-Time)" button with a green "✓ Ready" badge
2. **Warning Dialog**: When clicked, they get a confirmation warning that the link can only be used once
3. **Download Process**: 
   - Button shows "Processing..." with a spinner
   - File opens in a new tab for download
   - Download status is saved to Firestore
   - Button changes to "Downloaded!" with timestamp
   - Page reloads to show updated status
4. **After Download**: Button shows "Already Downloaded" (disabled) with the download timestamp

### For Admins (admin.html)
1. **Download Status Column**: New column in the orders table showing:
   - ✓ (green) = Already downloaded with timestamp
   - ○ (yellow) = Available for download
2. **Reset Downloads Button**: Orange button that allows admins to:
   - Reset download limits for an entire order
   - Enable customers to download again if needed (e.g., technical issues)

## Database Structure

Each order item now tracks:
```javascript
{
  downloadStatus: 'available' | 'used',
  downloadedAt: '2026-02-15T12:00:00.000Z' // ISO timestamp
}
```

## Security Features

✅ **One-time use**: Each download link can only be used once per order item
✅ **Confirmation dialog**: Customers must confirm before downloading
✅ **Firestore tracking**: Download status is permanently saved in the database
✅ **Visual feedback**: Clear UI indicators for download status
✅ **Admin control**: Admins can reset downloads if needed
✅ **Timestamp tracking**: Know exactly when each download occurred

## Benefits

1. **Prevents Piracy**: Customers can't share working download links
2. **Tracks Usage**: See which customers have downloaded their books
3. **Customer Support**: Reset downloads for legitimate technical issues
4. **Professional**: Shows customers you take digital rights seriously

## Testing the Feature

1. **As Customer**:
   - Log in to your customer account
   - Go to "My Downloads" page
   - Try downloading a confirmed order
   - Verify the link becomes disabled after download

2. **As Admin**:
   - Log in to admin panel
   - Go to "Manage Orders"
   - Check the "Downloads" column to see status
   - Use "Reset Downloads" to re-enable a download

## Future Enhancements (Optional)

- Set download limit to 3 instead of 1
- Send email notifications when downloads occur
- Generate unique watermarked PDFs per customer
- Add download expiration dates (e.g., 30 days)
