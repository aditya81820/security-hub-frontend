resource "aws_cloudfront_distribution" "frontend" {
  origin {
    domain_name = data.aws_s3_bucket.my_bucket.bucket_regional_domain_name
    origin_id   = "S3Origin"
    origin_path = "/BSH"
  }

  enabled             = true
  default_root_object = "index.html"

  aliases = [ "hub.bytemasks.com" ]

  default_cache_behavior {
    allowed_methods        = ["GET", "HEAD"]
    cached_methods         = ["GET", "HEAD"]
    target_origin_id       = "S3Origin"
    viewer_protocol_policy = "redirect-to-https"

    lambda_function_association {
      event_type   = "origin-request"
      lambda_arn   = aws_lambda_function.rewrite_lambda.qualified_arn
      include_body = false
    }

    forwarded_values {
      query_string = true
      cookies {
        forward = "none"
      }
    }
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    acm_certificate_arn = var.acm_certificate_arn
    ssl_support_method  = "sni-only"
  }
}

resource "aws_cloudfront_invalidation" "invalidate_all" {
  distribution_id = aws_cloudfront_distribution.frontend.id
  paths           = ["/*"]
}
