import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request) {
  const { joke } = await request.json()

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: 'You are a helpful assistant that explains jokes.' },
        { role: 'user', content: `Explain this joke: ${joke}` },
      ],
    })

    const explanation = completion.choices[0].message.content

    return Response.json({ explanation })
  } catch (error) {
    console.error(error)
    return Response.json({ error: 'Failed to explain joke' }, { status: 500 })
  }
}