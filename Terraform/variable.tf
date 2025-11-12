variable "aws_region" {
  description = "The AWS region where the resources will be created."
  type        = string
  default     = "us-east-1"
}

variable "aws_bucket_name" {
  description = "The name of the S3 bucket to be created."
  type        = string
  default     = "bytemasks-bucket-repo"
  
}

variable "acm_certificate_arn" {
  description = "The ARN of the ACM certificate for CloudFront."
  type        = string

  
}