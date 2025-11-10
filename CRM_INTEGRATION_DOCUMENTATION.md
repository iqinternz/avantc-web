# AvantCert Website - CRM Integration Documentation

## Overview
This document describes the integration between the AvantCert website and the CRM_PRO system. The integration allows automatic collection of contact form submissions and support tickets directly into the CRM system while maintaining the existing Google Sheets integration.

## Integration Architecture

### Data Flow
```
AvantCert Website Forms
    ├── Contact Form (index.html#contact)
    │   ├──> Google Sheets (existing) - Preserved
    │   └──> CRM API (new) → Leads Table
    │   Purpose: New inquiries, service requests, general contact
    │
    └── Support Form (support.html)
        └──> CRM API → Tickets Table + Customers Table
        Purpose: Technical issues, complaints, existing client support
```

### Form Distinction

**Contact Form (index.html):**
- For new inquiries and service requests
- Collects potential leads
- Dual submission: Google Sheets + CRM Leads
- Fields: Name, Email, Phone, Company, Service Interest, Message

**Support Form (support.html):**
- For existing clients or technical issues
- Raises support tickets and complaints
- Direct CRM ticket creation only
- Fields: Name, Email, Phone, Company, Ticket Type, Priority, Subject, Message
- Ticket Types: Technical Issue, Service Complaint, Documentation Issue, Audit Issue, Billing Dispute, Process Delay, Quality Concern

## API Endpoints Created

### 1. Lead Submission API
**Endpoint:** `https://crm.swcservice.com/api/submit_lead`  
**Method:** POST  
**Purpose:** Collects contact form submissions as leads in the CRM

#### Request Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| name | string | Yes | Contact person's full name |
| email | string | Yes | Contact email address |
| phone | string | No | Contact phone number |
| company | string | No | Company name |
| service | string | No | Service interest |
| message | string | No | Inquiry message |
| source | string | No | Lead source (default: "Website") |

#### Response Format
```json
{
  "success": true,
  "message": "Lead created successfully",
  "lead_id": 123,
  "action": "created"  // or "updated" if email exists
}
```

#### Features
- **Duplicate Detection**: Checks if email already exists in leads table
- **Auto-Update**: Updates existing lead if email found
- **Source Tracking**: Automatically creates/assigns lead source
- **Default Status**: Assigns "New" status to new leads
- **Public Access**: No authentication required

### 2. Support Ticket Submission API
**Endpoint:** `https://crm.swcservice.com/api/submit_ticket`  
**Method:** POST  
**Purpose:** Creates support tickets from the support page

#### Request Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| name | string | Yes | Customer name |
| email | string | Yes | Customer email |
| phone | string | No | Customer phone |
| company | string | No | Company name |
| subject | string | Yes | Ticket subject |
| message | string | Yes | Ticket description |
| priority | integer | No | Priority level (1=Low, 2=Medium, 3=High) |
| department | integer | No | Department ID (default: 1) |

#### Response Format
```json
{
  "success": true,
  "message": "Support ticket created successfully",
  "ticket_id": 456,
  "customer_id": 789
}
```

#### Features
- **Auto Customer Creation**: Creates customer record if email doesn't exist
- **Contact Management**: Automatically creates primary contact
- **Priority Levels**: Supports Low/Medium/High priority
- **Department Routing**: Routes to appropriate department
- **Status Tracking**: Sets initial status to "Open"

## Website Integration

### Contact Form (index.html#contact)
The contact form now submits data to both:
1. **Google Sheets** (existing functionality - preserved)
2. **CRM API** (new functionality)

**Purpose:** Collect new leads and general inquiries

**Implementation:**
```javascript
// Dual submission using Promise.all
const googleSheetsPromise = fetch(scriptURL, { method: 'POST', body: formData });
const crmPromise = fetch(CRM_API_URL, { method: 'POST', body: formData });

await Promise.all([googleSheetsPromise, crmPromise]);
```

**UI Changes:**
- Navbar updated: "Contact" → "Contact/Support"
- Added "Raise a Support Ticket" button in contact section
- Button redirects to support.html

### Support Page (support.html)
New dedicated page for technical support and complaint management.

**Purpose:** Handle existing client issues, complaints, and technical support

**Features:**
- Ticket type categorization (8 types)
- Priority level selection (Low/Medium/High)
- Detailed complaint description
- Real-time ticket ID display
- 24-hour response time commitment
- Direct CRM ticket system integration
- Clear distinction from contact form

## CRM Database Tables

### Leads Table
Stores contact form submissions with fields:
- `id` - Auto-increment primary key
- `created` - Timestamp
- `name` - Contact name
- `email` - Email address (unique identifier)
- `phone` - Phone number
- `company` - Company name
- `title` - Service interest
- `description` - Message content
- `source` - Lead source ID (FK to leadssources)
- `status` - Lead status ID (FK to leadsstatus)
- `public` - Visibility flag
- `dateassigned` - Assignment date

### Tickets Table
Stores support requests with fields:
- `id` - Auto-increment primary key
- `contact_id` - Contact ID (FK to contacts)
- `customer_id` - Customer ID (FK to customers)
- `department_id` - Department ID
- `priority` - Priority level (1-3)
- `status_id` - Ticket status
- `subject` - Ticket subject
- `message` - Ticket description
- `date` - Creation timestamp

### Customers Table
Auto-created for support ticket submitters:
- `id` - Auto-increment primary key
- `created` - Timestamp
- `namesurname` - Customer name
- `email` - Email address
- `phone` - Phone number
- `company` - Company name
- `type` - Customer type
- `active` - Active status

## Security Features

### CORS Configuration
Both API endpoints include CORS headers:
```php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');
```

### Input Validation
- Required field validation
- Email format validation
- SQL injection prevention (CodeIgniter's Active Record)
- XSS protection (CodeIgniter's input filtering)

### Public Access
- No authentication required for lead/ticket submission
- Designed for public-facing forms
- Rate limiting recommended (to be implemented)

## Testing the Integration

### Test Lead Submission
```bash
curl -X POST https://crm.swcservice.com/api/submit_lead \
  -F "name=Test User" \
  -F "email=test@example.com" \
  -F "phone=+91 1234567890" \
  -F "company=Test Company" \
  -F "service=ISO 9001" \
  -F "message=Test inquiry"
```

### Test Ticket Submission
```bash
curl -X POST https://crm.swcservice.com/api/submit_ticket \
  -F "name=Test User" \
  -F "email=test@example.com" \
  -F "phone=+91 1234567890" \
  -F "company=Test Company" \
  -F "subject=Test Support Request" \
  -F "message=This is a test ticket" \
  -F "priority=2"
```

## Accessing Data in CRM

### View Leads
1. Login to CRM: `https://crm.swcservice.com`
2. Navigate to: **Leads** section
3. Filter by source: "Website"
4. View lead details, assign to staff, convert to customer

### View Support Tickets
1. Login to CRM: `https://crm.swcservice.com`
2. Navigate to: **Tickets** section
3. View open tickets
4. Assign to staff members
5. Reply to tickets
6. Track ticket status

## Files Modified/Created

### CRM System
**Modified:**
- `/application/controllers/Api.php` - Added `submit_lead()` and `submit_ticket()` methods

### AvantCert Website
**Modified:**
- `index.html` - Updated contact form to submit to both Google Sheets and CRM

**Created:**
- `support.html` - New support page with ticket submission form
- `CRM_INTEGRATION_DOCUMENTATION.md` - This documentation file

## Troubleshooting

### Common Issues

#### 1. CORS Errors
**Symptom:** Browser console shows CORS policy error  
**Solution:** Verify CORS headers are set in API endpoints

#### 2. Form Not Submitting
**Symptom:** Form submission fails silently  
**Solution:** Check browser console for errors, verify API URL is correct

#### 3. Data Not Appearing in CRM
**Symptom:** Form submits but no data in CRM  
**Solution:** 
- Check API response in browser console
- Verify database tables exist
- Check CRM error logs

#### 4. Duplicate Leads
**Symptom:** Multiple leads with same email  
**Solution:** API automatically handles duplicates by updating existing lead

### Debug Mode
Enable console logging to see API responses:
```javascript
console.log('CRM Response:', crmResult);
```

## Future Enhancements

### Recommended Improvements
1. **Rate Limiting** - Prevent spam submissions
2. **Email Notifications** - Notify staff of new leads/tickets
3. **Auto-Assignment** - Automatically assign leads based on service type
4. **Analytics Dashboard** - Track lead sources and conversion rates
5. **Webhook Integration** - Real-time notifications to Slack/Teams
6. **File Attachments** - Support file uploads in tickets
7. **API Authentication** - Add API key for additional security
8. **Lead Scoring** - Automatic lead qualification based on criteria

## Support

For technical support or questions about this integration:
- **Email:** info@avantcert.com
- **Phone:** +91 9880442758
- **CRM Access:** https://crm.swcservice.com

## Changelog

### Version 1.0 (Current)
- Initial integration setup
- Lead submission API created
- Support ticket API created
- Contact form dual submission implemented
- Support page created
- Documentation completed

---

**Last Updated:** November 8, 2025  
**Integration Status:** ✅ Active and Operational  
**Maintained By:** AvantCert Development Team
