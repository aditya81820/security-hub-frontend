output "bucket_name" {
  description = "The name of the S3 bucket"
  value       = data.aws_s3_bucket.my_bucket.id
}

output "cloudfront_domain_name" {
  description = "The domain name of the CloudFront distribution"
  value       = aws_cloudfront_distribution.frontend.domain_name
}

output "aws_region" {
  description = "The AWS region in use"
  value       = var.aws_region
}