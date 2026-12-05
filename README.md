# ShopEasy - Maven E-Commerce Demo

A simple Amazon-style storefront built with Java 17, Spring Boot, Maven, HTML, CSS and JavaScript.

## Requirements
- JDK 17 or later
- Maven 3.6+ (or use an IDE with Maven support)
- Git

## Run locally
From this project folder:

```bash
mvn clean package
mvn spring-boot:run
```

Open http://localhost:8080

Alternatively, run the packaged application:

```bash
java -jar target/ecommerce-1.0.0.jar
```

## GitHub
Create an empty GitHub repository, then run:

```bash
git init
git add .
git commit -m "Initial ShopEasy e-commerce application"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Jenkins
Create a Pipeline job configured to use this repository's `Jenkinsfile`.
Configure JDK and Maven installations in Jenkins with the names `JDK17` and `Maven`,
or change those names in the Jenkinsfile to match your Jenkins tool configuration.

This starter pipeline checks out the repository, runs Maven verification, and archives
the generated JAR. AWS deployment is intentionally a later step; it needs your EC2
details and a secure deployment credential.

## Notes
- Product listings and cart count are demo-only and are stored in the browser page.
- No real payment processing, user accounts, inventory database, or order storage is included.
- Do not enter real payment or personal information into this demo.
