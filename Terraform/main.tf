terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

    backend "s3" {
      bucket ="bytemasks-bucket-tfstate" 
        key    = "Bytemasks-Security-hub/terraform.tfstate" 
        region = "us-east-1" 
  
    }
}


data "aws_s3_bucket" "my_bucket" {
  bucket = var.aws_bucket_name
}

resource "aws_s3_bucket_public_access_block" "allow_public_policy" {
  bucket = data.aws_s3_bucket.my_bucket.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}