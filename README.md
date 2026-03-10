# DevOps Node.js Application

This project provides a production-ready DevOps pipeline for a basic Node.js web application, demonstrating containerization, CI/CD with GitHub Actions, and infrastructure as Code (IaC) with Terraform on AWS.

## Application Endpoints

The Node.js application exposes the following endpoints:

-   `GET /health`: Returns a `200 OK` status with `{ "status": "UP" }`.
-   `GET /status`: Returns a `200 OK` status with application uptime, a message, and a timestamp.
-   `POST /process`: Accepts a JSON body with a `data` field and returns the processed data.

## Part 1: Containerization

-   **Dockerfile**: A multi-stage Dockerfile is provided to build a lean and secure image for the Node.js application, running as a non-root user.
-   **docker-compose.yml**: Configures the Node.js application and a PostgreSQL database for local development, including environment variables.

## Part 2: CI/CD (GitHub Actions)

-   A GitHub Actions workflow (`.github/workflows/ci-cd.yml`) is set up to:
    -   Run on pushes to `main` and pull requests to `main`.
    -   Install dependencies and run tests.
    -   Build the Docker image.
    -   Push the Docker image to GitHub Container Registry (GHCR).

## Part 3: Infrastructure as Code (Terraform)

-   Terraform configurations are provided in the `terraform/` directory to provision the following AWS resources:
    -   VPC with public and private subnets.
    -   Security Groups for ALB and ECS tasks.
    -   Application Load Balancer (ALB) for traffic distribution.
    -   ECS Cluster and Fargate Service for running the Node.js application.
    -   IAM Roles for ECS task execution.

## Part 4: Deployment Strategy

-   **Zero-downtime deployment**: Achieved through ECS rolling updates.
-   **Manual approval**: Can be configured in GitHub Actions environments for production deployments.

## Part 5: Security & Observability

-   **Secrets Management**: AWS Secrets Manager is used (conceptually in Terraform) for sensitive data like database passwords.
-   **HTTPS**: ALB is configured to redirect HTTP to HTTPS (requires an ACM certificate in a real deployment).
-   **Non-root user**: The Docker container runs the application as a non-root user.
-   **Logging & Health Checks**: Basic console logging is implemented, and health checks are configured for the Docker container and ALB target group.

## How to Run the Application Locally

1.  **Prerequisites**:
    -   Node.js (v20 or later)
    -   Docker and Docker Compose
    -   npm

2.  **Clone the repository**:
    ```bash
    git clone <your-repository-url>
    cd devops-node-app
    ```

3.  **Install dependencies**:
    ```bash
    npm install
    ```

4.  **Run tests**:
    ```bash
    npm test
    ```

5.  **Run with Docker Compose**:
    ```bash
    docker-compose up --build
    ```
    This will start the Node.js application and a PostgreSQL database.

## How to Access the Application

**Locally (with Docker Compose)**:

-   The application will be accessible at `http://localhost:3000`.
-   You can test the endpoints using `curl` or your web browser:
    -   `GET /health`: `curl http://localhost:3000/health`
    -   `GET /status`: `curl http://localhost:3000/status`
    -   `POST /process`: `curl -X POST -H "Content-Type: application/json"`
 -d '{"data": "hello"}' http://localhost:3000/process

**In a Cloud Environment (after Terraform deployment)**:

-   After successfully deploying the infrastructure with Terraform, the application will be accessible via the DNS name of the Application Load Balancer. You can retrieve this from the Terraform outputs:
    ```bash
    terraform output alb_dns_name
    ```
    Then, navigate to `http://<ALB-DNS-NAME>` in your browser.

## How to Deploy the Application

1.  **Set up AWS Credentials**: Ensure your AWS credentials are configured for Terraform and GitHub Actions (e.g., via GitHub Secrets for `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`).

2.  **Initialize Terraform**: Navigate to the `terraform/` directory and initialize Terraform:
    ```bash
    cd terraform
    terraform init
    ```

3.  **Plan and Apply Terraform**: Review the execution plan and apply the changes to provision the AWS infrastructure:
    ```bash
    terraform plan
    terraform apply
    ```
    You will need to provide a value for `db_password` (e.g., `terraform apply -var='db_password=YourSecurePassword'`).

4.  **Push to GitHub**: Push your code to the `main` branch of your GitHub repository. The GitHub Actions workflow will automatically:
    -   Run tests.
    -   Build the Docker image.
    -   Push the Docker image to GitHub Container Registry.
    -   (Conceptually) Trigger a deployment to the ECS service, updating it with the new image.

## Key Decisions

### Security Decisions

-   **Non-root container execution**: Minimizes the impact of potential container escapes.
-   **Secrets Management**: Utilizes AWS Secrets Manager (conceptually in Terraform) to prevent sensitive data from being exposed in code or configuration files.
-   **HTTPS Enforcement**: ALB redirects HTTP traffic to HTTPS, ensuring all communication is encrypted in transit.
-   **Least Privilege**: Security groups are configured to allow only necessary traffic between components (e.g., ALB to ECS tasks).

### CI/CD Decisions

-   **GitHub Actions**: Chosen for its native integration with GitHub repositories, ease of use, and extensive marketplace actions.
-   **Automated Testing**: Ensures code quality and functionality before image builds and deployments.
-   **GitHub Container Registry (GHCR)**: Used for Docker image storage, providing tight integration with GitHub for authentication and access control.
-   **Rolling Updates**: ECS service is configured for rolling updates to achieve zero-downtime deployments.

### Infrastructure Decisions

-   **AWS Fargate**: Selected for compute due to its serverless nature, eliminating the need to manage EC2 instances and simplifying container orchestration.
-   **Application Load Balancer (ALB)**: Provides intelligent traffic distribution, SSL termination, and health checking capabilities.
-   **VPC with Public/Private Subnets**: Establishes a secure network architecture, isolating application resources in private subnets while allowing public access through the ALB.
-   **PostgreSQL (for local development)**: A robust and widely used relational database, suitable for various application needs. For production, AWS RDS would be a more appropriate choice, managed separately from the application's ECS deployment.

---

**Author**: Ganiyu Arigbabu
