import { type NextRequest } from 'next/server'
import { OpenAIStream, StreamingTextResponse } from 'ai'
import { OpenAIApi, Configuration } from 'openai-edge'

export const OPEN_AI_DEFAULT_TEMPERATURE = 0.75

export const OPEN_AI_RESPONSE_TOKENS = 2000
export const OPEN_AI_DEFAULT_MODEL_NAME = 'gpt-4' // 'gpt-3.5-turbo'

// IMPORTANT! Set the runtime to edge
export const config = {
  runtime: 'edge',
  unstable_allowDynamic: [
    // This is currently required because `qs` uses `side-channel` which depends on this.
    '/node_modules/function-bind/**'
  ]
}

export default async function POST(
  req: NextRequest
): Promise<StreamingTextResponse> {
  // Create an OpenAI API client (that's edge friendly!)
  const openai = new OpenAIApi(
    new Configuration({
      apiKey: process.env.OPENAI_API_KEY
    })
  )

  // Extract the `messages` from the body of the request
  const { messages } = await req.json()

  // Ask OpenAI for a streaming chat completion given the prompt
  const streamingResponse = await openai.createChatCompletion({
    model: 'gpt-4',
    temperature: 0.75,
    stream: true,
    messages
  })

  // Convert the response into a friendly text-stream
  const stream = OpenAIStream(streamingResponse)

  // Respond with the stream
  return new StreamingTextResponse(stream)
}
