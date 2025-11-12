provider "aws" {
  alias  = "use1"
  region = "us-east-1"
}

resource "aws_iam_role" "lambda_edge_role" {
  name = "lambda-edge-rewrite-role-v2" # <-- changed name

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          Service = [
            "lambda.amazonaws.com",
            "edgelambda.amazonaws.com"
          ]
        }
        Action = "sts:AssumeRole"
      }
    ]
  })
}
resource "aws_iam_role_policy_attachment" "lambda_basic_execution" {
  role       = aws_iam_role.lambda_edge_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

data "archive_file" "lambda_edge_zip" {
  type        = "zip"
  output_path = "${path.module}/lambda_edge_rewrite.zip"
  source {
    content  = <<EOF
'use strict';
exports.handler = async (event) => {
  const request = event.Records[0].cf.request;
  const uri = request.uri;

  if (!uri.includes('.') && !uri.endsWith('/')) {
    request.uri = uri + '.html';
  }

  return request;
};
EOF
    filename = "index.js"
  }
}

resource "aws_lambda_function" "rewrite_lambda" {
  provider = aws.use1

  filename         = data.archive_file.lambda_edge_zip.output_path
  function_name    = "cloudfront-rewrite-html"
  role             = aws_iam_role.lambda_edge_role.arn
  handler          = "index.handler"
  runtime          = "nodejs20.x"
  publish          = true
}
