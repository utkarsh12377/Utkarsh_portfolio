# Certificate files

All 20 certificates are attached and render inside the lightbox on the site.
Filenames must match the `file:` values in `lib/data.js` exactly.

| File | Certificate |
|---|---|
| `sql-basic.pdf` | SQL (Basic) — HackerRank |
| `linux-kernel.jpg` | Linux Kernel Development (LFD103) |
| `aws-technical-essentials.pdf` | AWS Technical Essentials |
| `aws-intro-cloud.pdf` | Introduction to AWS Cloud |
| `aws-ec2.pdf` | Introduction to Amazon EC2 |
| `aws-vpc.pdf` | Introduction to Amazon VPC |
| `aws-iam.pdf` | AWS Identity and Access Management |
| `aws-s3.pdf` | Introduction to Amazon S3 |
| `aws-lambda.pdf` | Introduction to AWS Lambda |
| `aws-dynamodb.pdf` | Lab — Amazon DynamoDB |
| `aws-api-gateway.pdf` | Amazon API Gateway |
| `aws-cloudfront.pdf` | Amazon CloudFront |
| `aws-kms.pdf` | AWS Key Management Service |
| `aws-audit.pdf` | Basic Audit of your AWS Environment |
| `aws-job-roles.pdf` | Job Roles in the Cloud |
| `iot-colorado.jpg` | Industrial IoT Markets and Security |
| `udemy-ai-saas.jpg` | Build AI SaaS Apps |
| `ibm-techxchange.jpg` | IBM TechXchange Dev Day |
| `cie-ignite.jpg` | CIE Ignite Season 01 |
| `epoch-datathon.jpg` | Epoch 2.0 Datathon |

To add a new certificate: drop the file here, then add an entry to the
`certifications` array in `lib/data.js` with a matching `file:` value.
Images and PDFs both work. A file that is missing shows a tidy panel rather
than breaking the page.
