export async function handler(event) {
  try {

    const apiKey = process.env.CLIPDROP_API_KEY;

    const response = await fetch(
      "https://clipdrop-api.co/remove-background/v1",
      {
        method: "POST",
        headers: {
          "x-api-key": apiKey,
          "Content-Type": "application/octet-stream"
        },
        body: Buffer.from(event.body, "base64")
      }
    );

    const arrayBuffer = await response.arrayBuffer();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "image/png"
      },
      body: Buffer.from(arrayBuffer).toString("base64"),
      isBase64Encoded: true
    };

  } catch (err) {

    console.log("ERROR:", err);

    return {
      statusCode: 500,
      body: "Background removal failed"
    };

  }
}