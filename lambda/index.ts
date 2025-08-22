import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, GetCommand } from '@aws-sdk/lib-dynamodb';

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

export const handler = async (event: any) => {
  const { httpMethod, pathParameters, body } = event;
  const tableName = process.env.TABLE_NAME!;

  try {
    if (httpMethod === 'POST') {
      const item = JSON.parse(body);
      await docClient.send(new PutCommand({
        TableName: tableName,
        Item: { id: Date.now().toString(), ...item }
      }));
      return { statusCode: 201, body: JSON.stringify({ message: 'Item created' }) };
    }

    if (httpMethod === 'GET' && pathParameters?.id) {
      const result = await docClient.send(new GetCommand({
        TableName: tableName,
        Key: { id: pathParameters.id }
      }));
      return { statusCode: 200, body: JSON.stringify(result.Item || {}) };
    }

    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid request' }) };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Internal server error' }) };
  }
};