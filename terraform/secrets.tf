resource "aws_secretsmanager_secret" "db_password" {
  name        = "${var.project_name}-db-password"
  description = "Database password for the Node.js application"

  tags = {
    Environment = var.environment
    Project     = var.project_name
  }
}

resource "aws_secretsmanager_secret_version" "db_password" {
  secret_id     = aws_secretsmanager_secret.db_password.id
  secret_string = var.db_password
}

# Update ECS task definition to use secrets
# (This is a conceptual update, in a real scenario you'd reference this in ecs.tf)
# secrets = [
#   {
#     name      = "DB_PASSWORD"
#     valueFrom = aws_secretsmanager_secret.db_password.arn
#   }
# ]
