# AWS CDK TypeScript App - Lambda + API Gateway + DynamoDB

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **Deploy to AWS:**
   ```bash
   npx cdk deploy
   ```

## API Endpoints

After deployment, you'll get an API Gateway URL. Use these endpoints:

- **POST /items** - Create a new item
  ```bash
  curl -X POST https://your-api-url/items -d '{"name":"test","value":"123"}' -H "Content-Type: application/json"
  ```

- **GET /items/{id}** - Get an item by ID
  ```bash
  curl https://your-api-url/items/1234567890
  ```

## Architecture

- **DynamoDB Table**: Stores items with `id` as partition key
- **Lambda Function**: Handles API requests and DynamoDB operations
- **API Gateway**: REST API with `/items` and `/items/{id}` endpoints

## Cleanup

```bash
npx cdk destroy
```