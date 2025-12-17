#!/usr/bin/env bash
# uploads artifacts/app-debug.apk to S3 using AWS CLI
# Usage: AWS_BUCKET=my-bucket AWS_REGION=eu-west-1 ./upload_apk_to_s3.sh
set -euo pipefail
APK_PATH="artifacts/app-debug.apk"
if [ ! -f "$APK_PATH" ]; then
  echo "APK not found at $APK_PATH"
  exit 1
fi
: "Ensure AWS credentials are available via env or profile"
if [ -z "${AWS_BUCKET:-}" ]; then
  echo "Please set AWS_BUCKET environment variable"
  exit 2
fi
KEY="apks/$(basename "$APK_PATH")"
echo "Uploading $APK_PATH to s3://$AWS_BUCKET/$KEY"
aws s3 cp "$APK_PATH" "s3://$AWS_BUCKET/$KEY" --acl private --region "${AWS_REGION:-us-east-1}"
if [ $? -eq 0 ]; then
  echo "Uploaded to s3://$AWS_BUCKET/$KEY"
  echo "You can generate a presigned URL with: aws s3 presign s3://$AWS_BUCKET/$KEY --expires-in 604800"
fi
