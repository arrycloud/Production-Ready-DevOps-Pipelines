terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
  # In a real scenario, use a remote backend like S3
  # backend "s3" {
  #   bucket = "my-terraform-state"
  #   key    = "devops-node-app/terraform.tfstate"
  #   region = "us-east-1"
  # }
}

provider "aws" {
  region = var.aws_region
}
