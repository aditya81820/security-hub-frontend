resource "aws_s3_bucket_policy" "public_read" {
  bucket = "bytemasks-bucket-repo"

  policy = jsonencode({
    Version = "2012-10-17",
    Statement = [
      {
        Sid       = "PublicReadGetObject",
        Effect    = "Allow",
        Principal = "*",
        Action    = ["s3:GetObject"],
        Resource  = ["arn:aws:s3:::bytemasks-bucket-repo/*"]
      },
      {
        Sid       = "PublicListBucket",
        Effect    = "Allow",
        Principal = "*",
        Action    = ["s3:ListBucket"],
        Resource  = ["arn:aws:s3:::bytemasks-bucket-repo"]
      },
      {
        Sid    = "AllowSpecificIAMUser",
        Effect = "Allow",
        Principal = {
          AWS = "arn:aws:iam::871758824323:user/shivansh"
        },
        Action = [
          "s3:PutObject",
          "s3:GetObject",
          "s3:ListBucket",
          "s3:DeleteObject",
          "s3:PutObjectAcl"
        ],
        Resource = [
          "arn:aws:s3:::bytemasks-bucket-repo",
          "arn:aws:s3:::bytemasks-bucket-repo/*"
        ]
      }
    ]
  })
}