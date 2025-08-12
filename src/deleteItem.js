"use strict";

const AWS = require("aws-sdk");

const deleteItem = async (event) => {
  const { id } = event.pathParameters;

  const dynamodb = new AWS.DynamoDB.DocumentClient();

  try {
    await dynamodb
      .delete({
        TableName: "ItemTable",
        Key: { id },
      })
      .promise();

    return {
      statusCode: 200,
      body: JSON.stringify({ msg: `Item ${id} deleted ` }),
    };
  } catch (error) {
    console.log(error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        msg: "Failed to delete item",
        error: error.message,
      }),
    };
  }
};

module.exports = {
  handler: deleteItem,
};
